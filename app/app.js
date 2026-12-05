/* ===================================================================
   Ôn tập Tài chính doanh nghiệp – @nhuyng2701
   Dữ liệu chương: data/chXX.js (window.CHAPTERS). Chạy được dưới dạng
   PWA (GitHub Pages) và trong ứng dụng Windows (máy chủ localhost).
   =================================================================== */
'use strict';
const CH = (window.CHAPTERS || []).sort((a, b) => a.num - b.num);
const $ = (s, r = document) => r.querySelector(s);
const main = $('#main');
const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
const IS_WEB = /^https?:$/.test(location.protocol);
let IS_DESKTOP = false; // ứng dụng Windows: máy chủ cục bộ trả lời /api/ping

/* ---------- Lưu trữ cục bộ (bản Windows: đồng bộ thêm vào Documents) ---------- */
const PFX = 'tcdn_';
let syncTimer = null;
const store = {
  get(k, d) { try { const v = localStorage.getItem(PFX + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { localStorage.setItem(PFX + k, JSON.stringify(v)); if (IS_DESKTOP) { clearTimeout(syncTimer); syncTimer = setTimeout(saveStateToDisk, 800); } }
};
function dumpState() { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith(PFX)) o[k] = localStorage.getItem(k); } return o; }
function saveStateToDisk() { fetch('/api/state', { method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify(dumpState()) }).catch(() => {}); }
async function detectDesktop() {
  if (!IS_WEB || !/^(127\.0\.0\.1|localhost)$/.test(location.hostname)) return;
  try {
    const r = await fetch('/api/ping', { cache: 'no-store' }); if (!r.ok) return;
    const j = await r.json(); IS_DESKTOP = !!j.desktop; window.DESKTOP_INFO = j;
    // Lần đầu mở trên máy (hoặc hồ sơ trình duyệt bị xóa): khôi phục từ file trong Documents
    if (!Object.keys(dumpState()).length) {
      const s = await fetch('/api/state', { cache: 'no-store' }).then(x => x.ok ? x.json() : null).catch(() => null);
      if (s && typeof s === 'object') { Object.entries(s).forEach(([k, v]) => { if (k.startsWith(PFX)) localStorage.setItem(k, v); }); return true; }
    }
  } catch (e) {}
}

/* ---------- Nhà cung cấp AI ---------- */
// chain: các mô hình dự phòng (thử lần lượt khi mô hình đang chọn quá tải/hết hạn mức/không tồn tại)
const PROVIDERS = {
  gemini: { name: 'Gemini (Google AI Studio)', short: 'Gemini', host: 'generativelanguage.googleapis.com', keyHint: 'AIza… hoặc AQ.…', keyUrl: 'aistudio.google.com/apikey', def: 'gemini-flash-latest',
    models: [['gemini-flash-latest', 'Gemini Flash (bản mới nhất) – nhanh, có hạn mức miễn phí'], ['gemini-flash-lite-latest', 'Gemini Flash-Lite (bản mới nhất) – nhanh nhất'], ['gemini-pro-latest', 'Gemini Pro (bản mới nhất) – kỹ hơn, thường cần bật thanh toán'], ['gemini-3.8-flash', 'Gemini 3.8 Flash'], ['gemini-3.5-flash-lite', 'Gemini 3.5 Flash-Lite']],
    chain: ['gemini-flash-latest', 'gemini-flash-lite-latest', 'gemini-3.8-flash', 'gemini-3.5-flash-lite'] },
  openai: { name: 'OpenAI (ChatGPT)', short: 'OpenAI', host: 'api.openai.com', keyHint: 'sk-…', keyUrl: 'platform.openai.com/api-keys', def: 'gpt-5-mini',
    models: [['gpt-5-mini', 'GPT-5 mini – nhanh, rẻ (mặc định)'], ['gpt-5', 'GPT-5 – kỹ hơn'], ['gpt-5-nano', 'GPT-5 nano – rẻ nhất'], ['gpt-4.1-mini', 'GPT-4.1 mini']],
    chain: ['gpt-5-mini', 'gpt-4.1-mini', 'gpt-5-nano'] },
  claude: { name: 'Claude (Anthropic)', short: 'Claude', host: 'api.anthropic.com', keyHint: 'sk-ant-…', keyUrl: 'console.anthropic.com → API Keys', def: 'claude-sonnet-5-5',
    models: [['claude-sonnet-5-5', 'Claude Sonnet 5.5 – cân bằng (mặc định)'], ['claude-opus-5-5', 'Claude Opus 5.5 – chính xác nhất'], ['claude-haiku-5-5', 'Claude Haiku 5.5 – nhanh, rẻ']],
    chain: ['claude-sonnet-5-5', 'claude-haiku-5-5'] },
  groq: { name: 'Groq', short: 'Groq', host: 'api.groq.com', keyHint: 'gsk_…', keyUrl: 'console.groq.com/keys', def: 'openai/gpt-oss-120b',
    models: [['openai/gpt-oss-120b', 'GPT-OSS 120B – mạnh (mặc định)'], ['llama-3.3-70b-versatile', 'Llama 3.3 70B'], ['openai/gpt-oss-20b', 'GPT-OSS 20B – rất nhanh'], ['llama-3.1-8b-instant', 'Llama 3.1 8B – nhanh nhất']],
    chain: ['openai/gpt-oss-120b', 'llama-3.3-70b-versatile', 'openai/gpt-oss-20b', 'llama-3.1-8b-instant'] },
  grok: { name: 'Grok (xAI)', short: 'Grok', host: 'api.x.ai', keyHint: 'xai-…', keyUrl: 'console.x.ai → API Keys', def: 'grok-4-fast',
    models: [['grok-4-fast', 'Grok 4 Fast – nhanh (mặc định)'], ['grok-4.7', 'Grok 4.7'], ['grok-4', 'Grok 4'], ['grok-3-mini', 'Grok 3 mini – rẻ']],
    chain: ['grok-4-fast', 'grok-4', 'grok-3-mini'] }
};
const settings = () => {
  const s = Object.assign({ provider: 'gemini', keys: {}, models: {} }, store.get('settings', {}));
  s.keys = Object.assign({}, s.keys); s.models = Object.assign({}, s.models);
  if (!PROVIDERS[s.provider]) s.provider = 'gemini';
  s.apiKey = s.keys[s.provider] || '';
  s.model = s.models[s.provider] || PROVIDERS[s.provider].def;
  return s;
};
const history = () => store.get('history', []);
function addHistory(rec) { const h = history(); h.unshift(Object.assign({ t: Date.now() }, rec)); store.set('history', h.slice(0, 300)); }

/* ---------- Tiện ích ---------- */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const chById = id => CH.find(c => c.id === id);
const fmtDate = t => new Date(t).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' });
const htmlToText = h => { const d = document.createElement('div'); d.innerHTML = h; d.querySelectorAll('td,th').forEach(c => c.append(' | ')); d.querySelectorAll('tr,p,li,div,br,h4,caption').forEach(c => c.append('\n')); return d.textContent.replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim(); };
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const chLabel = c => 'Chương ' + c.num;
function bestScore(chId) { const s = history().filter(h => h.kind === 'quiz' && h.ch === chId).map(h => h.score10); return s.length ? Math.max(...s) : null; }
function ringStyle(p) { return `background:conic-gradient(var(--sage) ${p * 3.6}deg, var(--paper-2) 0)`; }
const sleep = ms => new Promise(res => setTimeout(res, ms));
/* Công thức LaTeX đơn giản mà AI hay viết (\frac, ^, \text, \times…) → HTML dễ đọc, không cần thư viện */
function tex(s) {
  s = esc(s.trim());
  const cmd = (re, f) => { let p; do { p = s; s = s.replace(re, f); } while (s !== p); };
  cmd(/\\(?:text|mathrm|textbf|mathbf|operatorname|textit|mbox)\s*\{([^{}]*)\}/g, '$1');
  cmd(/\\sqrt\s*\{([^{}]*)\}/g, '√($1)');
  cmd(/\\[dt]?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, '<span class="frac"><span>$1</span><span>$2</span></span>');
  cmd(/\^\s*\{([^{}]*)\}/g, '<sup>$1</sup>');
  cmd(/_\s*\{([^{}]*)\}/g, '<sub>$1</sub>');
  s = s.replace(/\^([\w.,−-]+)/g, '<sup>$1</sup>').replace(/_(\w+)/g, '<sub>$1</sub>');
  const SYM = { times: '×', cdot: '·', div: '÷', approx: '≈', le: '≤', leq: '≤', ge: '≥', geq: '≥', neq: '≠', ne: '≠', pm: '±', Delta: 'Δ', delta: 'δ', Sigma: 'Σ', sum: 'Σ', infty: '∞', alpha: 'α', beta: 'β', sigma: 'σ', rho: 'ρ', mu: 'μ',
    rightarrow: '→', Rightarrow: '⇒', to: '→', implies: '⇒', ldots: '…', cdots: '…', dots: '…', quad: ' ', qquad: ' ', '%': '%', '$': '$', '&amp;': '', ',': ' ', ';': ' ', ':': ' ', '!': '', ' ': ' ', left: '', right: '', big: '', Big: '', displaystyle: '' };
  s = s.replace(/\\(left|right|big|Big)\b\s*([()[\]|.]|\\\{|\\\})?/g, (m, c, d) => d && d !== '.' ? d.replace('\\', '') : '');
  s = s.replace(/\\([A-Za-z]+|[%$,;:! ]|&amp;)/g, (m, c) => c in SYM ? SYM[c] : c);
  s = s.replace(/&amp;/g, '').replace(/\\\\/g, '<br>').replace(/[{}]/g, '');
  return s.replace(/-/g, '−');
}
function md(t) { // markdown tối giản cho câu trả lời của AI (đậm, nghiêng, mã, tiêu đề, danh sách, bảng, công thức)
  const math = [];
  const keep = (m, html) => { math.push(html); return '\u0002' + (math.length - 1) + '\u0003'; };
  t = String(t)
    // Khối ``` … ``` (AI hay bọc công thức trong khối mã) → hộp công thức; khối chưa đóng (đang stream) cũng không lộ dấu ```
    .replace(/(^|\n)[ \t]*```[\w-]*[ \t]*\n?([\s\S]*?)(?:\n[ \t]*```[ \t]*(?=\n|$)|```|$)/g, (m, pre, body) => {
      const ls = body.split('\n').map(x => x.trim()).filter(Boolean);
      if (!ls.length) return pre;
      // Khối chứa văn bản thường (gạch đầu dòng, chữ đậm, câu dài) → chỉ bỏ dấu ```, hiển thị như đoạn văn
      if (ls.some(x => /^([-*•]|\d+[.)])\s|\*\*|^#/.test(x) || x.length > 140)) return pre + body.replace(/^\n+|\n+$/g, '') + '\n';
      return pre + keep(m, '<div class="formula mathf">' + ls.map(tex).join('<br>') + '</div>') + '\n';
    })
    .replace(/\\\[([\s\S]*?)\\\]|\$\$([\s\S]*?)\$\$/g, (m, a, b) => '\n' + keep(m, '<div class="formula mathf">' + tex(a != null ? a : b) + '</div>') + '\n')
    .replace(/\\\(([\s\S]*?)\\\)/g, (m, a) => keep(m, '<span class="mathi">' + tex(a) + '</span>'))
    .replace(/<br\s*\/?>/gi, '\u0001');
  const lines = esc(t).split('\n'); let out = '', list = '', table = [];
  const fin = h => h.replace(/<p>\s*\u0002(\d+)\u0003\s*<\/p>/g, (m, i) => math[i]).replace(/\u0002(\d+)\u0003/g, (m, i) => math[i]).replace(/\u0001/g, '<br>');
  // Công thức viết thường: x^t, (1 + r)^(−t), CF_t, EPS_1 → chỉ số trên/dưới
  const supsub = l => l
    .replace(/([\w)\]%])\^\(([^()]{1,24})\)/g, '$1<sup>$2</sup>')
    .replace(/([\w)\]%])\^\{([^{}]{1,24})\}/g, '$1<sup>$2</sup>')
    .replace(/([\w)\]%])\^([−-]?[\w.,]{1,8})/g, '$1<sup>$2</sup>')
    .replace(/([A-Za-zΔ)])_\{([^{}]{1,12})\}/g, '$1<sub>$2</sub>')
    .replace(/([A-Za-zΔ)])_([A-Za-z0-9]{1,4})(?![\w])/g, '$1<sub>$2</sub>');
  const inline = l => supsub(l.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[^*])\*([^*\s][^*]*?)\*/g, '$1<i>$2</i>').replace(/`([^`]+)`/g, '<code>$1</code>'));
  const flushT = () => { if (!table.length) return; const rows = table.filter(r => !/^\|?\s*:?-{2,}/.test(r)).map(r => r.replace(/^\||\|$/g, '').split('|').map(c => inline(c.trim())));
    out += '<div class="tblwrap"><table class="dt">' + rows.map((r, i) => '<tr>' + r.map(c => i ? `<td>${c}</td>` : `<th>${c}</th>`).join('') + '</tr>').join('') + '</table></div>'; table = []; };
  const flushL = () => { if (list) { out += `</${list}>`; list = ''; } };
  for (const raw of lines) {
    const l = raw.trimEnd();
    if (/^\s*\|.*\|\s*$/.test(l)) { flushL(); table.push(l.trim()); continue; } else flushT();
    const ul = /^\s*[-*•]\s+(.*)/.exec(l), ol = /^\s*\d+[.)]\s+(.*)/.exec(l);
    if (ul || ol) { const t2 = ul ? 'ul' : 'ol'; if (list !== t2) { flushL(); out += `<${t2}>`; list = t2; } out += '<li>' + inline((ul || ol)[1]) + '</li>'; continue; }
    flushL();
    if (/^#{1,6}\s/.test(l)) out += '<h4>' + inline(l.replace(/^#+\s/, '')) + '</h4>';
    else if (/^-{3,}$/.test(l.trim())) out += '<hr>';
    else if (l.trim()) out += '<p>' + inline(l) + '</p>';
  }
  flushT(); flushL(); return fin(out);
}
const icon = {
  book: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2zM22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/></svg>',
  quiz: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.01"/></svg>',
  doc: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/></svg>',
  check: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
  layers: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 2 10 5-10 5L2 7zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>',
  star: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/></svg>',
  ai: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/><circle cx="12" cy="12" r="3"/></svg>',
  cal: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>'
};

/* =================================================================
   GỌI AI: trả lời dạng luồng, tự thử lại khi quá tải, tự đổi mô hình
   ================================================================= */
const BUSY = [500, 502, 503, 504, 529];
class AIError extends Error { constructor(msg, o = {}) { super(msg); Object.assign(this, o); } }
function retryAfterSec(r, j) {
  const h = parseFloat(r && r.headers.get('retry-after')); if (h > 0) return h;
  const err = Array.isArray(j) ? j[0] && j[0].error : j && j.error;
  const ri = err && Array.isArray(err.details) && err.details.find(d => d && d.retryDelay);
  if (ri) { const s = parseFloat(ri.retryDelay); if (s > 0) return s; }
  const m = /(?:retry|try again) in\s+([\d.]+)\s*s/i.exec((err && err.message) || ''); return m ? +m[1] : 0;
}
// Đọc luồng SSE: gọi onEvent(json) cho mỗi dòng "data: {...}"
async function readSSE(res, onEvent, signal) {
  const reader = res.body.getReader(), dec = new TextDecoder(); let buf = '';
  for (;;) {
    if (signal && signal.aborted) { try { reader.cancel(); } catch (e) {} throw new AIError('Đã dừng.', { aborted: true }); }
    const { value, done } = await reader.read(); if (done) break;
    buf += dec.decode(value, { stream: true });
    let i; while ((i = buf.indexOf('\n')) >= 0) {
      const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
      if (!line.startsWith('data:')) continue; const d = line.slice(5).trim();
      if (!d || d === '[DONE]') continue;
      let ev; try { ev = JSON.parse(d); } catch (e) { continue; }
      onEvent(ev);
    }
  }
}
// Dựng yêu cầu cho từng nhà cung cấp; trả về { url, headers, body, parse(ev, acc) }
function buildRequest(p, key, model, system, user, maxTokens, opts) {
  if (p === 'gemini') {
    const body = { systemInstruction: { parts: [{ text: system }] }, contents: [{ role: 'user', parts: [{ text: user }] }], generationConfig: { maxOutputTokens: maxTokens + 4096 } };
    if (opts.think === 'level') body.generationConfig.thinkingConfig = { thinkingLevel: 'low' };
    else if (opts.think === 'budget') body.generationConfig.thinkingConfig = { thinkingBudget: 1024 };
    return { url: 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':streamGenerateContent?alt=sse', headers: { 'x-goog-api-key': key }, body,
      parse(ev, acc) {
        if (ev.error) throw new AIError('Gemini: ' + (ev.error.message || ev.error.status), { busy: /overload|unavailable|high demand/i.test(ev.error.message || ev.error.status || '') });
        if (ev.promptFeedback && ev.promptFeedback.blockReason) throw new AIError('Gemini từ chối yêu cầu (' + ev.promptFeedback.blockReason + ').');
        const c = (ev.candidates || [])[0]; if (!c) return;
        if (c.finishReason) acc.finish = c.finishReason;
        for (const part of ((c.content && c.content.parts) || [])) { if (part.text && part.thought) acc.thinking = true; else if (part.text) acc.text += part.text; }
      } };
  }
  if (p === 'claude') {
    return { url: 'https://api.anthropic.com/v1/messages', headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
      body: { model, max_tokens: maxTokens, system, stream: true, messages: [{ role: 'user', content: user }] },
      parse(ev, acc) {
        if (ev.type === 'content_block_delta' && ev.delta && ev.delta.type === 'text_delta') acc.text += ev.delta.text;
        else if (ev.type === 'message_delta' && ev.delta && ev.delta.stop_reason) acc.finish = ev.delta.stop_reason;
        else if (ev.type === 'error') throw new AIError('Claude: ' + ((ev.error && ev.error.message) || 'lỗi'), { busy: /overload/i.test((ev.error && ev.error.type) || '') });
      } };
  }
  // OpenAI, Groq, Grok: chuẩn Chat Completions
  const url = { openai: 'https://api.openai.com/v1/chat/completions', groq: 'https://api.groq.com/openai/v1/chat/completions', grok: 'https://api.x.ai/v1/chat/completions' }[p];
  const body = { model, stream: true, messages: [{ role: 'system', content: system }, { role: 'user', content: user }] };
  if (p === 'openai') { body.max_completion_tokens = maxTokens + 4096; if (/^(gpt-5|o\d)/.test(model)) body.reasoning_effort = 'low'; } else body.max_tokens = maxTokens;
  return { url, headers: { authorization: 'Bearer ' + key }, body,
    parse(ev, acc) {
      if (ev.error) throw new AIError(PROVIDERS[p].short + ': ' + (ev.error.message || 'lỗi'));
      const c = (ev.choices || [])[0]; if (!c) return;
      if (c.delta && typeof c.delta.content === 'string') acc.text += c.delta.content;
      if (c.delta && (c.delta.reasoning || c.delta.reasoning_content)) acc.thinking = true;
      if (c.finish_reason) acc.finish = c.finish_reason;
    } };
}
// Đọc lỗi HTTP thành thông báo dễ hiểu + phân loại (quá tải / hết hạn mức / sai key / không có mô hình)
async function httpError(r, who, model) {
  const raw = await r.text().catch(() => ''); let j = {}; try { j = JSON.parse(raw); } catch (e) {}
  const err = Array.isArray(j) ? j[0] && j[0].error : j.error;
  const m = (err && (err.message || (typeof err === 'string' ? err : ''))) || j.message || raw.slice(0, 200) || r.statusText;
  const ra = retryAfterSec(r, j), s = r.status;
  if (s === 401 || s === 403 || (s === 400 && /api[ _-]?key|unauthori|invalid.*key/i.test(m))) return new AIError('API key ' + who + ' không hợp lệ hoặc không có quyền (' + s + '). ' + m, { fatal: true, status: s });
  if (s === 404 || (s === 400 && /model.*(not|does not exist|invalid|unsupported|decommission)|not found|no such model/i.test(m))) return new AIError('Không dùng được mô hình "' + model + '" (' + s + ').', { next: true, status: s });
  if (s === 429) {
    const zero = /limit:\s*0\b|PerDay|per day|daily|insufficient_quota|exceeded your current quota|credit|billing/i.test(m);
    return new AIError(zero ? 'Mô hình "' + model + '" đã hết hạn mức (hoặc không có hạn mức miễn phí) với key này.' : 'Vượt giới hạn số lượt/phút của ' + who + ' (429).', { status: 429, quota: zero, busy: !zero, wait: ra, raw: m });
  }
  if (BUSY.includes(s) || /overload|high demand|unavailable/i.test(m)) return new AIError('Máy chủ ' + who + ' đang quá tải (' + s + ').', { busy: true, status: s, wait: ra, raw: m });
  if (s === 400 && /think|reasoning/i.test(m)) return new AIError(m, { thinkBad: true, status: 400 });
  return new AIError('Lỗi API ' + who + ' ' + s + ': ' + m, { status: s, fatal: true });
}
/* askAI(system, user, { onText(text), onStatus(msg), signal, maxTokens, timeout })
   → { text, model, notice }. Trả lời hiện dần qua onText. */
const GEM_THINK = {}; // cách đặt "suy nghĩ" mà từng mô hình Gemini chấp nhận
async function askAI(system, user, o = {}) {
  const s = settings(), P = PROVIDERS[s.provider], who = P.short;
  if (!s.apiKey) throw new AIError('Chưa có API key ' + P.name + '. Vào mục "Cài đặt AI" để nhập key.', { fatal: true });
  const status = o.onStatus || (() => {}), onText = o.onText || (() => {});
  const chain = [...new Set([s.model, ...P.chain])];
  const maxTokens = o.maxTokens || 3000, idle = o.timeout || 60000;
  let lastErr = null, notice = '';
  for (let round = 0; round < 2; round++) {
    let anyBusy = false;
    if (round === 1) { for (let left = 15; left > 0; left--) { if (o.signal && o.signal.aborted) throw new AIError('Đã dừng.', { aborted: true }); status('Tất cả mô hình ' + who + ' đang bận – chờ ' + left + ' giây rồi thử lại vòng 2…'); await sleep(1000); } }
    for (let mi = 0; mi < chain.length; mi++) {
      const model = chain[mi];
      if (mi > 0 || round > 0) status('Đang thử mô hình dự phòng ' + model + '…');
      for (let attempt = 0; attempt < (mi === 0 ? 3 : 2); attempt++) {
        const acc = { text: '', finish: '', thinking: false };
        const ctl = new AbortController(); let timer = null;
        const kick = () => { clearTimeout(timer); timer = setTimeout(() => ctl.abort(), idle); }; // hết thời gian nếu im lặng quá lâu
        const onAbort = () => ctl.abort(); if (o.signal) o.signal.addEventListener('abort', onAbort);
        let think = s.provider === 'gemini' ? (GEM_THINK[model] || 'level') : null;
        try {
          for (;;) {
            const rq = buildRequest(s.provider, s.apiKey, model, system, user, maxTokens, { think });
            kick();
            let r;
            try { r = await fetch(rq.url, { method: 'POST', headers: Object.assign({ 'content-type': 'application/json' }, rq.headers), body: JSON.stringify(rq.body), signal: ctl.signal }); }
            catch (e) { if (o.signal && o.signal.aborted) throw new AIError('Đã dừng.', { aborted: true }); if (e.name === 'AbortError') throw new AIError('Máy chủ ' + who + ' không phản hồi sau ' + Math.round(idle / 1000) + ' giây.', { busy: true, timeout: true }); throw new AIError('Không kết nối được tới ' + P.host + '. Kiểm tra Internet. (' + e.message + ')', { busy: true, net: true }); }
            if (!r.ok) {
              const e = await httpError(r, who, model);
              if (e.thinkBad && think && think !== 'none') { think = think === 'level' ? 'budget' : 'none'; continue; } // mô hình không nhận tham số suy nghĩ → thử cách khác
              throw e;
            }
            if (think) GEM_THINK[model] = think;
            status(who + ' (' + model + ') đang suy nghĩ…');
            let last = 0;
            await readSSE(r, ev => { kick(); const before = acc.text.length; rq.parse(ev, acc); if (acc.text.length !== before) { const now = performance.now(); if (now - last > 40) { last = now; onText(acc.text, false); } } else if (acc.thinking && !acc.text) status(who + ' (' + model + ') đang suy nghĩ…'); }, o.signal);
            break;
          }
          clearTimeout(timer);
          if (!acc.text.trim()) {
            if (acc.finish && /MAX_TOKENS|length/i.test(acc.finish)) throw new AIError('AI dùng hết giới hạn độ dài cho phần suy nghĩ mà chưa viết câu trả lời.', { next: true });
            throw new AIError(who + ' không trả về nội dung (' + (acc.finish || '?') + ').', { next: true });
          }
          onText(acc.text, true);
          if (model !== s.model) notice = 'Mô hình "' + s.model + '" ' + (lastErr && lastErr.quota ? 'đã hết hạn mức' : lastErr && lastErr.next ? 'không dùng được' : 'đang quá tải') + ' nên lần này ứng dụng dùng "' + model + '".';
          if (acc.finish && /MAX_TOKENS|length|max_tokens/i.test(acc.finish)) notice = (notice ? notice + ' ' : '') + 'Câu trả lời có thể bị cắt ở cuối vì giới hạn độ dài.';
          return { text: acc.text, model, notice };
        } catch (e) {
          clearTimeout(timer); if (o.signal) o.signal.removeEventListener('abort', onAbort);
          if (e.aborted || (o.signal && o.signal.aborted)) throw new AIError('Đã dừng.', { aborted: true });
          if (acc.text.length > 300) { onText(acc.text, true); return { text: acc.text, model, notice: 'Kết nối bị gián đoạn khi AI đang viết; đây là phần đã nhận được.' }; }
          lastErr = e;
          if (e.fatal) throw e;
          if (e.quota || e.next) break; // sang mô hình kế tiếp
          if (e.busy) {
            anyBusy = true;
            if (attempt < (mi === 0 ? 2 : 1)) {
              const wait = Math.min(e.wait > 0 ? e.wait * 1000 + 500 : [2000, 5000, 9000][attempt], 20000) + Math.random() * 800;
              for (let left = Math.ceil(wait / 1000); left > 0; left--) { if (o.signal && o.signal.aborted) throw new AIError('Đã dừng.', { aborted: true }); status(e.message + ' Tự thử lại sau ' + left + ' giây (' + model + ', lần ' + (attempt + 2) + ')…'); await sleep(1000); }
              continue;
            }
            break;
          }
          throw e;
        }
      }
    }
    if (!anyBusy) break;
  }
  if (lastErr && lastErr.quota) throw new AIError('Key ' + P.name + ' đã hết hạn mức cho tất cả mô hình dự phòng (' + chain.join(', ') + '). Hãy chờ hạn mức được làm mới, bật thanh toán cho key, hoặc chuyển nhà cung cấp khác trong Cài đặt AI.');
  if (lastErr && lastErr.busy) throw new AIError('Máy chủ ' + who + ' vẫn quá tải ở mọi mô hình sau khi đã tự thử lại (' + chain.join(', ') + '). Đây là lỗi tạm thời từ phía nhà cung cấp – hãy thử lại sau ít phút hoặc chọn nhà cung cấp khác.');
  throw lastErr || new AIError('Không gọi được AI.');
}
// Kiểm tra key thật nhanh bằng API liệt kê mô hình (không sinh văn bản, chờ tối đa 8 giây)
async function checkKey(provider, key) {
  if (!key) throw new Error('Chưa nhập API key.');
  const P = PROVIDERS[provider];
  const req = {
    gemini: ['https://generativelanguage.googleapis.com/v1beta/models?pageSize=200', { 'x-goog-api-key': key }],
    openai: ['https://api.openai.com/v1/models', { authorization: 'Bearer ' + key }],
    groq: ['https://api.groq.com/openai/v1/models', { authorization: 'Bearer ' + key }],
    grok: ['https://api.x.ai/v1/models', { authorization: 'Bearer ' + key }],
    claude: ['https://api.anthropic.com/v1/models?limit=100', { 'x-api-key': key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' }]
  }[provider];
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 8000);
  let r;
  try { r = await fetch(req[0], { headers: req[1], signal: ctl.signal }); }
  catch (e) { throw new Error(e.name === 'AbortError' ? 'Máy chủ ' + P.short + ' không phản hồi sau 8 giây – kiểm tra Internet rồi thử lại.' : 'Không kết nối được tới ' + P.host + ' (' + e.message + ').'); }
  finally { clearTimeout(t); }
  if (r.ok) { const j = await r.json().catch(() => ({})); const ids = (j.data || j.models || []).map(m => String(m.id || m.name || '').replace(/^models\//, '')).filter(Boolean); return ids; }
  const e = await httpError(r, P.short, '');
  if (r.status === 429) throw new Error('Key hợp lệ nhưng đang bị giới hạn (429): ' + (e.raw || ''));
  throw new Error(e.message + ' Hãy kiểm tra lại key (dán đủ, không thừa dấu cách) hoặc tạo key mới tại ' + P.keyUrl + '.');
}
// Khung hiển thị câu trả lời AI dạng luồng
function aiBox(el, title) {
  el.innerHTML = `<div class="ai"><div class="row"><h4 style="margin:0">✦ ${esc(title)}</h4><span class="spacer"></span><button class="btn ghost small" data-stop>Dừng</button></div><div class="aistat hint"><span class="spin"></span> Đang kết nối…</div><div class="aitext"></div><div class="ainote hint"></div></div>`;
  const stat = el.querySelector('.aistat'), txt = el.querySelector('.aitext'), note = el.querySelector('.ainote'), stop = el.querySelector('[data-stop]');
  const ctl = new AbortController(); stop.onclick = () => ctl.abort();
  let raf = 0, pending = '';
  return {
    signal: ctl.signal,
    onStatus: m => { stat.style.display = ''; stat.innerHTML = '<span class="spin"></span> ' + esc(m); },
    onText: (t, done) => { pending = t; stat.style.display = 'none'; if (done) { cancelAnimationFrame(raf); txt.innerHTML = md(t); return; } if (!raf) raf = requestAnimationFrame(() => { raf = 0; txt.innerHTML = md(pending) + '<span class="caret"></span>'; }); },
    done(res) { stop.remove(); stat.style.display = 'none'; note.innerHTML = 'Mô hình: ' + esc(res.model) + (res.notice ? ' · <span style="color:var(--clay)">ⓘ ' + esc(res.notice) + '</span>' : ''); },
    fail(e) { stop.remove(); stat.style.display = 'none'; cancelAnimationFrame(raf); if (pending) txt.innerHTML = md(pending); note.innerHTML = `<div class="err">${esc(e.message)}</div>` + (e.fatal ? '<a class="btn ghost small" href="#/settings">Mở Cài đặt AI</a>' : ''); }
  };
}
const TUTOR = 'Bạn là giảng viên môn Tài chính doanh nghiệp (giáo trình Corporate Finance – Ross, Westerfield, Jaffe; ký hiệu như slide của lớp: CF(A) = CF(B) + CF(S), NWC, OCF, NPV, IRR, M&M…). Trả lời bằng tiếng Việt, ngắn gọn, rõ ràng, dùng gạch đầu dòng và trình bày phép tính từng bước. Dùng dấu chấm phân cách hàng nghìn và dấu phẩy thập phân theo kiểu Việt Nam. KHÔNG dùng LaTeX (không \\frac, \\[ \\], $$), KHÔNG bọc công thức trong khối mã ``` hay dấu ` và KHÔNG dùng thẻ HTML như <br>; viết công thức bằng văn bản thường trên một dòng, ví dụ: NPV = −1.000 + 400/1,1 + 400/1,1^2 = −305,79.';

/* ---------- Thanh điều hướng ---------- */
function renderNav() {
  const r = location.hash || '#/';
  const on = href => href === '#/' ? (r === '#/' || r === '#') : (r === href || r.startsWith(href + '/'));
  const item = (href, num, label, extra = '') => `<a href="${href}" class="${on(href) ? 'active' : ''}"><span class="num">${num}</span><span>${label}</span>${extra}</a>`;
  const best = c => { const b = bestScore(c.id); return b != null ? `<span class="best">${b.toFixed(1)}</span>` : ''; };
  const chItems = CH.map(c => item('#/ch/' + c.id, c.num, esc(c.short || c.title), best(c))).join('');
  $('#nav').innerHTML = '<div class="sec">Tổng quan</div>' + item('#/', '⌂', 'Trang chủ') + '<div class="sec">Khóa học</div>' + chItems
    + '<div class="sec">Luyện thi</div>' + item('#/docs', '▤', 'Tài liệu') + item('#/exam', '✎', 'Luyện đề tổng hợp') + item('#/history', '☰', 'Kết quả học tập') + item('#/settings', '⚙', 'Cài đặt AI') + item('#/about', 'ⓘ', 'Giới thiệu');
  const inCh = r.startsWith('#/ch/');
  $('#topnav').innerHTML = `<a href="#/" class="${on('#/') ? 'active' : ''}">Trang chủ</a>
    <div class="dd ${inCh ? 'active' : ''}" id="dd"><button type="button" aria-haspopup="true">Khóa học <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="m6 9 6 6 6-6"/></svg></button><div class="ddpanel">${chItems}</div></div>
    <a href="#/docs" class="${on('#/docs') ? 'active' : ''}">Tài liệu</a>
    <a href="#/exam" class="${on('#/exam') ? 'active' : ''}">Luyện đề</a>
    <a href="#/history" class="${on('#/history') ? 'active' : ''}">Kết quả</a>`;
  const dd = $('#dd'); dd.querySelector('button').onclick = e => { e.stopPropagation(); dd.classList.toggle('open'); };
  if (matchMedia('(hover:hover)').matches) { dd.onmouseenter = () => dd.classList.add('open'); dd.onmouseleave = () => dd.classList.remove('open'); }
  const s = settings();
  const st = s.apiKey ? 'AI: ' + esc(PROVIDERS[s.provider].short) + ' · ' + esc(s.model) : 'AI: chưa có API key';
  $('#aistatus').innerHTML = `<span class="dot ${s.apiKey ? 'on' : ''}"></span>${st}`;
  const ab = $('#aibtn'); ab.title = st; ab.querySelector('.dot').className = 'dot' + (s.apiKey ? ' on' : ''); ab.classList.toggle('active', on('#/settings'));
}
document.addEventListener('click', e => { const dd = $('#dd'); if (dd && !e.target.closest('#dd')) dd.classList.remove('open'); });

/* ---------- Hình minh họa (SVG tự vẽ, màu tự nhiên) ---------- */
const ART = (() => {
  const L = '#e8f1ec', M = '#a9cdbb', T = '#2f7d68', D = '#183a4a', G = '#e3a84a', W = '#ffffff', S = '#c3d6cc';
  const doc = (x, y, w, h, head = T) => `<g><rect x="${x + 5}" y="${y + 6}" width="${w}" height="${h}" rx="6" fill="#000" opacity=".16"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${W}"/><rect x="${x + 10}" y="${y + 10}" width="${w * .55}" height="7" rx="3" fill="${head}"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${x + 10}" y="${y + 26 + i * 12}" width="${w - 20 - (i % 2) * w * .2}" height="5" rx="2.5" fill="${S}"/>`).join('')}</g>`;
  const bars = (x, y, w, h) => { const bw = w / 7; return `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${W}"/>${[.35, .55, .45, .8].map((k, i) => `<rect x="${x + bw * (1 + i * 1.4)}" y="${y + h - 12 - (h - 30) * k}" width="${bw}" height="${(h - 30) * k}" rx="2" fill="${i % 2 ? D : T}"/>`).join('')}<rect x="${x + 10}" y="${y + h - 12}" width="${w - 20}" height="2.5" fill="${D}"/></g>`; };
  const pie = (cx, cy, r) => `<g><circle cx="${cx}" cy="${cy}" r="${r}" fill="${M}"/><path d="M${cx} ${cy} L${cx} ${cy - r} A${r} ${r} 0 0 1 ${cx + r * .95} ${cy + r * .3} Z" fill="${T}"/><path d="M${cx + 4} ${cy - 4} L${cx + 4} ${cy - r - 4} A${r} ${r} 0 0 1 ${cx + r + 3} ${cy - 6} Z" fill="${D}" opacity=".85"/></g>`;
  const coins = (x, y, n = 4) => `<g>${[...Array(n)].map((_, i) => `<ellipse cx="${x}" cy="${y - i * 7}" rx="18" ry="6" fill="${i === n - 1 ? '#f3cd7c' : G}" stroke="#b9822c" stroke-width="1.5"/>`).join('')}</g>`;
  const clock = (cx, cy, r) => `<g><circle cx="${cx}" cy="${cy}" r="${r}" fill="${W}" stroke="${T}" stroke-width="5"/><path d="M${cx} ${cy} L${cx} ${cy - r * .55} M${cx} ${cy} L${cx + r * .4} ${cy + r * .15}" stroke="${D}" stroke-width="4" stroke-linecap="round"/></g>`;
  const check = (cx, cy, r) => `<g><circle cx="${cx}" cy="${cy}" r="${r}" fill="${T}"/><path d="M${cx - r * .45} ${cy} l${r * .3} ${r * .32} l${r * .6} ${r * .62 * -1}" fill="none" stroke="${W}" stroke-width="${r * .22}" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  const scale = (x, y, w) => `<g stroke="${L}" stroke-width="4" stroke-linecap="round" fill="none"><line x1="${x + w / 2}" y1="${y}" x2="${x + w / 2}" y2="${y + w * .7}"/><line x1="${x + w * .2}" y1="${y + w * .78}" x2="${x + w * .8}" y2="${y + w * .78}"/><line x1="${x}" y1="${y + w * .12}" x2="${x + w}" y2="${y + w * .12}"/><path d="M${x} ${y + w * .12} l-14 34 h28 z M${x + w} ${y + w * .12} l-14 34 h28 z" fill="${M}" fill-opacity=".5"/></g>`;
  const pillars = (x, y, w) => `<g fill="${L}"><path d="M${x} ${y + w * .28} L${x + w / 2} ${y} L${x + w} ${y + w * .28} Z" fill="${M}"/>${[0, 1, 2, 3].map(i => `<rect x="${x + w * (.1 + i * .22)}" y="${y + w * .34}" width="${w * .12}" height="${w * .46}" rx="2"/>`).join('')}<rect x="${x - 4}" y="${y + w * .82}" width="${w + 8}" height="${w * .1}" rx="2" fill="${T}"/></g>`;
  const box = (x, y, s) => `<g><path d="M${x} ${y + s * .25} L${x + s * .5} ${y} L${x + s * 1.25} ${y} L${x + s * .75} ${y + s * .25} Z" fill="#e9c38a"/><rect x="${x}" y="${y + s * .25}" width="${s * .75}" height="${s * .75}" fill="#d6a565"/><path d="M${x + s * .75} ${y + s * .25} L${x + s * 1.25} ${y} L${x + s * 1.25} ${y + s * .75} L${x + s * .75} ${y + s}" fill="#b8874a"/></g>`;
  const ccard = (x, y, w) => `<g><rect x="${x}" y="${y}" width="${w}" height="${w * .62}" rx="8" fill="${T}"/><rect x="${x}" y="${y + w * .14}" width="${w}" height="${w * .1}" fill="${D}"/><rect x="${x + w * .1}" y="${y + w * .36}" width="${w * .18}" height="${w * .12}" rx="2" fill="${G}"/></g>`;
  const line = (x, y, w, h) => `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${W}"/><polyline points="${[[.1, .8], [.3, .58], [.48, .66], [.68, .34], [.9, .2]].map(p => (x + w * p[0]) + ',' + (y + h * p[1])).join(' ')}" fill="none" stroke="${T}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${x + w * .9}" cy="${y + h * .2}" r="5" fill="${G}"/></g>`;
  const blob = '<circle cx="250" cy="40" r="110" fill="#fff" opacity=".06"/><circle cx="60" cy="170" r="70" fill="#fff" opacity=".05"/>';
  const scenes = {
    ch1: () => pillars(70, 26, 100) + doc(196, 30, 86, 108) + check(280, 44, 16),
    ch2: () => doc(66, 24, 88, 112) + bars(170, 40, 112, 88) + pie(286, 40, 22),
    ch3: () => bars(64, 32, 120, 96) + pie(232, 80, 36) + check(286, 40, 15),
    ch4: () => clock(116, 82, 46) + coins(206, 140, 5) + coins(248, 140, 3) + line(232, 24, 84, 56),
    ch5: () => line(62, 30, 140, 90) + doc(220, 30, 80, 104) + check(296, 40, 15),
    ch13: () => scale(70, 30, 96) + line(196, 34, 120, 84) + coins(300, 150, 3),
    ch15: () => pillars(70, 30, 96) + doc(190, 28, 84, 108, G) + coins(296, 140, 4),
    ch16: () => scale(78, 30, 96) + bars(202, 36, 110, 92),
    ch19: () => coins(96, 140, 6) + coins(140, 140, 4) + pie(222, 82, 36) + doc(270, 40, 50, 70, G),
    ch26: () => clock(104, 82, 40) + ccard(166, 56, 80) + bars(258, 52, 64, 74),
    ch28: () => box(66, 60, 70) + box(142, 84, 54) + ccard(222, 50, 86)
  };
  const card = id => `<svg viewBox="0 0 360 178" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${blob}${(scenes[id] || scenes.ch2)()}</svg>`;
  const hero = () => `<svg viewBox="0 0 520 400" aria-hidden="true">
    <circle class="hb" cx="300" cy="215" r="170" fill="#e3efe8"/><circle class="hb2" cx="430" cy="90" r="40" fill="#eef5f0"/>
    <g transform="translate(96 40)"><rect x="6" y="8" width="170" height="130" rx="12" fill="${D}" opacity=".12"/><rect width="170" height="130" rx="12" fill="${W}" stroke="${D}" stroke-width="3"/><rect x="18" y="18" width="70" height="8" rx="4" fill="${S}"/>${[44, 70, 56, 92].map((h, i) => `<rect x="${30 + i * 32}" y="${112 - h}" width="20" height="${h}" rx="3" fill="${i % 2 ? T : D}"/>`).join('')}<rect x="18" y="112" width="134" height="3" fill="${D}"/></g>
    <g transform="translate(250 92)"><rect x="8" y="10" width="140" height="176" rx="12" fill="${D}" opacity=".12"/><rect width="140" height="176" rx="12" fill="${W}" stroke="${D}" stroke-width="3"/><rect x="16" y="16" width="80" height="8" rx="4" fill="${T}"/>${[0, 1, 2].map(i => `<rect x="16" y="${34 + i * 12}" width="${108 - i * 18}" height="6" rx="3" fill="${S}"/>`).join('')}<circle cx="52" cy="118" r="30" fill="${M}"/><path d="M52 118 L52 88 A30 30 0 0 1 80 128 Z" fill="${T}"/>${[0, 1, 2, 3].map(i => `<rect x="94" y="${100 + i * 11}" width="32" height="5" rx="2.5" fill="${S}"/>`).join('')}</g>
    <g transform="translate(372 30)"><rect width="112" height="84" rx="10" fill="${W}" stroke="${D}" stroke-width="3"/><rect width="112" height="18" rx="9" fill="${T}"/><rect y="9" width="112" height="9" fill="${T}"/><polyline points="12,70 34,52 54,60 76,36 100,26" fill="none" stroke="${D}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>
    <g transform="translate(70 200)">${clock(56, 70, 50)}</g>
    ${coins(398, 330, 5)}${coins(440, 330, 3)}${check(236, 70, 20)}
    <rect class="hl" x="40" y="378" width="460" height="3" rx="1.5" fill="${D}" opacity=".85"/></svg>`;
  return { card, hero };
})();
const stars = b => { const n = b == null ? 0 : Math.round(b / 2); return `<span class="stars">${'★'.repeat(n)}<span class="off">${'★'.repeat(5 - n)}</span><small>${b == null ? 'Chưa làm' : b.toFixed(1)}</small></span>`; };
const level = b => b == null ? 'Chưa học' : b >= 8 ? 'Giỏi' : b >= 6.5 ? 'Khá' : b >= 5 ? 'Đạt' : 'Cần ôn thêm';

/* ---------- Trang chủ ---------- */
function viewHome() {
  const h = history(), quizzes = h.filter(x => x.kind === 'quiz' || x.kind === 'exam');
  const avg = quizzes.length ? quizzes.reduce((a, b) => a + b.score10, 0) / quizzes.length : 0;
  const totalQ = CH.reduce((a, c) => a + (c.quiz || []).length, 0), done = CH.filter(c => bestScore(c.id) != null).length;
  const cards = CH.map(c => { const b = bestScore(c.id);
    return `<a class="chcard" href="#/ch/${c.id}"><div class="thumb">${ART.card(c.id)}<span class="tag">${esc(chLabel(c))}</span>
      <div class="ov"><span>${icon.book} ${(c.theory || []).length} mục lý thuyết</span><span>${icon.quiz} ${(c.quiz || []).length} câu hỏi</span></div></div>
      <div class="body"><h4>${esc(c.title)}</h4><p>${esc(c.desc || '')}</p>
      <div class="rate">${stars(b)}<b>${level(b)}</b></div><span class="btn ghost">Vào học</span></div></a>`; }).join('');
  const last = store.get('lastCh', null), lastC = last && chById(last);
  const iOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const standalone = window.navigator.standalone || matchMedia('(display-mode: standalone)').matches;
  const tip = IS_WEB && !IS_DESKTOP && iOS && !standalone && !store.get('hideTip', false) ? `<div class="installtip"><span style="font-size:20px">📲</span><div><b>Cài thành ứng dụng:</b> bấm nút <b>Chia sẻ</b> của Safari → <b>Thêm vào Màn hình chính</b>. Ứng dụng mở toàn màn hình và dùng được khi không có mạng.</div><button aria-label="Đóng" onclick="store.set('hideTip',true);this.parentNode.remove()">×</button></div>` : '';
  main.innerHTML = `<div class="homebg"><div class="wrap" style="padding-bottom:0">${tip}
  <section class="hero2"><div>
    <h1>Chinh phục<br><span>Tài chính doanh nghiệp</span></h1>
    <p>Ôn tập theo lộ trình ${CHAPTERS.length} chương: lý thuyết tóm tắt, slide bài giảng đọc ngay cả khi không có mạng, ${totalQ} câu trắc nghiệm chấm điểm tức thì và AI giải thích từng bước.</p>
    <div class="row"><a class="btn big" href="#/ch/${lastC ? lastC.id : CH[0].id}">${lastC ? 'Học tiếp ' + esc(chLabel(lastC)) : 'Bắt đầu học'}</a><a class="btn ghost big" href="#/exam">Luyện đề tổng hợp</a></div>
  </div><div class="art">${ART.hero()}</div></section></div></div>
  <div class="wrap" style="padding-top:26px;padding-bottom:0"><div class="stats">
    <div class="stat"><span class="si">${icon.layers}</span><div><b>${CH.length}</b><span>chương học</span></div></div>
    <div class="stat"><span class="si">${icon.check}</span><div><b>${totalQ}</b><span>câu trắc nghiệm</span></div></div>
    <div class="stat"><span class="si">${icon.doc}</span><div><b>${CH.reduce((a, c) => a + (c.docs || []).length, 0)}</b><span>slide PDF đọc ngoại tuyến</span></div></div>
    <div class="stat"><span class="si">${icon.star}</span><div><b>${quizzes.length ? avg.toFixed(1) : '–'}</b><span>điểm TB · đã làm ${done}/${CH.length} chương</span></div></div>
  </div></div>
  <div class="wrap" style="padding-top:8px">
  <div class="sechead"><div><h3>Lộ trình học tập</h3><p>Chọn một chương để xem lý thuyết, slide bài giảng và làm trắc nghiệm.</p></div><span class="spacer"></span>${settings().apiKey ? '' : '<a class="btn clay small" href="#/settings">Nhập API key để AI giải thích</a>'}</div>
  <div class="grid">${cards}</div>
  <div class="features">
    <div class="feature"><div class="fi">${icon.check}</div><h4>Trắc nghiệm chấm ngay</h4><p>Câu hỏi từ các quiz trên lớp và bài tập cuối chương (đề có bảng số liệu như đề gốc). Chấm thang 10, hiện đáp án và lời giải từng bước.</p></div>
    <div class="feature"><div class="fi">${icon.ai}</div><h4>AI giải thích từng câu</h4><p>Dùng API key Gemini, OpenAI, Claude, Groq hoặc Grok. Câu trả lời hiện dần khi AI đang viết; tự thử lại và đổi mô hình khi máy chủ quá tải.</p></div>
    <div class="feature"><div class="fi">${icon.doc}</div><h4>Slide & tài liệu của tôi</h4><p>Đọc slide bài giảng ngay trong ứng dụng, cả khi không có mạng. Tải lên bài giải viết tay, ghi chép của riêng bạn.</p></div>
  </div></div>`;
}

/* ---------- Trang chương (bố cục có cột "Lộ trình học tập") ---------- */
function viewChapter(id, tab, arg) {
  const c = chById(id); if (!c) return viewHome();
  tab = tab || 'theory'; store.set('lastCh', c.id);
  const k = CH.indexOf(c), prev = CH[k - 1], next = CH[k + 1], b = bestScore(c.id);
  const tabs = [['theory', 'Lý thuyết', (c.theory || []).length], ['docs', 'Slide & tài liệu', (c.docs || []).length], ['quiz', 'Trắc nghiệm', (c.quiz || []).length]];
  const path = CH.map(x => { const bs = bestScore(x.id); return `<a href="#/ch/${x.id}" class="${x === c ? 'cur' : ''}"><span class="pdot ${bs != null ? (bs >= 5 ? 'ok' : 'half') : ''}">${bs != null && bs >= 5 ? '✓' : ''}</span><span><b>${esc(chLabel(x))}</b>${esc(x.short || x.title)}</span></a>`; }).join('');
  const side = `<aside class="lpath"><h4>Lộ trình học tập</h4><div class="steps">${path}</div></aside>`;
  const head = `<div class="chhead"><div class="txt"><div class="crumb">${chLabel(c)}</div><h2 class="title">${esc(c.title)}</h2><p class="subtitle">${esc(c.desc || '')}</p>
      <div class="chmeta"><span>${(c.theory || []).length} mục lý thuyết</span><span>${(c.quiz || []).length} câu trắc nghiệm</span>${b != null ? `<span>Cao nhất ${b.toFixed(1)}/10</span>` : ''}</div>
      <div class="chnav">${prev ? `<a href="#/ch/${prev.id}">← ${esc(chLabel(prev))}</a>` : ''}${next ? `<a href="#/ch/${next.id}">${esc(chLabel(next))} →</a>` : ''}</div></div>
      <div class="art">${ART.card(c.id)}</div></div>
    <div class="tabs">${tabs.map(t => `<a href="#/ch/${c.id}/${t[0]}" class="${tab === t[0] ? 'active' : ''}">${t[1]}<span class="cnt">${t[2]}</span></a>`).join('')}</div>`;
  main.innerHTML = `<div class="wrap chlayout">${side}<div class="chmain">${head}<div id="chbody"></div></div></div>`;
  const body = $('#chbody');
  if (tab === 'docs') return viewDocs(body, c.id, c.docs || [], arg, '#/ch/' + c.id + '/docs');
  if (tab === 'quiz') return renderQuizSetup(body, c);
  body.innerHTML = theoryHTML(c);
  if (arg) { const el = document.getElementById('s-' + arg); if (el) setTimeout(() => el.scrollIntoView(), 30); }
}
function theoryHTML(c) {
  const secs = c.theory || [];
  return `<div class="toc">${secs.map((s, i) => `<a href="javascript:void(0)" onclick="document.getElementById('s-${i}').scrollIntoView({behavior:'smooth'})">${i + 1}. ${esc(s.h)}</a>`).join('')}</div>` +
    secs.map((s, i) => `<section class="card theory" id="s-${i}"><h3>${i + 1}. ${esc(s.h)}</h3>${s.html}</section>`).join('') +
    `<div class="row"><a class="btn" href="#/ch/${c.id}/quiz">Làm trắc nghiệm chương này →</a>${(c.docs || []).length ? `<a class="btn ghost" href="#/ch/${c.id}/docs">Xem slide bài giảng</a>` : ''}</div>`;
}

/* =================================================================
   TÀI LIỆU: slide PDF có sẵn + tài liệu riêng của người học
   ================================================================= */
const pdfDB = (() => { // IndexedDB (bản web) – lưu file tải lên
  let dbp;
  const open = () => dbp || (dbp = new Promise((res, rej) => { const r = indexedDB.open('tcdn_files', 1); r.onupgradeneeded = () => r.result.createObjectStore('f'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }));
  const tx = async (mode, fn) => { const db = await open(); return new Promise((res, rej) => { const t = db.transaction('f', mode); const q = fn(t.objectStore('f')); t.oncomplete = () => res(q && q.result); t.onerror = () => rej(t.error); }); };
  return { get: n => tx('readonly', s => s.get(n)), put: (n, blob) => tx('readwrite', s => s.put(blob, n)), del: n => tx('readwrite', s => s.delete(n)), keys: () => tx('readonly', s => s.getAllKeys()) };
})();
/* Tài liệu của tôi: bản Windows lưu thành file thật trong Documents\On tap TCDN\Tai lieu cua toi\<chương>;
   bản web lưu trong IndexedDB với khóa my/<chương>/<thời điểm>/<tên file> */
const MY = {
  async list(scope) {
    if (IS_DESKTOP) { const r = await fetch('/api/my?scope=' + encodeURIComponent(scope), { cache: 'no-store' }).catch(() => null); const j = r && r.ok ? await r.json() : []; return j.map(f => ({ id: f.path, name: f.name, url: '/my/' + f.path.split('/').map(encodeURIComponent).join('/'), size: f.size })); }
    const keys = await Promise.race([pdfDB.keys().catch(() => []), sleep(1500).then(() => [])]);
    return (keys || []).filter(k => typeof k === 'string' && k.startsWith('my/' + scope + '/')).sort().map(k => ({ id: k, name: k.split('/').slice(3).join('/') }));
  },
  async add(scope, files) {
    let n = 0;
    for (const f of files) {
      if (!/pdf|image\//i.test(f.type) && !/\.(pdf|png|jpe?g|heic|webp|gif)$/i.test(f.name)) continue;
      const name = f.name.replace(/[\\/:*?"<>|]/g, '-');
      if (IS_DESKTOP) { const r = await fetch('/api/my?scope=' + encodeURIComponent(scope) + '&name=' + encodeURIComponent(name), { method: 'PUT', body: f }); if (r.ok) n++; }
      else { await pdfDB.put('my/' + scope + '/' + (Date.now() + n) + '/' + name, f); n++; }
    }
    try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {}
    return n;
  },
  async blobURL(item) { if (item.url) return item.url; const b = await pdfDB.get(item.id); return b ? URL.createObjectURL(b) : null; },
  async del(item) { if (IS_DESKTOP) await fetch('/api/my?path=' + encodeURIComponent(item.id), { method: 'DELETE' }); else await pdfDB.del(item.id); },
  async rename(item, nn) {
    nn = nn.replace(/[\\/:*?"<>|]/g, '-');
    if (IS_DESKTOP) return fetch('/api/my?path=' + encodeURIComponent(item.id) + '&to=' + encodeURIComponent(nn), { method: 'PATCH' });
    const b = await pdfDB.get(item.id); await pdfDB.put(item.id.split('/').slice(0, 3).join('/') + '/' + nn, b); await pdfDB.del(item.id);
  }
};
const isPdfName = n => /\.pdf$/i.test(n);
let lastBlob = null;
/* Trình đọc PDF: Edge/Chrome trên máy tính dùng trình xem có sẵn; iPhone/iPad/Android dùng pdf.js để lật đủ các trang */
const IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const useNativePDF = () => !IOS && !/Android/i.test(navigator.userAgent) && navigator.pdfViewerEnabled !== false && store.get('pdfMode', 'auto') !== 'pdfjs';
let pdfjsLib = null;
async function renderPdfJs(box, url) {
  box.innerHTML = '<div class="pdfbar"><button class="btn ghost small" data-z="-">−</button><span class="zl">100%</span><button class="btn ghost small" data-z="+">+</button><span class="pg hint"></span></div><div class="pdfpages"><div class="empty"><span class="spin"></span> Đang mở tài liệu…</div></div>';
  try {
    if (!pdfjsLib) { pdfjsLib = await import('./vendor/pdf.min.mjs'); pdfjsLib.GlobalWorkerOptions.workerSrc = new URL('vendor/pdf.worker.min.mjs', location.href).href; }
    const pdf = await pdfjsLib.getDocument({ url, isEvalSupported: false }).promise;
    const pages = box.querySelector('.pdfpages'); pages.innerHTML = '';
    let zoom = 1; const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    box.querySelector('.pg').textContent = pdf.numPages + ' trang';
    const first = await pdf.getPage(1), vp1 = first.getViewport({ scale: 1 });
    const holders = [];
    for (let i = 1; i <= pdf.numPages; i++) { const d = document.createElement('div'); d.className = 'pdfpage'; d.dataset.n = i; d.style.aspectRatio = vp1.width + ' / ' + vp1.height; pages.appendChild(d); holders.push(d); }
    const draw = async d => {
      if (d.dataset.z == zoom) return; d.dataset.z = zoom;
      const page = await pdf.getPage(+d.dataset.n); const w = pages.clientWidth * zoom - 4;
      const vp = page.getViewport({ scale: w / page.getViewport({ scale: 1 }).width * dpr });
      const cv = document.createElement('canvas'); cv.width = vp.width; cv.height = vp.height; cv.style.width = (vp.width / dpr) + 'px';
      await page.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise;
      d.innerHTML = ''; d.style.aspectRatio = ''; d.appendChild(cv);
    };
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) draw(e.target).catch(() => {}); }), { root: null, rootMargin: '600px 0px' });
    holders.forEach(d => io.observe(d));
    box.querySelectorAll('[data-z]').forEach(b => b.onclick = () => { zoom = Math.max(.5, Math.min(3, zoom + (b.dataset.z === '+' ? .25 : -.25))); box.querySelector('.zl').textContent = Math.round(zoom * 100) + '%'; pages.classList.toggle('zoomed', zoom > 1); holders.forEach(d => { d.dataset.z = ''; const r = d.getBoundingClientRect(); if (r.bottom > -800 && r.top < innerHeight + 800) draw(d); }); });
  } catch (e) { box.innerHTML = `<div class="err">Không mở được PDF (${esc(e.message || e)}). Hãy bấm “Mở toàn màn hình”.</div>`; }
}
async function showFile(box, url, name, isImg) {
  if (isImg) { box.innerHTML = `<div class="viewer img"><img src="${url}" alt="${esc(name)}"></div>`; return; }
  if (useNativePDF()) box.innerHTML = `<div class="viewer"><iframe src="${url}#view=FitH" title="${esc(name)}"></iframe></div>`;
  else await renderPdfJs(box, url);
}
async function slideAvailable(url) {
  if (!IS_WEB) return true;
  try { if (window.caches && await caches.match(new URL(url, location.href).href)) return true; } catch (e) {}
  try { const r = await fetch(url, { method: 'HEAD', cache: 'no-store' }); return r.ok; } catch (e) { return false; }
}
// root: phần tử hiển thị; scope: mã chương hoặc 'chung'; arg: chỉ số slide hoặc u<chỉ số> (tài liệu của tôi)
async function viewDocs(root, scope, docs, arg, base) {
  const mine = await MY.list(scope);
  const isMine = /^u\d+$/.test(arg || '');
  const mk = isMine ? Math.min(+arg.slice(1), mine.length - 1) : -1;
  const k = isMine ? -1 : Math.min(+arg || 0, docs.length - 1);
  const list = docs.map((d, i) => `<a class="doc ${i === k ? 'active' : ''}" href="${base}/${i}"><span class="ic s">PDF</span><span><b>${esc(d.type)}</b><small>${esc(d.file)}</small></span></a>`).join('')
    + mine.map((m, i) => `<a class="doc ${i === mk ? 'active' : ''}" href="${base}/u${i}"><span class="ic m">${isPdfName(m.name) ? 'PDF' : 'ẢNH'}</span><span><b>Của tôi</b><small>${esc(m.name)}</small></span></a>`).join('')
    + `<label class="doc add"><span class="ic m">＋</span><span><b>Thêm tài liệu của tôi</b><small>PDF hoặc ảnh: bài giải viết tay, ghi chép…</small></span><input type="file" accept="application/pdf,.pdf,image/*" multiple id="myup"></label>`;
  const where = IS_DESKTOP ? `Lưu tại <b>${esc((window.DESKTOP_INFO && window.DESKTOP_INFO.myDir) || 'Documents')}</b>` : 'Chỉ lưu trên thiết bị này';
  root.innerHTML = `<div class="doclist">${list}</div><div id="docview"></div>`;
  $('#myup').onchange = async e => { const n = e.target.files.length ? await MY.add(scope, e.target.files) : 0; if (n) { const all = await MY.list(scope); location.hash = `${base}/u${all.length - 1}`; if (location.hash === `${base}/u${all.length - 1}`) route(); } else if (e.target.files.length) alert('Chỉ nhận file PDF hoặc ảnh.'); };
  const box = $('#docview');
  if (lastBlob) { URL.revokeObjectURL(lastBlob); lastBlob = null; }
  if (isMine && mine[mk]) {
    const m = mine[mk], url = await MY.blobURL(m); if (!url) return; if (url.startsWith('blob:')) lastBlob = url;
    box.innerHTML = `<div class="row docbar"><span class="hint">Tài liệu của tôi: <b>${esc(m.name)}</b> · ${where}</span><span class="spacer"></span><a class="btn ghost small" href="${url}" target="_blank" rel="noopener">⤢ Mở toàn màn hình</a><button class="btn ghost small" id="myren">Đổi tên</button><button class="btn ghost small" id="mydel">Xóa</button></div><div id="pv"></div>`;
    $('#mydel').onclick = async () => { if (!confirm('Xóa “' + m.name + '”? Không thể hoàn tác.')) return; await MY.del(m); location.hash = base + '/' + (mine.length > 1 ? 'u0' : '0'); route(); };
    $('#myren').onclick = async () => { const nn = prompt('Tên mới:', m.name); if (!nn || nn === m.name) return; await MY.rename(m, nn); route(); };
    return showFile($('#pv'), url, m.name, !isPdfName(m.name));
  }
  const d = docs[k];
  if (!d) { box.innerHTML = '<div class="empty">Chương này chưa có slide. Bạn có thể thêm tài liệu của riêng mình.</div>'; return; }
  const url = 'docs/' + encodeURIComponent(d.file);
  if (!(await slideAvailable(url))) { box.innerHTML = `<div class="empty">Chưa tải được slide này (có thể do đang mất mạng). Slide đã mở một lần sẽ được lưu để đọc khi không có mạng.</div>`; return; }
  box.innerHTML = `<div class="row docbar"><span class="hint">Đang xem: <b>${esc(d.file)}</b></span><span class="spacer"></span><a class="btn ghost small" href="${url}" target="_blank" rel="noopener">⤢ Mở toàn màn hình</a>${IS_WEB && !IS_DESKTOP ? '<button class="btn ghost small" id="offall">Lưu tất cả slide để đọc ngoại tuyến</button>' : ''}</div><div id="pv"></div>`;
  const off = $('#offall'); if (off) off.onclick = () => cacheAllSlides(off);
  showFile($('#pv'), url, d.file, false);
}
async function cacheAllSlides(btn) {
  const files = CH.flatMap(c => (c.docs || []).map(d => 'docs/' + encodeURIComponent(d.file)));
  let n = 0; btn.disabled = true;
  for (const f of files) { btn.textContent = `Đang lưu ${n + 1}/${files.length}…`; try { const r = await fetch(f); if (r.ok) await r.arrayBuffer(); n++; } catch (e) {} }
  btn.textContent = `✓ Đã lưu ${n}/${files.length} slide`;
}
function viewAllDocs(arg) {
  const all = CH.flatMap(c => (c.docs || []).map(d => Object.assign({}, d, { type: chLabel(c) + ' · ' + d.type })));
  main.innerHTML = `<div class="wrap"><div class="crumb">Tài liệu</div><h2 class="title">Thư viện tài liệu</h2><p class="subtitle">Slide bài giảng của các chương${IS_DESKTOP ? ' (có sẵn trong máy)' : ' – slide đã mở được lưu để đọc khi không có mạng'} và tài liệu chung của bạn. Tài liệu riêng từng chương nằm trong tab “Slide & tài liệu” của chương đó.</p><div id="docsroot"></div></div>`;
  viewDocs($('#docsroot'), 'chung', all, arg, '#/docs');
}

/* =================================================================
   TRẮC NGHIỆM
   ================================================================= */
const caseOf = it => { const c = chById(it.ch), q = c.quiz[it.i]; return q.cs && c.cases ? c.cases[q.cs] : ''; };
function renderQuizSetup(root, c) {
  const n = (c.quiz || []).length, nCase = (c.quiz || []).filter(q => q.cs).length;
  const srcs = [...new Set(c.quiz.map(q => (q.src || '').startsWith('Quiz') ? 'Quiz trên lớp' : (q.src || '').startsWith('Bài') ? 'Bài tập cuối chương' : 'Tự luyện'))];
  root.innerHTML = `<div class="card"><h3>Trắc nghiệm – ${esc(c.short || c.title)}</h3>
   <p>Ngân hàng gồm <b>${n}</b> câu: câu hỏi quiz trên lớp, bài tập cuối chương chuyển thành trắc nghiệm (${nCase} câu có bảng số liệu như đề gốc) và câu tự luyện cùng dạng.</p>
   <div class="row wrapgap"><label>Số câu:&nbsp;<select id="qn">${[10, 15, 20, 30].filter(x => x < n).map(x => `<option value="${x}">${x} câu</option>`).join('')}<option value="${n}" selected>Tất cả (${n})</option></select></label>
   <label>Nguồn:&nbsp;<select id="qsrc"><option value="">Tất cả</option>${srcs.map(s => `<option>${s}</option>`).join('')}</select></label>
   <label class="row" style="gap:6px"><input type="checkbox" id="qs" checked> Xáo trộn câu</label>
   <label class="row" style="gap:6px"><input type="checkbox" id="qi" ${store.get('instant', true) ? 'checked' : ''}> Hiện đáp án ngay sau mỗi câu</label><span class="spacer"></span>
   <button class="btn" id="qstart">Bắt đầu làm bài</button></div></div><div id="quiz"></div>`;
  $('#qstart').onclick = () => {
    const src = $('#qsrc').value;
    let idx = [...Array(n).keys()].filter(i => { const s = c.quiz[i].src || ''; return !src || (src === 'Quiz trên lớp' ? s.startsWith('Quiz') : src === 'Bài tập cuối chương' ? s.startsWith('Bài') : !s.startsWith('Quiz') && !s.startsWith('Bài')); });
    if ($('#qs').checked) idx = shuffle(idx); else idx.sort((a, b) => a - b);
    idx = idx.slice(0, +$('#qn').value);
    store.set('instant', $('#qi').checked);
    root.querySelector('.card').style.display = 'none';
    runQuiz($('#quiz'), idx.map(i => ({ ch: c.id, i })), { kind: 'quiz', ch: c.id, title: c.short || c.title, instant: $('#qi').checked, again: () => renderQuizSetup(root, c) });
  };
}
function runQuiz(root, items, meta) {
  const st = { ans: {}, shown: {}, submitted: false };
  let timerId = null;
  const qOf = it => chById(it.ch).quiz[it.i];
  const reveal = k => st.submitted || (meta.instant && st.shown[k]);
  function qHTML(it, k) {
    const q = qOf(it), a = st.ans[k], rv = reveal(k), ok = a === q.a, cs = caseOf(it);
    return `<div class="q ${rv ? 'done' : ''}" id="q${k}"><div class="qn">Câu ${k + 1}${meta.kind === 'exam' ? ' · ' + esc(chLabel(chById(it.ch))) : ''}${q.src ? `<span class="srcb">${esc(q.src)}</span>` : ''}${rv ? (ok ? '<span class="badge ok">Đúng</span>' : `<span class="badge no">${a == null ? 'Bỏ trống' : 'Sai'}</span>`) : ''}</div>
      ${cs ? `<details class="case" ${rv ? '' : 'open'}><summary>Dữ kiện đề bài</summary>${cs}</details>` : ''}
      <div class="qt">${q.q}</div>` +
      q.o.map((o, j) => { let cls = 'opt'; if (!rv && a === j) cls += ' sel'; if (rv) { if (j === q.a) cls += ' right'; else if (a === j) cls += ' wrong'; }
        return `<label class="${cls}"><input type="radio" name="q${k}" value="${j}" ${a === j ? 'checked' : ''} ${rv ? 'disabled' : ''}><span class="l">${LETTERS[j]}.</span><span>${o}</span></label>`; }).join('') +
      (rv ? `<div class="expl"><b>Đáp án: ${LETTERS[q.a]}.</b> ${q.e || ''}<div class="row" style="margin-top:8px"><button class="btn ghost small" data-ask="${k}">✦ Hỏi AI giải thích kỹ hơn</button></div><div data-aiout="${k}"></div></div>` : '') + '</div>';
  }
  function bind(scope) {
    scope.querySelectorAll('input[type=radio]').forEach(r => r.onchange = e => {
      const k = +e.target.name.slice(1); st.ans[k] = +e.target.value;
      if (meta.instant) { st.shown[k] = true; const el = $('#q' + k); el.outerHTML = qHTML(items[k], k); bind($('#q' + k)); }
      else { const qd = e.target.closest('.q'); qd.querySelectorAll('.opt').forEach(o => o.classList.remove('sel')); e.target.closest('.opt').classList.add('sel'); }
      updateBar();
    });
    scope.querySelectorAll('[data-ask]').forEach(b => b.onclick = () => askOne(+b.dataset.ask, b));
  }
  function updateBar() {
    const n = Object.keys(st.ans).length, right = items.filter((it, k) => st.ans[k] === qOf(it).a).length;
    const h = root.querySelector('.qbar .hint'); if (h) h.textContent = `Đã trả lời ${n}/${items.length}` + (meta.instant && n ? ` · đúng ${right}` : '');
  }
  async function askOne(k, btn) {
    const it = items[k], q = qOf(it), out = root.querySelector(`[data-aiout="${k}"]`); btn.disabled = true;
    const ui = aiBox(out, 'AI giải thích');
    const prompt = `${caseOf(it) ? 'DỮ KIỆN:\n' + htmlToText(caseOf(it)) + '\n\n' : ''}CÂU HỎI: ${htmlToText(q.q)}\n${q.o.map((o, j) => LETTERS[j] + '. ' + htmlToText(o)).join('\n')}\n\nĐáp án đúng: ${LETTERS[q.a]}. Sinh viên chọn: ${st.ans[k] == null ? '(bỏ trống)' : LETTERS[st.ans[k]]}.\nGợi ý lời giải: ${htmlToText(q.e || '')}\n\nHãy giải thích vì sao đáp án ${LETTERS[q.a]} đúng (trình bày phép tính từng bước), ${st.ans[k] != null && st.ans[k] !== q.a ? 'chỉ ra sinh viên sai ở đâu, ' : ''}nêu công thức/khái niệm cần nhớ và một mẹo tránh nhầm khi đi thi.`;
    try { const res = await askAI(TUTOR, prompt, { onText: ui.onText, onStatus: ui.onStatus, signal: ui.signal, maxTokens: 2000 }); ui.done(res); }
    catch (e) { ui.fail(e); }
    btn.disabled = false; btn.textContent = '✦ Hỏi lại AI';
  }
  function draw() {
    let h = `<div class="qbar row"><b>${esc(meta.title)}</b><span class="hint"></span>${meta.minutes ? '<span class="timer" id="timer"></span>' : ''}<span class="spacer"></span>
      ${st.submitted ? `<button class="btn ghost small" id="again">Làm bài mới</button>` : `<button class="btn" id="submit">Nộp bài & chấm điểm</button>`}</div><div id="result"></div>`;
    items.forEach((it, k) => { h += qHTML(it, k); });
    if (!st.submitted) h += `<div class="row"><span class="spacer"></span><button class="btn" id="submit2">Nộp bài & chấm điểm</button></div>`;
    root.innerHTML = h; bind(root); updateBar();
    const sub = () => { const miss = items.length - Object.keys(st.ans).length; if (miss && !confirm(`Còn ${miss} câu chưa trả lời. Vẫn nộp bài?`)) return; submit(); };
    ['#submit', '#submit2'].forEach(s => { const b = root.querySelector(s); if (b) b.onclick = sub; });
    const ag = root.querySelector('#again'); if (ag) ag.onclick = meta.again;
    if (st.submitted) showResult();
  }
  function submit() {
    if (timerId) clearInterval(timerId);
    st.submitted = true;
    st.correct = items.filter((it, k) => st.ans[k] === qOf(it).a).length;
    st.score10 = Math.round(st.correct / items.length * 100) / 10;
    addHistory({ kind: meta.kind, ch: meta.ch || null, title: meta.title, correct: st.correct, total: items.length, score10: st.score10 });
    renderNav(); draw(); root.scrollIntoView({ block: 'start' });
  }
  function showResult() {
    const p = st.correct / items.length * 100;
    const msg = p >= 85 ? 'Xuất sắc! Bạn nắm rất vững nội dung.' : p >= 70 ? 'Khá tốt. Xem lại các câu sai để hoàn thiện.' : p >= 50 ? 'Đạt. Nên ôn lại lý thuyết liên quan đến các câu sai.' : 'Chưa đạt. Hãy đọc lại lý thuyết và slide rồi làm lại.';
    const wrong = items.map((it, k) => ({ it, k })).filter(x => st.ans[x.k] !== qOf(x.it).a);
    root.querySelector('#result').innerHTML = `<div class="card"><div class="score"><div class="ring" style="${ringStyle(p)}"><div><span><b>${st.score10.toFixed(1)}</b><br><small>/ 10 điểm</small></span></div></div>
      <div><h3 style="margin:0">Kết quả: ${st.correct}/${items.length} câu đúng</h3><p>${msg}</p>
      <div class="row">${wrong.length ? `<button class="btn clay" id="aiq">✦ AI phân tích bài làm & gợi ý ôn tập</button>` : ''}<span class="hint">Đáp án đúng tô xanh, lựa chọn sai tô đỏ; mỗi câu có nút hỏi AI.</span></div></div></div><div id="aiqout"></div></div>`;
    const b = root.querySelector('#aiq');
    if (b) b.onclick = async () => {
      b.disabled = true; const ui = aiBox(root.querySelector('#aiqout'), 'AI phân tích bài làm');
      const lst = wrong.slice(0, 25).map(x => { const q = qOf(x.it); return `- [${chLabel(chById(x.it.ch))}] ${htmlToText(q.q).slice(0, 400)}\n  Sinh viên chọn: ${st.ans[x.k] == null ? '(bỏ trống)' : htmlToText(q.o[st.ans[x.k]])}\n  Đáp án đúng: ${htmlToText(q.o[q.a])}`; }).join('\n');
      try {
        const res = await askAI(TUTOR, `Sinh viên vừa làm bài trắc nghiệm "${meta.title}" được ${st.correct}/${items.length} câu (điểm ${st.score10}/10). Các câu làm sai:\n${lst}\n\nHãy: (1) giải thích ngắn gọn từng câu sai; (2) chỉ ra các mảng kiến thức còn yếu; (3) đề xuất kế hoạch ôn tập cụ thể trước kỳ thi cuối kỳ (thi trắc nghiệm).`, { onText: ui.onText, onStatus: ui.onStatus, signal: ui.signal, maxTokens: 4000 });
        ui.done(res); addHistory({ kind: 'ai', ch: meta.ch || null, title: 'AI phân tích: ' + meta.title, score10: st.score10, correct: st.correct, total: items.length });
      } catch (e) { ui.fail(e); }
      b.disabled = false; b.innerHTML = '✦ Phân tích lại bằng AI';
    };
  }
  draw();
  if (meta.minutes) {
    let left = meta.minutes * 60;
    const tick = () => { const el = $('#timer'); if (!el) { clearInterval(timerId); return; } el.textContent = '⏱ ' + String(Math.floor(left / 60)).padStart(2, '0') + ':' + String(left % 60).padStart(2, '0'); if (left-- <= 0) { clearInterval(timerId); alert('Hết giờ! Bài làm được nộp tự động.'); submit(); } };
    tick(); timerId = setInterval(tick, 1000);
  }
}

/* ---------- Luyện đề tổng hợp ---------- */
function viewExam() {
  main.innerHTML = `<div class="wrap"><div class="crumb">Luyện thi</div><h2 class="title">Luyện đề tổng hợp</h2><p class="subtitle">Đề ngẫu nhiên từ ngân hàng câu hỏi của các chương đã chọn, có đồng hồ đếm ngược như thi cuối kỳ.</p>
  <div class="card" id="esetup"><label class="f">Chọn chương</label><div class="chk">${CH.map(c => `<label><input type="checkbox" value="${c.id}" checked> ${esc(chLabel(c))}: ${esc(c.short || c.title)}</label>`).join('')}</div>
  <div class="row wrapgap" style="margin-top:14px"><label>Số câu&nbsp;<select id="en"><option>20</option><option selected>30</option><option>40</option><option>50</option></select></label>
  <label>Thời gian&nbsp;<select id="et"><option value="0">Không giới hạn</option><option value="20">20 phút</option><option value="30">30 phút</option><option value="45" selected>45 phút</option><option value="60">60 phút</option></select></label>
  <label class="row" style="gap:6px"><input type="checkbox" id="eq"> Chỉ câu hỏi quiz trên lớp</label>
  <span class="spacer"></span><button class="btn ghost small" id="eall">Bỏ chọn tất cả</button><button class="btn" id="estart">Bắt đầu thi</button></div></div><div id="quiz"></div></div>`;
  $('#eall').onclick = () => { const boxes = main.querySelectorAll('.chk input'); const any = [...boxes].some(b => b.checked); boxes.forEach(b => b.checked = !any); $('#eall').textContent = any ? 'Chọn tất cả' : 'Bỏ chọn tất cả'; };
  $('#estart').onclick = () => {
    const sel = [...main.querySelectorAll('.chk input:checked')].map(i => i.value);
    if (!sel.length) return alert('Hãy chọn ít nhất một chương.');
    const pool = []; sel.forEach(id => chById(id).quiz.forEach((q, i) => { if (!$('#eq').checked || (q.src || '').startsWith('Quiz')) pool.push({ ch: id, i }); }));
    if (!pool.length) return alert('Không có câu hỏi phù hợp.');
    const items = shuffle(pool).slice(0, +$('#en').value);
    $('#esetup').style.display = 'none';
    runQuiz($('#quiz'), items, { kind: 'exam', title: `Luyện đề tổng hợp (${items.length} câu)`, minutes: +$('#et').value, again: viewExam });
  };
}

/* ---------- Kết quả học tập ---------- */
function viewHistory() {
  const h = history(), kind = { quiz: 'Trắc nghiệm chương', exam: 'Luyện đề tổng hợp', ai: 'AI phân tích' };
  const rows = h.map(x => `<tr><td>${fmtDate(x.t)}</td><td>${kind[x.kind] || x.kind}</td><td>${esc(x.title || '')}</td><td>${x.total ? x.correct + '/' + x.total : ''}</td><td><b>${x.score10 != null ? (+x.score10).toFixed(1) : ''}</b></td></tr>`).join('');
  const per = CH.map(c => { const s = h.filter(x => x.ch === c.id && x.kind === 'quiz'); const a = s.length ? s.reduce((p, q) => p + q.score10, 0) / s.length : null; const b = bestScore(c.id); return `<tr><td>${esc(chLabel(c))}</td><td>${esc(c.short || c.title)}</td><td>${s.length}</td><td>${a != null ? a.toFixed(1) : '–'}</td><td>${b != null ? b.toFixed(1) : '–'}</td></tr>`; }).join('');
  main.innerHTML = `<div class="wrap"><div class="crumb">Luyện thi</div><h2 class="title">Kết quả học tập</h2><p class="subtitle">${IS_DESKTOP ? 'Kết quả được lưu trên máy và sao lưu vào thư mục Documents.' : 'Kết quả được lưu trên thiết bị này.'}</p>
  <div class="card"><h3>Theo chương</h3><div class="tblwrap"><table class="hist"><tr><th>Chương</th><th>Tên</th><th>Số lần làm</th><th>Điểm TB</th><th>Cao nhất</th></tr>${per}</table></div></div>
  <div class="card"><div class="row"><h3 style="margin:0">Chi tiết</h3><span class="spacer"></span>${h.length ? '<button class="btn ghost small" id="clr">Xóa lịch sử</button>' : ''}</div>
  ${h.length ? `<div class="tblwrap"><table class="hist"><tr><th>Thời gian</th><th>Loại</th><th>Nội dung</th><th>Đúng</th><th>Điểm</th></tr>${rows}</table></div>` : '<div class="empty">Chưa có bài làm nào.</div>'}</div></div>`;
  const c = $('#clr'); if (c) c.onclick = () => { if (confirm('Xóa toàn bộ lịch sử điểm? Không thể hoàn tác.')) { store.set('history', []); renderNav(); viewHistory(); } };
}

/* ---------- Cài đặt AI ---------- */
function viewSettings() {
  const s = settings(); let prov = s.provider;
  main.innerHTML = `<div class="wrap"><div class="crumb">Cấu hình</div><h2 class="title">Cài đặt AI</h2><p class="subtitle">AI giải thích đáp án và phân tích bài làm. Hỗ trợ Gemini (Google AI Studio), OpenAI, Claude, Groq và Grok – mỗi nhà cung cấp lưu key riêng.</p>
  <div class="card"><label class="f">Nhà cung cấp AI</label>
    <div class="provs">${Object.entries(PROVIDERS).map(([k, p]) => `<button class="prov ${prov === k ? 'on' : ''}" data-p="${k}"><b>${esc(p.short)}</b><small>${s.keys[k] ? '✓ đã có key' : 'chưa có key'}</small></button>`).join('')}</div>
    <div id="pbox"></div>
    <div class="row" style="margin-top:18px"><button class="btn" id="save">Lưu</button><button class="btn ghost" id="test">Kiểm tra kết nối</button></div><div id="msg" class="hint" style="margin-top:10px"></div></div>
  <div class="card"><h3>AI chấm bài như thế nào?</h3><ul>
    <li>Bài trắc nghiệm được chấm ngay theo đáp án có sẵn; AI chỉ dùng để giải thích.</li>
    <li><b>Hỏi AI</b> ở từng câu: AI giải thích vì sao đáp án đúng, chỉ ra chỗ bạn chọn sai và cách tính từng bước.</li>
    <li><b>AI phân tích bài làm</b> sau khi nộp: tổng hợp các câu sai, mảng kiến thức còn yếu và gợi ý ôn tập.</li></ul></div></div>`;
  const renderProv = () => {
    const p = PROVIDERS[prov], model = s.models[prov] || p.def, custom = !p.models.some(m => m[0] === model);
    $('#pbox').innerHTML = `<label class="f">API key ${esc(p.name)}</label>
      <div class="row"><input type="password" id="key" style="flex:1;min-width:240px" placeholder="${p.keyHint}" value="${esc(s.keys[prov] || '')}" autocomplete="off" spellcheck="false"><button class="btn ghost small" id="show">Hiện</button></div>
      <p class="hint">Lấy key tại <b>${p.keyUrl}</b>. Key chỉ gửi tới ${p.host}.</p>
      <label class="f">Mô hình</label>
      <div class="row"><select id="model" style="min-width:260px;flex:1">${p.models.map(m => `<option value="${m[0]}" ${model === m[0] ? 'selected' : ''}>${m[1]}</option>`).join('')}<option value="__c" ${custom ? 'selected' : ''}>Khác (tự nhập mã mô hình)…</option></select>
      <input type="text" id="mcustom" style="${custom ? '' : 'display:none'};min-width:200px" placeholder="vd: ${p.def}" value="${custom ? esc(model) : ''}"></div>
      <p class="hint">Mô hình dự phòng khi quá tải/hết hạn mức: ${p.chain.filter(x => x !== model).map(esc).join(' → ')}.</p>`;
    $('#show').onclick = () => { const k = $('#key'); k.type = k.type === 'password' ? 'text' : 'password'; $('#show').textContent = k.type === 'password' ? 'Hiện' : 'Ẩn'; };
    $('#model').onchange = () => { $('#mcustom').style.display = $('#model').value === '__c' ? '' : 'none'; };
  };
  const stash = () => { s.keys[prov] = $('#key').value.trim(); const m = $('#model').value === '__c' ? $('#mcustom').value.trim() : $('#model').value; s.models[prov] = m || PROVIDERS[prov].def; };
  const save = () => { stash(); store.set('settings', { provider: prov, keys: s.keys, models: s.models }); renderNav(); main.querySelectorAll('.prov').forEach(b => { b.querySelector('small').textContent = s.keys[b.dataset.p] ? '✓ đã có key' : 'chưa có key'; }); };
  renderProv();
  main.querySelectorAll('.prov').forEach(b => b.onclick = () => { stash(); prov = b.dataset.p; main.querySelectorAll('.prov').forEach(x => x.classList.toggle('on', x === b)); renderProv(); $('#msg').innerHTML = ''; });
  $('#save').onclick = () => { save(); $('#msg').innerHTML = '<span style="color:var(--ok)">✓ Đã lưu. Đang dùng ' + esc(PROVIDERS[prov].short) + '.</span>'; };
  $('#test').onclick = async () => {
    save(); const btn = $('#test'); btn.disabled = true;
    const sec = t0 => ((performance.now() - t0) / 1000).toFixed(1).replace('.', ',') + ' giây';
    const ok = h => '<span style="color:var(--ok)">✓ ' + h + '</span>', bad = h => '<span style="color:var(--bad)">✗ ' + h + '</span>';
    const cur = settings(); let line1 = '';
    $('#msg').innerHTML = '<span class="spin"></span> Bước 1/2: đang kiểm tra API key…';
    try {
      let t0 = performance.now(); const ids = await checkKey(prov, cur.apiKey);
      const has = !ids.length || ids.some(id => id === cur.model || id.endsWith('/' + cur.model));
      line1 = ok('API key hợp lệ (' + sec(t0) + ').') + (has ? '' : ' <span style="color:var(--clay)">ⓘ Không thấy mô hình "' + esc(cur.model) + '" trong danh sách của key – ứng dụng sẽ tự dùng mô hình dự phòng.</span>');
      $('#msg').innerHTML = line1 + '<div class="testai"></div>';
      const box = $('#msg .testai'); const ui = aiBox(box, 'AI trả lời thử'); t0 = performance.now();
      try { const res = await askAI('Trả lời đúng một câu ngắn bằng tiếng Việt.', 'Xin chào, hãy xác nhận kết nối thành công và cho biết NPV là gì trong một câu.', { onText: ui.onText, onStatus: ui.onStatus, signal: ui.signal, maxTokens: 200, timeout: 30000 }); ui.done(res); box.insertAdjacentHTML('beforeend', ok('AI trả lời xong sau ' + sec(t0) + '.')); }
      catch (e) { ui.fail(e); }
    } catch (e) { $('#msg').innerHTML = (line1 ? line1 + '<br>' : '') + bad(esc(e.message)); }
    btn.disabled = false;
  };
}

/* ---------- Giới thiệu ---------- */
function viewAbout() {
  const info = window.DESKTOP_INFO;
  main.innerHTML = `<div class="wrap"><div class="crumb">Giới thiệu</div><h2 class="title">Ôn tập Tài chính doanh nghiệp</h2><p class="subtitle">Ứng dụng ôn tập môn Tài chính doanh nghiệp theo slide bài giảng và giáo trình Corporate Finance (Ross – Westerfield – Jaffe).</p>
  <div class="card"><h3>Tác giả</h3><p>Thực hiện bởi <a href="https://github.com/nhuyng2701" target="_blank" rel="noopener"><b>@nhuyng2701</b></a>. Mã nguồn: <a href="https://github.com/nhuyng2701/on-tap-tai-chinh-doanh-nghiep" target="_blank" rel="noopener">github.com/nhuyng2701/on-tap-tai-chinh-doanh-nghiep</a>.</p>
  <p>Phiên bản ${esc(window.APP_VERSION || '')} · ${IS_DESKTOP ? 'Bản Windows' : 'Bản web (PWA)'}${info && info.dataDir ? ` · Dữ liệu lưu tại <b>${esc(info.dataDir)}</b>` : ''}</p></div>
  <div class="card"><h3>Nội dung</h3><ul><li>11 chương: 1, 2, 3, 4, 5, 13, 15, 16, 19, 26, 28 (chương 13 không có slide, lý thuyết tự biên soạn).</li><li>Câu hỏi trắc nghiệm gồm câu quiz trên lớp (đã bỏ câu trùng), bài tập cuối chương chuyển thành trắc nghiệm với bảng số liệu như đề gốc, và câu tự luyện cùng dạng.</li><li>Phần lý thuyết là bản tóm tắt; hãy đối chiếu với slide bài giảng khi ôn thi.</li></ul></div>
  <div class="card"><h3>Dùng trên iPhone / iPad</h3><p>Mở trang web bằng Safari → nút Chia sẻ → <b>Thêm vào Màn hình chính</b>. Sau lần mở đầu, lý thuyết và trắc nghiệm dùng được khi không có mạng; vào “Tài liệu” bấm “Lưu tất cả slide” để đọc slide ngoại tuyến.</p></div></div>`;
}

/* ---------- Tìm kiếm ---------- */
function viewSearch(term) {
  term = decodeURIComponent(term || '').trim(); document.querySelectorAll('.qinput').forEach(i => i.value = term);
  const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
  const nt = norm(term), res = [];
  if (nt.length >= 2) CH.forEach(c => {
    (c.theory || []).forEach((s, i) => { const txt = htmlToText(s.html), raw = s.h + ' ' + txt, p = norm(raw).indexOf(nt); if (p >= 0) res.push({ href: `#/ch/${c.id}/theory/${i}`, where: chLabel(c) + ' · Lý thuyết', h: s.h, snip: raw.slice(Math.max(0, p - 80), p + 160) }); });
    (c.quiz || []).forEach(q => { const t = htmlToText(q.q), p = norm(t).indexOf(nt); if (p >= 0) res.push({ href: `#/ch/${c.id}/quiz`, where: chLabel(c) + ' · Trắc nghiệm', h: q.src || 'Câu hỏi', snip: t.slice(0, 220) }); });
  });
  const hl = s => { const e = esc(s), p = norm(e).indexOf(nt); return p < 0 ? e : e.slice(0, p) + '<mark>' + e.slice(p, p + term.length) + '</mark>' + e.slice(p + term.length); };
  main.innerHTML = `<div class="wrap"><div class="crumb">Tìm kiếm</div><h2 class="title">Kết quả cho “${esc(term)}”</h2><p class="subtitle">${res.length} kết quả trong lý thuyết và câu hỏi (tìm không cần dấu).</p>
  ${res.slice(0, 80).map(r => `<a class="sr" href="${r.href}"><small>${esc(r.where)}</small> — <b>${esc(r.h)}</b><div>…${hl(r.snip)}…</div></a>`).join('') || '<div class="empty">Không tìm thấy.</div>'}</div>`;
}

/* ---------- Bộ định tuyến ---------- */
function route() {
  const p = (location.hash || '#/').slice(2).split('/');
  document.body.classList.remove('menu-open');
  renderNav(); window.scrollTo({ top: 0, behavior: 'instant' });
  if (p[0] === 'ch') viewChapter(p[1], p[2], p[3]);
  else if (p[0] === 'docs') viewAllDocs(p[1]);
  else if (p[0] === 'exam') viewExam();
  else if (p[0] === 'history') viewHistory();
  else if (p[0] === 'settings') viewSettings();
  else if (p[0] === 'about') viewAbout();
  else if (p[0] === 'search') viewSearch(p.slice(1).join('/'));
  else viewHome();
}
document.querySelectorAll('.qinput').forEach(i => i.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.value.trim()) { location.hash = '#/search/' + encodeURIComponent(e.target.value.trim()); e.target.blur(); } }));
window.addEventListener('hashchange', route);
function applyTheme(t) {
  document.documentElement.setAttribute('data-theme', t);
  const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = t === 'dark' ? '#12201b' : '#ffffff';
  const b = $('#themeBtn'); if (b) b.title = t === 'dark' ? 'Chuyển sang chế độ sáng' : 'Chuyển sang chế độ tối';
}
applyTheme(document.documentElement.getAttribute('data-theme') || 'light');
$('#themeBtn').onclick = () => { const t = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'; store.set('theme', t); const h = document.documentElement; h.classList.add('theme-anim'); applyTheme(t); clearTimeout(window._ta); window._ta = setTimeout(() => h.classList.remove('theme-anim'), 450); };
if (window.matchMedia) matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', e => { if (!store.get('theme', null)) applyTheme(e.matches ? 'dark' : 'light'); });
$('#menuBtn').onclick = () => document.body.classList.toggle('menu-open');
$('#backdrop').onclick = () => document.body.classList.remove('menu-open');
$('#nav').addEventListener('click', e => { if (e.target.closest('a')) document.body.classList.remove('menu-open'); });

detectDesktop().then(restored => {
  if (restored) { const t = store.get('theme', null); if (t) applyTheme(t); }
  // Bản web: lưu sẵn để dùng ngoại tuyến. Bản Windows đọc file trực tiếp nên không cần service worker.
  if ('serviceWorker' in navigator) { if (IS_WEB && !IS_DESKTOP) navigator.serviceWorker.register('sw.js').catch(() => {}); else navigator.serviceWorker.getRegistrations().then(rs => rs.forEach(r => r.unregister())).catch(() => {}); }
  route();
});
