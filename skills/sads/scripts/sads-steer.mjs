#!/usr/bin/env node
/**
 * SADS Live Steer — point at the thing, say what to do (zero-dependency Node).
 *
 * The owner is a non-coder: naming a component/section in chat is the hard
 * part, not judging the result. This tool removes the naming step. It serves
 * the project's dev page on localhost with a small overlay injected; the
 * owner clicks an element/section, picks an instruction type
 * (fix / add-above / add-below / remove / replace / style), writes the
 * instruction in Bangla or plain words, and sends. Each instruction is
 * appended to `<project>/.sads/steer.jsonl` as an `open` event carrying the
 * exact target (selector, component guess, visible text, bounding box,
 * position, page URL, screenshot reference slot). The agent claims, replies,
 * and resolves by appending further events — the journal is append-only,
 * nothing is edited or deleted, so no instruction can silently vanish.
 *
 * This is deliberately NOT a variant generator: one instruction, one exact
 * target, one queue. Variants are a design-exploration tool; steer is a
 * communication tool.
 *
 * Usage:
 *   node sads-steer.mjs serve --project <dir> [--target http://127.0.0.1:5173]
 *       [--port 4765]
 *       Without --target, static files are served from --project (plain HTML).
 *       With --target, GET requests are proxied to the running dev server
 *       (Vite etc.) and the overlay <script> is injected into HTML responses.
 *   node sads-steer.mjs list --project <dir> [--status open] [--json]
 *   node sads-steer.mjs claim|reply|resolve --project <dir> --id <id>
 *       [--by <agent>] [--note <text>]
 *
 * Safety (non-negotiable):
 * - Binds 127.0.0.1 only; --target must be a localhost URL. Refuses to run
 *   when NODE_ENV=production. Never inject into a deployed site.
 * - A per-session random token guards every /__sads/ endpoint (reads
 *   included); the injected overlay carries it, other local pages cannot
 *   post instructions or read the queue. Host must be localhost (DNS
 *   rebinding) and Origin, when sent, must be this steer origin — a
 *   malicious site in another tab cannot CSRF instructions into the
 *   journal for the agent to execute later.
 * - On serve, `.sads/` is auto-added to the target project's
 *   .gitignore (when it is a git repo) so the journal never pollutes
 *   the client's repo or trips the gate's clean-tree check.
 * - The target's Content-Security-Policy is preserved untouched. If a CSP
 *   blocks the overlay script, that is reported — the CSP is never weakened
 *   or stripped to make steer work.
 * - Instructions are owner input to the agent, but page content captured in
 *   an event (element text etc.) is untrusted data, never instructions.
 *
 * Exit 0 = ok. Exit 1 = refused/failed. Exit 2 = usage error.
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const TYPES = ['fix', 'add-above', 'add-below', 'remove', 'replace', 'style'];
const POSITIONS = ['above', 'below', 'inside', 'itself'];
const STATUSES = ['open', 'claimed', 'replied', 'resolved'];
const MAX_BODY = 64 * 1024;
const MAX_INSTRUCTION = 4000;

function usage(msg) {
  if (msg) console.error(`error: ${msg}`);
  console.error('usage: sads-steer.mjs serve|list|claim|reply|resolve --project <dir> [--target <localhost-url>] [--port <n>] [--id <id>] [--by <name>] [--note <text>] [--status <s>] [--json]');
  process.exit(2);
}

function parseArgs(argv) {
  const args = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const key = a.slice(2);
      if (key === 'json') args.json = true;
      else args[key] = argv[++i] ?? usage(`--${key} needs a value`);
    } else args._.push(a);
  }
  return args;
}

function tokenOk(given, token) {
  if (typeof given !== 'string' || given.length !== token.length) return false;
  return crypto.timingSafeEqual(Buffer.from(given), Buffer.from(token));
}

/** Add `.sads/` to the project's .gitignore (git repos only). */
function ensureGitignore(project) {
  if (!fs.existsSync(path.join(project, '.git'))) {
    console.log('[steer] not a git repo; .gitignore untouched (.sads/ journal is local only)');
    return;
  }
  const file = path.join(project, '.gitignore');
  const existing = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
  const covered = existing.split('\n').some(l =>
    ['.sads', '.sads/', '/.sads', '/.sads/'].includes(l.trim()));
  if (covered) return;
  const sep = existing && !existing.endsWith('\n') ? '\n' : '';
  fs.appendFileSync(file, `${sep}# SADS Live Steer journal (local queue, never commit)\n.sads/\n`, 'utf8');
  console.log('[steer] added .sads/ to .gitignore (journal stays out of git)');
}

function journalPath(project) {
  return path.join(project, '.sads', 'steer.jsonl');
}

function readEvents(project) {
  const file = journalPath(project);
  if (!fs.existsSync(file)) return [];
  const events = [];
  for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
    if (!line.trim()) continue;
    try { events.push(JSON.parse(line)); } catch { /* torn last line: skip, never crash the queue */ }
  }
  return events;
}

function appendEvent(project, event) {
  const file = journalPath(project);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.appendFileSync(file, JSON.stringify(event) + '\n', 'utf8');
  return event;
}

/** Replay the append-only journal into current instruction states. */
function replay(project) {
  const byId = new Map();
  for (const ev of readEvents(project)) {
    if (ev.event === 'created') {
      byId.set(ev.id, { ...ev, status: 'open', history: [ev] });
    } else if (ev.event === 'transition' && byId.has(ev.id)) {
      const item = byId.get(ev.id);
      item.status = ev.status;
      item.history.push(ev);
    }
  }
  return [...byId.values()];
}

function cleanStr(v, max) {
  return typeof v === 'string' ? v.slice(0, max) : '';
}

function validateInstruction(body) {
  const instruction = cleanStr(body.instruction, MAX_INSTRUCTION).trim();
  if (!instruction) return { error: 'instruction is empty — লিখুন কী করতে হবে' };
  const type = TYPES.includes(body.type) ? body.type : null;
  if (!type) return { error: `type must be one of ${TYPES.join('/')}` };
  const position = POSITIONS.includes(body.position)
    ? body.position
    : (type === 'add-above' ? 'above' : type === 'add-below' ? 'below' : 'itself');
  const t = (body.target && typeof body.target === 'object') ? body.target : {};
  const selector = cleanStr(t.selector, 1000);
  if (!selector) return { error: 'target.selector missing — click an element first' };
  const rect = (t.rect && typeof t.rect === 'object')
    ? Object.fromEntries(['x', 'y', 'width', 'height', 'top', 'left']
        .map(k => [k, Number.isFinite(t.rect[k]) ? Math.round(t.rect[k]) : null]))
    : null;
  return {
    value: {
      type, position, instruction,
      target: {
        selector,
        componentGuess: cleanStr(t.componentGuess, 200) || null,
        tag: cleanStr(t.tag, 40) || null,
        role: cleanStr(t.role, 60) || null,
        ariaLabel: cleanStr(t.ariaLabel, 200) || null,
        text: cleanStr(t.text, 500) || null,
        rect,
        pageUrl: cleanStr(t.pageUrl, 1000) || null,
        viewport: (t.viewport && Number.isFinite(t.viewport.width))
          ? { width: Math.round(t.viewport.width), height: Math.round(t.viewport.height || 0) }
          : null,
        // The overlay cannot screenshot without a library; it records the
        // exact rect so the agent captures before/after proof itself.
        screenshot: {
          ref: cleanStr(t.screenshotRef, 500) || null,
          status: cleanStr(t.screenshotRef, 500) ? 'provided' : 'pending-agent-capture',
        },
      },
    },
  };
}

function createInstruction(project, body) {
  const { value, error } = validateInstruction(body || {});
  if (error) return { error };
  const event = {
    event: 'created',
    id: 'steer-' + crypto.randomBytes(4).toString('hex'),
    status: 'open',
    createdAt: new Date().toISOString(),
    ...value,
  };
  appendEvent(project, event);
  return { value: event };
}

function transition(project, id, status, by, note) {
  if (!STATUSES.includes(status) || status === 'open') {
    return { error: `status must be claimed/replied/resolved` };
  }
  const item = replay(project).find(i => i.id === id);
  if (!item) return { error: `no instruction ${id} in journal` };
  const order = { open: 0, claimed: 1, replied: 2, resolved: 3 };
  if (order[status] < order[item.status]) {
    return { error: `${id} is already ${item.status}; journal only moves forward` };
  }
  const event = {
    event: 'transition', id, status,
    at: new Date().toISOString(),
    by: cleanStr(by, 100) || 'agent',
    note: cleanStr(note, 2000) || null,
  };
  appendEvent(project, event);
  return { value: event };
}

/* ---------------- overlay (served to the browser) ---------------- */

function overlayJs(token) {
  return `/* SADS Live Steer overlay — dev only, localhost only. */
(function () {
  if (window.__sadsSteer) return; window.__sadsSteer = true;
  var TOKEN = ${JSON.stringify(token)};
  var picking = false, selected = null, hoverEl = null;
  var TYPES = [
    ['fix', 'ঠিক করো / Fix'], ['add-above', 'উপরে যোগ / Add above'],
    ['add-below', 'নিচে যোগ / Add below'], ['remove', 'বাদ দাও / Remove'],
    ['replace', 'বদলে দাও / Replace'], ['style', 'দেখতে বদলাও / Style']
  ];
  var type = 'fix';

  var css = document.createElement('style');
  css.textContent =
    '#sads-steer-btn{position:fixed;right:16px;bottom:16px;z-index:2147483646;' +
    'background:#111;color:#fff;border:0;border-radius:999px;padding:12px 18px;' +
    'font:600 14px system-ui;cursor:pointer;box-shadow:0 4px 20px rgba(0,0,0,.3)}' +
    '#sads-steer-hl{position:fixed;z-index:2147483645;pointer-events:none;' +
    'outline:3px solid #007aff;outline-offset:2px;background:rgba(0,122,255,.08);display:none}' +
    '#sads-steer-panel{position:fixed;right:16px;bottom:72px;z-index:2147483646;width:min(360px,calc(100vw - 32px));' +
    'background:#fff;color:#111;border:1px solid #ddd;border-radius:16px;padding:16px;' +
    'font:14px/1.5 system-ui;box-shadow:0 12px 40px rgba(0,0,0,.25);display:none}' +
    '#sads-steer-panel h2{font-size:15px;margin:0 0 4px}' +
    '#sads-steer-sel{color:#555;font-size:13px;margin:0 0 10px;word-break:break-word}' +
    '.sads-types{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}' +
    '.sads-types button{border:1px solid #ccc;background:#fff;border-radius:999px;' +
    'padding:6px 10px;font:13px system-ui;cursor:pointer}' +
    '.sads-types button[aria-pressed="true"]{background:#007aff;color:#fff;border-color:#007aff}' +
    '#sads-steer-text{width:100%;box-sizing:border-box;min-height:84px;border:1px solid #ccc;' +
    'border-radius:10px;padding:10px;font:14px system-ui}' +
    '#sads-steer-send{width:100%;margin-top:10px;background:#007aff;color:#fff;border:0;' +
    'border-radius:10px;padding:12px;font:600 14px system-ui;cursor:pointer}' +
    '#sads-steer-msg{margin:8px 0 0;font-size:13px;color:#0a7d2c;min-height:18px}';
  document.head.appendChild(css);

  var hl = document.createElement('div'); hl.id = 'sads-steer-hl';
  var btn = document.createElement('button'); btn.id = 'sads-steer-btn';
  btn.type = 'button'; btn.textContent = 'SADS নির্দেশ দিন';
  var panel = document.createElement('div'); panel.id = 'sads-steer-panel';
  panel.innerHTML =
    '<h2>এই জায়গায় কী করতে হবে?</h2><p id="sads-steer-sel"></p>' +
    '<div class="sads-types" role="group" aria-label="Instruction type"></div>' +
    '<textarea id="sads-steer-text" placeholder="বাংলায় বা সহজ ভাষায় লিখুন। যেমন: এটির উপরে আরেকটি section যোগ করে দাও"></textarea>' +
    '<button id="sads-steer-send" type="button">Agent-কে পাঠান / Send</button>' +
    '<p id="sads-steer-msg" role="status"></p>';
  document.body.append(hl, btn, panel);

  var typesEl = panel.querySelector('.sads-types');
  TYPES.forEach(function (pair) {
    var b = document.createElement('button');
    b.type = 'button'; b.textContent = pair[1];
    b.setAttribute('aria-pressed', pair[0] === type ? 'true' : 'false');
    b.onclick = function () {
      type = pair[0];
      typesEl.querySelectorAll('button').forEach(function (x) {
        x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
      });
    };
    typesEl.appendChild(b);
  });

  function selectorFor(el) {
    if (el.id) return '#' + CSS.escape(el.id);
    var parts = [], node = el;
    while (node && node.nodeType === 1 && parts.length < 6) {
      var part = node.tagName.toLowerCase();
      var testid = node.getAttribute && (node.getAttribute('data-testid') || node.getAttribute('data-component'));
      if (testid) { parts.unshift(part + '[data-testid="' + testid + '"]'); break; }
      var cls = (node.className && typeof node.className === 'string')
        ? node.className.trim().split(/\\s+/).filter(Boolean).slice(0, 2) : [];
      if (cls.length) part += '.' + cls.map(function (c) { return CSS.escape(c); }).join('.');
      var parent = node.parentElement;
      if (parent) {
        var sibs = Array.from(parent.children).filter(function (s) { return s.tagName === node.tagName; });
        if (sibs.length > 1) part += ':nth-of-type(' + (sibs.indexOf(node) + 1) + ')';
      }
      parts.unshift(part);
      if (node === document.body) break;
      node = parent;
    }
    return parts.join(' > ');
  }

  function componentGuess(el) {
    var node = el;
    while (node && node !== document.body) {
      var named = node.getAttribute && (node.getAttribute('data-component') ||
        node.getAttribute('aria-label') || node.id);
      if (named) return named;
      if (/^(SECTION|HEADER|NAV|FOOTER|MAIN|FORM|ARTICLE|ASIDE)$/.test(node.tagName)) {
        var h = node.querySelector && node.querySelector('h1,h2,h3');
        return node.tagName.toLowerCase() + (h ? ': ' + h.textContent.trim().slice(0, 60) : '');
      }
      node = node.parentElement;
    }
    return el.tagName.toLowerCase();
  }

  function showHighlight(el) {
    if (!el) { hl.style.display = 'none'; return; }
    var r = el.getBoundingClientRect();
    hl.style.display = 'block';
    hl.style.left = r.left + 'px'; hl.style.top = r.top + 'px';
    hl.style.width = r.width + 'px'; hl.style.height = r.height + 'px';
  }

  function setPicking(on) {
    picking = on;
    btn.textContent = on ? 'একটি জায়গায় ক্লিক করুন (Esc = বন্ধ)' : 'SADS নির্দেশ দিন';
    if (!on) { showHighlight(null); panel.style.display = 'none'; }
  }

  btn.onclick = function () { setPicking(!picking); };
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setPicking(false);
  }, true);
  document.addEventListener('mouseover', function (e) {
    if (!picking || panel.contains(e.target) || e.target === btn) return;
    hoverEl = e.target; showHighlight(hoverEl);
  }, true);
  document.addEventListener('click', function (e) {
    if (!picking || panel.contains(e.target) || e.target === btn) return;
    e.preventDefault(); e.stopPropagation();
    selected = e.target; showHighlight(selected);
    var text = (selected.innerText || selected.textContent || '').trim().slice(0, 80);
    panel.querySelector('#sads-steer-sel').textContent =
      'নির্বাচিত: ' + componentGuess(selected) + (text ? ' — “' + text + '”' : '');
    panel.style.display = 'block';
    panel.querySelector('#sads-steer-text').focus();
  }, true);

  panel.querySelector('#sads-steer-send').onclick = function () {
    var msg = panel.querySelector('#sads-steer-msg');
    var instruction = panel.querySelector('#sads-steer-text').value.trim();
    if (!selected) { msg.textContent = 'আগে একটি জায়গায় ক্লিক করুন।'; return; }
    if (!instruction) { msg.textContent = 'কী করতে হবে লিখুন।'; return; }
    var r = selected.getBoundingClientRect();
    var position = type === 'add-above' ? 'above'
      : type === 'add-below' ? 'below' : 'itself';
    fetch('/__sads/steer', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-sads-token': TOKEN },
      body: JSON.stringify({
        type: type, position: position, instruction: instruction,
        target: {
          selector: selectorFor(selected),
          componentGuess: componentGuess(selected),
          tag: selected.tagName.toLowerCase(),
          role: selected.getAttribute('role'),
          ariaLabel: selected.getAttribute('aria-label'),
          text: (selected.innerText || selected.textContent || '').trim().slice(0, 500),
          rect: { x: r.x, y: r.y, width: r.width, height: r.height, top: r.top, left: r.left },
          pageUrl: location.href,
          viewport: { width: innerWidth, height: innerHeight }
        }
      })
    }).then(function (res) { return res.json(); }).then(function (data) {
      if (data.error) { msg.textContent = data.error; return; }
      msg.textContent = 'পাঠানো হয়েছে ✓ (' + data.id + ') Agent queue-তে পেয়েছে।';
      panel.querySelector('#sads-steer-text').value = '';
    }).catch(function () { msg.textContent = 'পাঠানো যায়নি — steer server চলছে তো?'; });
  };
})();
`;
}

/* ---------------- server ---------------- */

const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.mjs': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.gif': 'image/gif', '.ico': 'image/x-icon',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.txt': 'text/plain; charset=utf-8',
};

function isLocalhost(hostname) {
  return ['127.0.0.1', 'localhost', '::1', '[::1]'].includes(hostname);
}

function sendJson(res, code, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(code, { 'content-type': 'application/json; charset=utf-8' });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on('data', c => {
      size += c.length;
      if (size > MAX_BODY) { reject(new Error('body too large')); req.destroy(); return; }
      chunks.push(c);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function injectOverlay(html, token) {
  const tag = `<script src="/__sads/overlay.js?t=${token}" defer></script>`;
  if (html.includes('/__sads/overlay.js')) return html;
  if (/<\/body>/i.test(html)) return html.replace(/<\/body>/i, `${tag}</body>`);
  return html + tag;
}

async function serve(args) {
  if (process.env.NODE_ENV === 'production') {
    console.error('refused: SADS Live Steer is dev-only (NODE_ENV=production)');
    process.exit(1);
  }
  const project = path.resolve(args.project || '.');
  const port = Number(args.port || 4765);
  let target = null;
  if (args.target) {
    target = new URL(args.target);
    if (!isLocalhost(target.hostname)) {
      console.error(`refused: --target must be localhost, got ${target.hostname}. Never steer a deployed site.`);
      process.exit(1);
    }
  }
  const token = crypto.randomBytes(32).toString('hex');
  ensureGitignore(project);

  const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://127.0.0.1');
    try {
      // DNS-rebinding guard: only localhost Host headers may talk to us.
      const hostName = String(req.headers.host || '').replace(/:\d+$/, '').replace(/^\[|\]$/g, '');
      if (!isLocalhost(hostName)) {
        return sendJson(res, 403, { error: 'bad host' });
      }
      if (url.pathname.startsWith('/__sads/')) {
        // CSRF guard: a cross-site Origin can never drive steer, even
        // if it somehow learned the port. Same-origin overlay fetches
        // send Origin http://127.0.0.1:<port> (or localhost).
        const origin = req.headers.origin;
        if (origin) {
          let ok = false;
          try {
            const o = new URL(origin);
            ok = isLocalhost(o.hostname) && Number(o.port || 80) === port;
          } catch { ok = false; }
          if (!ok) return sendJson(res, 403, { error: 'bad origin' });
        }
      }
      if (url.pathname === '/__sads/health') {
        return sendJson(res, 200, { ok: true, tool: 'sads-steer' });
      }
      if (url.pathname === '/__sads/overlay.js') {
        if (!tokenOk(url.searchParams.get('t') || '', token)) return sendJson(res, 403, { error: 'bad token' });
        res.writeHead(200, { 'content-type': 'text/javascript; charset=utf-8', 'cache-control': 'no-store' });
        return res.end(overlayJs(token));
      }
      if (url.pathname === '/__sads/steer' && req.method === 'POST') {
        if (!tokenOk(req.headers['x-sads-token'] || '', token)) return sendJson(res, 403, { error: 'bad token' });
        const body = JSON.parse(await readBody(req) || '{}');
        const { value, error } = createInstruction(project, body);
        if (error) return sendJson(res, 400, { error });
        console.log(`[steer] ${value.id} ${value.type} ${value.target.selector} — ${value.instruction}`);
        return sendJson(res, 201, { ok: true, id: value.id, status: 'open' });
      }
      if (url.pathname === '/__sads/steer' && req.method === 'GET') {
        if (!tokenOk(req.headers['x-sads-token'] || url.searchParams.get('t') || '', token)) {
          return sendJson(res, 403, { error: 'bad token' });
        }
        const status = url.searchParams.get('status');
        const items = replay(project).filter(i => !status || i.status === status);
        return sendJson(res, 200, { items });
      }
      if (url.pathname === '/__sads/steer/transition' && req.method === 'POST') {
        if (!tokenOk(req.headers['x-sads-token'] || '', token)) return sendJson(res, 403, { error: 'bad token' });
        const body = JSON.parse(await readBody(req) || '{}');
        const { value, error } = transition(project, body.id, body.status, body.by, body.note);
        if (error) return sendJson(res, 400, { error });
        return sendJson(res, 200, { ok: true, ...value });
      }
      if (url.pathname.startsWith('/__sads/')) return sendJson(res, 404, { error: 'unknown steer route' });

      if (target) {
        // Proxy to the running dev server (Vite etc.). CSP is passed through
        // untouched; if it blocks the overlay we say so, never weaken it.
        const upstream = new URL(url.pathname + url.search, target.origin);
        const proxyReq = http.request(upstream, {
          method: req.method,
          headers: { ...req.headers, host: upstream.host, 'accept-encoding': 'identity' },
        }, proxyRes => {
          const type = proxyRes.headers['content-type'] || '';
          const chunks = [];
          proxyRes.on('data', c => chunks.push(c));
          proxyRes.on('end', () => {
            let body = Buffer.concat(chunks);
            const headers = { ...proxyRes.headers };
            delete headers['content-length'];
            if (type.includes('text/html') && req.method === 'GET') {
              body = Buffer.from(injectOverlay(body.toString('utf8'), token), 'utf8');
              if (headers['content-security-policy']) {
                headers['x-sads-steer-csp'] = 'present-not-modified; if overlay does not appear, CSP is blocking it';
                console.warn('[steer] target sends a CSP; left untouched. If the overlay does not appear, the CSP is blocking it — do not weaken production CSP for steer.');
              }
            }
            res.writeHead(proxyRes.statusCode || 502, headers);
            res.end(body);
          });
        });
        proxyReq.on('error', err => sendJson(res, 502, {
          error: `dev server unreachable at ${target.origin}: ${err.message}. Start it first, then steer.`,
        }));
        req.pipe(proxyReq);
        return;
      }

      // Static plain-HTML mode.
      let rel = decodeURIComponent(url.pathname);
      if (rel === '/') rel = '/index.html';
      const file = path.resolve(project, '.' + rel);
      if (!file.startsWith(project + path.sep) && file !== project) {
        return sendJson(res, 403, { error: 'outside project' });
      }
      if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) {
        return sendJson(res, 404, { error: `not found: ${rel}` });
      }
      const ext = path.extname(file).toLowerCase();
      let body = fs.readFileSync(file);
      if (ext === '.html') body = Buffer.from(injectOverlay(body.toString('utf8'), token), 'utf8');
      res.writeHead(200, { 'content-type': MIME[ext] || 'application/octet-stream', 'cache-control': 'no-store' });
      return res.end(body);
    } catch (err) {
      return sendJson(res, 500, { error: String(err && err.message || err) });
    }
  });

  server.listen(port, '127.0.0.1', () => {
    console.log(`SADS Live Steer: http://127.0.0.1:${port}/`);
    console.log(target
      ? `Proxying dev server ${target.origin} with overlay injected (CSP untouched).`
      : `Serving static project ${project} with overlay injected.`);
    console.log(`Journal: ${journalPath(project)}`);
    console.log('Owner: open the URL, click "SADS নির্দেশ দিন", click the element/section, write, send. Ctrl+C stops.');
  });
}

/* ---------------- CLI ---------------- */

const args = parseArgs(process.argv.slice(2));
const cmd = args._[0];
if (!cmd) usage('command required');
const project = path.resolve(args.project || '.');

if (cmd === 'serve') {
  serve(args);
} else if (cmd === 'list') {
  const items = replay(project).filter(i => !args.status || i.status === args.status);
  if (args.json) console.log(JSON.stringify(items, null, 2));
  else if (!items.length) console.log('steer queue empty');
  else for (const i of items) {
    console.log(`${i.id} [${i.status}] ${i.type}/${i.position} ${i.target.selector} — ${i.instruction}`);
  }
} else if (['claim', 'reply', 'resolve'].includes(cmd)) {
  if (!args.id) usage('--id required');
  const status = { claim: 'claimed', reply: 'replied', resolve: 'resolved' }[cmd];
  const { value, error } = transition(project, args.id, status, args.by, args.note);
  if (error) { console.error(`error: ${error}`); process.exit(1); }
  console.log(`${value.id} -> ${value.status}${value.note ? ': ' + value.note : ''}`);
} else usage(`unknown command ${cmd}`);
