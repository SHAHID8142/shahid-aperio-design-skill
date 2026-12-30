#!/usr/bin/env node
/**
 * Security & journal tests for skills/sads/scripts/sads-steer.mjs.
 * Runs purely inside an isolated os.tmpdir() project directory with ephemeral
 * localhost ports and guaranteed cleanup in finally.
 */

import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const STEER = path.join(ROOT, "skills", "sads", "scripts", "sads-steer.mjs");

function runCli(args, envExtra = {}) {
  return spawnSync(process.execPath, [STEER, ...args], {
    encoding: "utf8",
    env: { ...process.env, ...envExtra },
  });
}

function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on("error", reject);
    srv.listen(0, "127.0.0.1", () => {
      const { port } = srv.address();
      srv.close(() => resolve(port));
    });
  });
}

function rawRequest({ port, method = "GET", reqPath = "/", headers = {}, body = null }) {
  return new Promise((resolve, reject) => {
    const req = http.request(
      { host: "127.0.0.1", port, path: reqPath, method, headers },
      (res) => {
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () => {
          resolve({
            status: res.statusCode,
            headers: res.headers,
            text: Buffer.concat(chunks).toString("utf8"),
          });
        });
      },
    );
    req.on("error", reject);
    if (body) req.write(body);
    req.end();
  });
}

async function startSteerServer(projectDir, port) {
  const proc = spawn(process.execPath, [STEER, "serve", "--project", projectDir, "--port", String(port)], {
    stdio: ["ignore", "pipe", "pipe"],
    env: { ...process.env, NODE_ENV: "development" },
  });
  let out = "";
  let err = "";
  proc.stdout.on("data", (d) => { out += d.toString("utf8"); });
  proc.stderr.on("data", (d) => { err += d.toString("utf8"); });

  const deadline = Date.now() + 5000;
  while (Date.now() < deadline) {
    if (out.includes(`http://127.0.0.1:${port}/`)) return proc;
    if (proc.exitCode !== null) {
      throw new Error(`sads-steer exited early (${proc.exitCode}): ${err || out}`);
    }
    await new Promise((r) => setTimeout(r, 40));
  }
  proc.kill("SIGTERM");
  throw new Error(`timed out starting sads-steer: stdout=${out} stderr=${err}`);
}

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "sads-steer-test-"));
let serverProc = null;

try {
  fs.mkdirSync(path.join(tmpDir, ".git"));
  fs.writeFileSync(path.join(tmpDir, "index.html"), "<!doctype html><html><body><h1>Hi</h1></body></html>\n", "utf8");

  // 1. Refuse non-localhost --target and NODE_ENV=production
  const remoteRes = runCli(["serve", "--project", tmpDir, "--target", "https://example.com"]);
  assert.equal(remoteRes.status, 1, "non-localhost --target must be refused");
  assert.match(remoteRes.stderr, /must be localhost/);

  const prodRes = runCli(["serve", "--project", tmpDir], { NODE_ENV: "production" });
  assert.equal(prodRes.status, 1, "NODE_ENV=production must be refused");
  assert.match(prodRes.stderr, /dev-only/);

  console.log("PASS: 1. Non-localhost --target and NODE_ENV=production refused");

  // 2. Live 127.0.0.1 server enforces Host, Origin, token auth, and clean health output
  const port = await getFreePort();
  serverProc = await startSteerServer(tmpDir, port);

  // Check .sads/ added to .gitignore automatically
  const gi = fs.readFileSync(path.join(tmpDir, ".gitignore"), "utf8");
  assert.match(gi, /^\.sads\/$/m);

  const healthRes = await rawRequest({
    port,
    reqPath: "/__sads/health",
    headers: { Host: `127.0.0.1:${port}` },
  });
  assert.equal(healthRes.status, 200);
  const healthJson = JSON.parse(healthRes.text);
  assert.equal(healthJson.ok, true);
  assert.equal(healthJson.tool, "sads-steer");
  assert.equal(healthRes.text.includes(tmpDir), false, "health endpoint must not leak project path");
  assert.equal(healthRes.text.includes(os.tmpdir()), false, "health endpoint must not leak tmp path");

  // Extract injected session token from HTML overlay script tag
  const htmlRes = await rawRequest({
    port,
    reqPath: "/",
    headers: { Host: `127.0.0.1:${port}` },
  });
  assert.equal(htmlRes.status, 200);
  const tokMatch = htmlRes.text.match(/\/__sads\/overlay\.js\?t=([0-9a-f]+)/);
  assert.ok(tokMatch, "HTML must inject overlay script with per-session token");
  const token = tokMatch[1];

  // DNS rebinding guard: disallow external Host header
  const badHost = await rawRequest({
    port,
    reqPath: "/__sads/health",
    headers: { Host: `evil.example:${port}` },
  });
  assert.equal(badHost.status, 403);
  assert.match(badHost.text, /bad host/);

  // CSRF guard: disallow external Origin even when token is valid
  const badOrigin = await rawRequest({
    port,
    method: "POST",
    reqPath: "/__sads/steer",
    headers: {
      Host: `127.0.0.1:${port}`,
      Origin: "https://evil.example",
      "Content-Type": "application/json",
      "x-sads-token": token,
    },
    body: JSON.stringify({ type: "fix", instruction: "test", target: { selector: "h1" } }),
  });
  assert.equal(badOrigin.status, 403);
  assert.match(badOrigin.text, /bad origin/);

  // Missing and wrong token rejected with 403
  const missingTok = await rawRequest({
    port,
    method: "POST",
    reqPath: "/__sads/steer",
    headers: { Host: `127.0.0.1:${port}`, "Content-Type": "application/json" },
    body: JSON.stringify({ type: "fix", instruction: "test", target: { selector: "h1" } }),
  });
  assert.equal(missingTok.status, 403);
  assert.match(missingTok.text, /bad token/);

  const wrongTok = await rawRequest({
    port,
    method: "GET",
    reqPath: "/__sads/steer",
    headers: { Host: `127.0.0.1:${port}`, "x-sads-token": "wrong-token" },
  });
  assert.equal(wrongTok.status, 403);
  assert.match(wrongTok.text, /bad token/);

  // Valid localhost Origin + valid token succeeds and records instruction
  const created = await rawRequest({
    port,
    method: "POST",
    reqPath: "/__sads/steer",
    headers: {
      Host: `127.0.0.1:${port}`,
      Origin: `http://127.0.0.1:${port}`,
      "Content-Type": "application/json",
      "x-sads-token": token,
    },
    body: JSON.stringify({
      type: "style",
      instruction: "Increase contrast on hero heading",
      target: { selector: "h1", text: "Hi" },
    }),
  });
  assert.equal(created.status, 201, `expected 201, got ${created.status}: ${created.text}`);
  const createdJson = JSON.parse(created.text);
  assert.equal(createdJson.status, "open");
  const steerId = createdJson.id;

  console.log("PASS: 2. Localhost server enforces Host, Origin, token auth, and safe health payload");

  // 3. Journal transitions enforce open -> claimed -> replied -> resolved only forward
  const cRes = runCli(["claim", "--project", tmpDir, "--id", steerId, "--by", "tester"]);
  assert.equal(cRes.status, 0, cRes.stderr);
  assert.match(cRes.stdout, /-> claimed/);

  const rRes = runCli(["reply", "--project", tmpDir, "--id", steerId, "--note", "Contrast adjusted"]);
  assert.equal(rRes.status, 0, rRes.stderr);
  assert.match(rRes.stdout, /-> replied/);

  // Backward transition refused (replied -> claimed)
  const back1 = runCli(["claim", "--project", tmpDir, "--id", steerId]);
  assert.equal(back1.status, 1);
  assert.match(back1.stderr, /journal only moves forward/);

  const doneRes = runCli(["resolve", "--project", tmpDir, "--id", steerId, "--note", "Verified"]);
  assert.equal(doneRes.status, 0, doneRes.stderr);
  assert.match(doneRes.stdout, /-> resolved/);

  // Backward transition refused after resolve (resolved -> replied)
  const back2 = runCli(["reply", "--project", tmpDir, "--id", steerId]);
  assert.equal(back2.status, 1);
  assert.match(back2.stderr, /journal only moves forward/);

  const listJsonRes = runCli(["list", "--project", tmpDir, "--json"]);
  assert.equal(listJsonRes.status, 0);
  const items = JSON.parse(listJsonRes.stdout);
  assert.equal(items.length, 1);
  assert.equal(items[0].status, "resolved");
  assert.equal(items[0].history.length, 4);

  console.log("PASS: 3. Journal enforces forward-only open->claimed->replied->resolved transitions");
  console.log("\nALL 3/3 STEER SECURITY TESTS PASSED");
} finally {
  if (serverProc && serverProc.exitCode === null) {
    serverProc.kill("SIGTERM");
    await new Promise((r) => {
      const timer = setTimeout(() => {
        if (serverProc.exitCode === null) serverProc.kill("SIGKILL");
        r();
      }, 1500);
      serverProc.once("exit", () => {
        clearTimeout(timer);
        r();
      });
    });
  }
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
