#!/usr/bin/env node
// SADS slop check: deterministic static tier for the unslop-audit tell
// checklist. Grades stay separate (FAIL / WARN / NOTE) so "0 FAIL"
// stays true. Waivers need a concrete reason in the same line:
//   sads-waive: <rule> <reason at least 24 chars, specific>
// Boilerplate or reused reasons are rejected by re-derivation.
// Usage: node sads-slop-check.mjs <file-or-dir> [...] [--json]
// Exit 1 when any FAIL remains, else 0. Zero dependencies.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, extname } from "node:path";

const EXTS = new Set([".html", ".css", ".jsx", ".tsx", ".vue", ".svelte", ".astro", ".js", ".ts"]);
const RULES = [
  { id: "gradient-text", grade: "FAIL", re: /background-clip\s*:\s*text|bg-clip-text/, msg: "gradient text" },
  { id: "lorem", grade: "FAIL", re: /lorem ipsum/i, msg: "lorem ipsum filler" },
  { id: "emoji-icon", grade: "WARN", re: /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u, msg: "emoji/glyph used in UI source" },
  { id: "transition-all", grade: "WARN", re: /transition\s*:\s*all|transition-all/, msg: "transition: all" },
  { id: "pure-black-white", grade: "WARN", re: /#000000\b|#ffffff\b|#000\b|#fff\b/i, msg: "pure #000/#fff literal" },
  { id: "fake-stat", grade: "WARN", re: /\b(10k\+|1000\+|99%|24\/7 support|trusted by \d)/i, msg: "possible invented stat/proof" },
  { id: "eyebrow-caps", grade: "NOTE", re: /letter-spacing\s*:\s*0\.[2-9]em|tracking-\[0\.[2-9]em\]/, msg: "wide-tracked label (eyebrow check)" },
  { id: "glow-shadow", grade: "NOTE", re: /box-shadow\s*:[^;]*\b(0 0 \d{2,}px)/, msg: "glow-style shadow" },
  { id: "cliche-demo-copy", grade: "WARN", re: /\b(?:Monograph System|Monolith Design System|Architectural(?: Typographic)? Grid|quiet precision)\b/i, msg: "AI-cliché placeholder/demo copy" },
];

function collect(path, out) {
  const st = statSync(path);
  if (st.isDirectory()) {
    for (const name of readdirSync(path)) {
      if (name === "node_modules" || name.startsWith(".")) continue;
      collect(join(path, name), out);
    }
  } else if (EXTS.has(extname(path))) out.push(path);
}

function checkWaiver(line, ruleId, defaultGrade, file, lineIdx, waiverReasons) {
  const waiver = line.match(/sads-waive:\s*([\w-]+)\s+(.+)/);
  if (!waiver || waiver[1] !== ruleId) return defaultGrade;
  const reason = waiver[2].trim();
  const boilerplate = /^(ok|fine|needed|design|owner said so|intentional)\.?$/i.test(reason);
  const reused = waiverReasons.has(reason) && waiverReasons.get(reason) !== `${file}:${lineIdx}`;
  waiverReasons.set(reason, `${file}:${lineIdx}`);
  return (reason.length >= 24 && !boilerplate && !reused) ? "WAIVED" : "FAIL";
}

function detectRootOverflowMasks(content, lines, file, waiverReasons, findings) {
  // Catch CSS blocks where selector directly targets html or body with overflow-x: hidden|clip
  const blockRe = /([^{}]+)\{([^{}]*)\}/gs;
  const seenLines = new Set();
  for (const m of content.matchAll(blockRe)) {
    const selectors = m[1].split(",").map((s) => s.trim());
    const targetsRoot = selectors.some((s) => /(?:^|[\s>+~])(?:html|body)(?:$|[\s.:#\[>+~])/i.test(s) && !/[.#][\w-]*(?:html|body)/i.test(s));
    if (!targetsRoot) continue;
    const body = m[2];
    const declRe = /overflow-x\s*:\s*(?:hidden|clip)\b/gi;
    for (const d of body.matchAll(declRe)) {
      const absIdx = m.index + m[1].length + 1 + d.index;
      const lineNo = content.slice(0, absIdx).split("\n").length;
      if (seenLines.has(lineNo)) continue;
      seenLines.add(lineNo);
      const grade = checkWaiver(lines[lineNo - 1] || "", "root-overflow-mask", "WARN", file, lineNo, waiverReasons);
      findings.push({ file, line: lineNo, rule: "root-overflow-mask", grade, msg: "overflow-x hidden/clip on html/body masks mobile horizontal overflow" });
    }
  }
  // Catch inline Tailwind/utility class on <html> or <body>
  lines.forEach((line, i) => {
    const lineNo = i + 1;
    if (seenLines.has(lineNo)) return;
    if (/<(?:html|body)\b[^>]*\boverflow-x-(?:hidden|clip)\b/i.test(line)) {
      seenLines.add(lineNo);
      const grade = checkWaiver(line, "root-overflow-mask", "WARN", file, lineNo, waiverReasons);
      findings.push({ file, line: lineNo, rule: "root-overflow-mask", grade, msg: "overflow-x hidden/clip on html/body masks mobile horizontal overflow" });
    }
  });
}

const args = process.argv.slice(2);
const json = args.includes("--json");
const targets = args.filter((a) => a !== "--json");
if (!targets.length) { console.error("usage: sads-slop-check.mjs <file-or-dir> [...] [--json]"); process.exit(2); }
const files = [];
for (const t of targets) collect(t, files);

const findings = [];
const waiverReasons = new Map();
for (const file of files) {
  const content = readFileSync(file, "utf8");
  const lines = content.split("\n");
  lines.forEach((line, i) => {
    for (const rule of RULES) {
      if (!rule.re.test(line)) continue;
      const grade = checkWaiver(line, rule.id, rule.grade, file, i + 1, waiverReasons);
      findings.push({ file, line: i + 1, rule: rule.id, grade, msg: rule.msg });
    }
  });
  detectRootOverflowMasks(content, lines, file, waiverReasons, findings);
}
const counts = {};
for (const f of findings) counts[f.grade] = (counts[f.grade] || 0) + 1;
if (json) console.log(JSON.stringify({ files: files.length, counts, findings }, null, 2));
else {
  for (const f of findings) console.log(`${f.grade} ${f.file}:${f.line} ${f.rule} — ${f.msg}`);
  console.log(`slop-check: ${files.length} files, ` + (Object.entries(counts).map(([k, v]) => `${v} ${k}`).join(", ") || "0 findings"));
}
process.exit(counts.FAIL ? 1 : 0);
