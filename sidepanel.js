"use strict";
// ================= i18n =================
const I18N = {
  "pt-BR": {
    history: "Histórico", newChat: "Nova conversa", settings: "Configurações", search: "Buscar conversas…",
    placeholder: "Pergunte algo sobre as páginas… (Enter envia)", send: "Enviar", stop: "Parar",
    addTabs: "+ Abas", clearCtx: "Limpar contexto", curTab: "Aba atual", curNone: "Aba atual (indisponível)",
    tabServers: "Servidores", tabChat: "Conversa", tabGeneral: "Geral", tabData: "Dados",
    add: "Adicionar", remove: "Remover", preset: "Modelo de servidor (preenche a URL)", pName: "Nome do servidor",
    pUrl: "URL base da API (compatível com OpenAI)", pKey: "Chave de API (opcional)", pModel: "Modelo padrão",
    fetchModels: "Buscar modelos", test: "Testar conexão",
    urlNote: "FreeLLMAPI: http://localhost:3001/v1 · Ollama: http://127.0.0.1:11434/v1 · OpenRouter: https://openrouter.ai/api/v1",
    sysPrompt: "Instrução do sistema", temp: "Temperatura", maxTok: "Máx. de tokens da resposta (0 = auto)",
    ctxChars: "Limite de caracteres de contexto das páginas (total)", stream: "Resposta em tempo real (streaming)",
    clearOnNew: "Limpar abas fixadas ao iniciar nova conversa",
    lang: "Idioma", theme: "Tema", themeAuto: "Automático", themeLight: "Claro", themeDark: "Escuro",
    export: "Exportar tudo", import: "Importar", clearAll: "Apagar histórico",
    dataNote: "Servidores, chaves e conversas ficam só neste navegador (chrome.storage). A exportação inclui as chaves. O conteúdo das abas selecionadas é enviado ao servidor que você configurou — nada passa por terceiros.",
    emptyT: "Converse com suas abas", emptyD: "Marque \"Aba atual\" ou fixe até 6 abas com + Abas e pergunte. Configure o servidor em ⚙.",
    untitled: "Nova conversa", you: "Você", ai: "IA", copy: "Copiar", copied: "Copiado!", regen: "Regenerar",
    renamePrompt: "Novo nome:", confirmClear: "Apagar TODO o histórico?", noServer: "Configure um servidor em ⚙ → Servidores.",
    noModel: "Defina um modelo (ou use Buscar modelos).", testing: "Testando…", okConn: "Conexão OK", models: "modelo(s)", fail: "Falha",
    imported: "Importado.", invalidFile: "Arquivo inválido.", newServer: "Novo servidor", stopped: "(interrompido)", errPrefix: "Erro",
    ctxUsed: "📎 Contexto", pages: "página(s)", chars: "caracteres", unreadable: "não foi possível ler", pinMax: "Máximo de 6 abas fixadas.",
    noTabs: "Nenhuma aba disponível.", custom: "Personalizado", restricted: "página restrita", ytTranscript: "Transcrição do vídeo",
    ytNoTranscript: "(sem transcrição disponível)", selection: "Texto selecionado",
    needServerPerm: "Permissão negada para acessar o servidor configurado.", needTabPerm: "Permissão negada para ler esta página.", noPermHint: "sem permissão — fixe a aba em + Abas e permita",
  },
  "en": {
    history: "History", newChat: "New chat", settings: "Settings", search: "Search chats…",
    placeholder: "Ask about the pages… (Enter sends)", send: "Send", stop: "Stop",
    addTabs: "+ Tabs", clearCtx: "Clear context", curTab: "Current tab", curNone: "Current tab (unavailable)",
    tabServers: "Servers", tabChat: "Chat", tabGeneral: "General", tabData: "Data",
    add: "Add", remove: "Remove", preset: "Server template (fills the URL)", pName: "Server name",
    pUrl: "API base URL (OpenAI-compatible)", pKey: "API key (optional)", pModel: "Default model",
    fetchModels: "Fetch models", test: "Test connection",
    urlNote: "FreeLLMAPI: http://localhost:3001/v1 · Ollama: http://127.0.0.1:11434/v1 · OpenRouter: https://openrouter.ai/api/v1",
    sysPrompt: "System prompt", temp: "Temperature", maxTok: "Max response tokens (0 = auto)",
    ctxChars: "Page context character limit (total)", stream: "Real-time responses (streaming)",
    clearOnNew: "Clear pinned tabs when starting a new chat",
    lang: "Language", theme: "Theme", themeAuto: "Auto", themeLight: "Light", themeDark: "Dark",
    export: "Export all", import: "Import", clearAll: "Delete history",
    dataNote: "Servers, keys and chats stay only in this browser (chrome.storage). The export includes keys. The content of the selected tabs is sent to the server you configured — nothing goes through third parties.",
    emptyT: "Chat with your tabs", emptyD: "Tick \"Current tab\" or pin up to 6 tabs with + Tabs and ask. Set the server in ⚙.",
    untitled: "New chat", you: "You", ai: "AI", copy: "Copy", copied: "Copied!", regen: "Regenerate",
    renamePrompt: "New name:", confirmClear: "Delete ALL history?", noServer: "Set up a server in ⚙ → Servers.",
    noModel: "Set a model (or use Fetch models).", testing: "Testing…", okConn: "Connection OK", models: "model(s)", fail: "Failed",
    imported: "Imported.", invalidFile: "Invalid file.", newServer: "New server", stopped: "(stopped)", errPrefix: "Error",
    ctxUsed: "📎 Context", pages: "page(s)", chars: "characters", unreadable: "could not be read", pinMax: "Maximum of 6 pinned tabs.",
    noTabs: "No tabs available.", custom: "Custom", restricted: "restricted page", ytTranscript: "Video transcript",
    ytNoTranscript: "(no transcript available)", selection: "Selected text",
    needServerPerm: "Permission denied to access the configured server.", needTabPerm: "Permission denied to read this page.", noPermHint: "no permission — pin the tab in + Tabs and allow it",
  },
};
const PRESETS = [
  { id: "", name: "—", url: "" },
  { id: "freellm", name: "FreeLLMAPI", url: "http://localhost:3001/v1", model: "auto" },
  { id: "ollama", name: "Ollama", url: "http://127.0.0.1:11434/v1" },
  { id: "openrouter", name: "OpenRouter", url: "https://openrouter.ai/api/v1" },
  { id: "gemini", name: "Google Gemini", url: "https://generativelanguage.googleapis.com/v1beta/openai" },
  { id: "openai", name: "OpenAI", url: "https://api.openai.com/v1" },
  { id: "lmstudio", name: "LM Studio", url: "http://localhost:1234/v1" },
];
const MAX_PINS = 6;

// ================= estado =================
const $ = (id) => document.getElementById(id);
const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
let S = null, pins = [], shareCur = true, abortCtl = null, busy = false, curTab = null;

function defaults() {
  const p = { id: uid(), name: "FreeLLMAPI", baseUrl: "http://localhost:3001/v1", apiKey: "", model: "auto" };
  return {
    lang: (navigator.language || "").toLowerCase().startsWith("pt") ? "pt-BR" : "en", theme: "auto",
    profiles: [p], profile: p.id, sys: "", temp: 0.7, maxTok: 0, ctxChars: 40000, stream: true, clearOnNew: false,
    convs: [], cur: null,
  };
}
async function loadState() {
  const r = await chrome.storage.local.get("cfg");
  S = Object.assign(defaults(), r.cfg || {});
  const ss = await chrome.storage.session.get("ctx").catch(() => ({}));
  if (ss.ctx) { pins = ss.ctx.pins || []; shareCur = ss.ctx.shareCur !== false; }
}
let saveT = 0;
function save(now) {
  clearTimeout(saveT);
  const go = () => {
    if (S.convs.length > 100) { S.convs.sort((a, b) => b.upd - a.upd); S.convs.length = 100; }   // limite de armazenamento
    chrome.storage.local.set({ cfg: S }).catch((e) => toast(e.message));
  };
  now ? go() : (saveT = setTimeout(go, 400));
}
function saveCtx() { chrome.storage.session.set({ ctx: { pins, shareCur } }).catch(() => {}); }
const t = (k) => (I18N[S.lang] || I18N["pt-BR"])[k] || k;
const prof = () => S.profiles.find((p) => p.id === S.profile) || S.profiles[0];
const conv = () => S.convs.find((c) => c.id === S.cur);
function toast(m) { const e = $("toast"); e.textContent = m; e.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove("on"), 1800); }

// ================= markdown mínimo =================
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
function inline(s) {
  const codes = [];
  s = s.replace(/`([^`\n]+)`/g, (_, c) => { codes.push(c); return "\u0000" + (codes.length - 1) + "\u0000"; });
  s = esc(s);
  s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
  s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/(^|[^*])\*([^*\s][^*]*)\*/g, "$1<em>$2</em>").replace(/~~([^~]+)~~/g, "<del>$1</del>");
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => '<code class="i">' + esc(codes[+i]) + "</code>");
}
function md(src) {
  const blocks = [];
  src = src.replace(/```([^\n`]*)\n([\s\S]*?)(```|$)/g, (_, lang, code) => { blocks.push({ lang: lang.trim(), code: code.replace(/\n$/, "") }); return "\n\u0001" + (blocks.length - 1) + "\u0001\n"; });
  const out = [], L = src.split("\n"); let i = 0;
  while (i < L.length) {
    const ln = L[i]; let m;
    if (!ln.trim()) { i++; continue; }
    if ((m = ln.match(/^\u0001(\d+)\u0001$/))) {
      const b = blocks[+m[1]];
      out.push('<pre><div class="ph"><span>' + esc(b.lang || "code") + '</span><a href="#" data-copy style="color:inherit">' + t("copy") + "</a></div><code>" + esc(b.code) + "</code></pre>");
      i++; continue;
    }
    if ((m = ln.match(/^(#{1,4})\s+(.*)$/))) { out.push("<h" + m[1].length + ">" + inline(m[2]) + "</h" + m[1].length + ">"); i++; continue; }
    if (/^\s*([-*_])\s*\1\s*\1[\s\-*_]*$/.test(ln)) { out.push("<hr>"); i++; continue; }
    if (/^>\s?/.test(ln)) { const q = []; while (i < L.length && /^>\s?/.test(L[i])) q.push(L[i++].replace(/^>\s?/, "")); out.push("<blockquote>" + inline(q.join("<br>")) + "</blockquote>"); continue; }
    if (/^\s*([-*+]|\d+[.)])\s+/.test(ln)) {
      const ord = /^\s*\d+[.)]/.test(ln), items = [];
      while (i < L.length && /^\s*([-*+]|\d+[.)])\s+/.test(L[i])) items.push("<li>" + inline(L[i++].replace(/^\s*([-*+]|\d+[.)])\s+/, "")) + "</li>");
      out.push((ord ? "<ol>" : "<ul>") + items.join("") + (ord ? "</ol>" : "</ul>")); continue;
    }
    if (ln.includes("|") && i + 1 < L.length && /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(L[i + 1])) {
      const cells = (r) => r.trim().replace(/^\||\|$/g, "").split("|").map((c) => inline(c.trim()));
      let h = "<table><thead><tr>" + cells(ln).map((c) => "<th>" + c + "</th>").join("") + "</tr></thead><tbody>"; i += 2;
      while (i < L.length && L[i].includes("|") && L[i].trim()) h += "<tr>" + cells(L[i++]).map((c) => "<td>" + c + "</td>").join("") + "</tr>";
      out.push(h + "</tbody></table>"); continue;
    }
    const p = [];
    while (i < L.length && L[i].trim() && !/^(#{1,4}\s|>|\s*([-*+]|\d+[.)])\s+|\u0001)/.test(L[i])) p.push(L[i++]);
    if (!p.length) p.push(L[i++]);
    out.push("<p>" + inline(p.join("\n")).replace(/\n/g, "<br>") + "</p>");
  }
  return out.join("");
}
document.addEventListener("click", (e) => {
  const a = e.target.closest("a[data-copy]"); if (!a) return;
  e.preventDefault(); navigator.clipboard.writeText(a.closest("pre").querySelector("code").textContent).then(() => toast(t("copied")));
});

// ================= permissões opcionais (mínimo necessário) =================
// A extensão NÃO pede acesso a todos os sites na instalação: pede só o site do servidor
// configurado e o das abas que o usuário escolhe ler.
function originPat(u) { try { const x = new URL(u); return /^https?:$/.test(x.protocol) ? x.protocol + "//" + x.hostname + "/*" : null; } catch (e) { return null; } }
async function requestOrigins(urls) {
  const pats = [...new Set(urls.map(originPat).filter(Boolean))];
  if (!pats.length) return true;
  try {
    if (await chrome.permissions.contains({ origins: pats })) return true;
    return await chrome.permissions.request({ origins: pats });
  } catch (e) { return false; }
}

// ================= contexto das abas =================
const restricted = (u) => !u || /^(chrome|edge|about|chrome-extension|devtools|view-source|chrome-search|moz-extension):/i.test(u) || /^https:\/\/(chromewebstore\.google\.com|chrome\.google\.com\/webstore)/i.test(u);

// roda DENTRO da página (mundo isolado): texto principal + seleção
function pageExtract() {
  const sel = String(getSelection() || "").trim();
  const pick = document.querySelector("article") || document.querySelector("main") || document.querySelector("[role=main]");
  let text = (pick && pick.innerText) || "";
  if (text.length < 400) text = document.body ? document.body.innerText : "";
  return { title: document.title, url: location.href, text, selection: sel };
}
// roda no MUNDO PRINCIPAL da página do YouTube: baixa a transcrição
async function ytExtract() {
  const meta = (n) => (document.querySelector('meta[name="' + n + '"]') || {}).content || "";
  const out = { title: meta("title") || document.title, desc: meta("description"), transcript: "" };
  try {
    const html = await (await fetch(location.href, { credentials: "include" })).text();
    const m = html.match(/"captionTracks":(\[.*?\])/);
    if (m) {
      const tracks = JSON.parse(m[1]), lg = (navigator.language || "en").slice(0, 2);
      const tr = tracks.find((x) => (x.languageCode || "").startsWith(lg)) || tracks.find((x) => x.kind !== "asr") || tracks[0];
      if (tr && tr.baseUrl) {
        const j = await (await fetch(tr.baseUrl + "&fmt=json3", { credentials: "include" })).json();
        out.transcript = (j.events || []).map((e) => (e.segs || []).map((s) => s.utf8).join("")).join(" ").replace(/\s+/g, " ").trim();
      }
    }
  } catch (e) {}
  return out;
}
async function extractTab(tab) {
  if (restricted(tab.url)) return { tab, error: t("restricted") };
  try {
    const u = new URL(tab.url);
    if (/(^|\.)youtube\.com$/.test(u.hostname) && u.pathname === "/watch") {
      const [r] = await chrome.scripting.executeScript({ target: { tabId: tab.id }, world: "MAIN", func: ytExtract });
      const y = r.result;
      return { tab, title: y.title || tab.title, url: tab.url, text: (y.desc ? y.desc + "\n\n" : "") + t("ytTranscript") + ":\n" + (y.transcript || t("ytNoTranscript")) };
    }
    const g = tab.url.match(/^https:\/\/docs\.google\.com\/document\/d\/([^/]+)/);
    if (g) {
      const r = await fetch("https://docs.google.com/document/d/" + g[1] + "/export?format=txt", { credentials: "include" });
      if (r.ok) return { tab, title: tab.title, url: tab.url, text: await r.text() };
    }
    const [r] = await chrome.scripting.executeScript({ target: { tabId: tab.id }, func: pageExtract });
    const d = r.result;
    let text = d.text || "";
    if (d.selection) text = t("selection") + ":\n" + d.selection + "\n\n---\n" + text;
    return { tab, title: d.title || tab.title, url: d.url || tab.url, text };
  } catch (e) { return { tab, error: /permission|Cannot access/i.test(e.message || "") ? t("noPermHint") : (e.message || t("unreadable")) }; }
}
async function activeTab() {
  const [a] = await chrome.tabs.query({ active: true, lastFocusedWindow: true });
  return a && !/^chrome-extension:/.test(a.url || "") ? a : null;
}
async function gatherContext() {
  const tabs = [], seen = new Set();
  if (shareCur) { const a = await activeTab(); if (a) { tabs.push(a); seen.add(a.id); } }
  for (const p of pins) {
    if (seen.has(p.id)) continue;
    try { const tb = await chrome.tabs.get(p.id); tabs.push(tb); seen.add(tb.id); } catch (e) { /* aba fechada */ }
  }
  if (!tabs.length) return { items: [], text: "" };
  const items = await Promise.all(tabs.map(extractTab));
  const per = Math.max(500, Math.floor(S.ctxChars / items.filter((i) => !i.error).length || S.ctxChars));
  let total = 0, text = "";
  items.forEach((it, n) => {
    if (it.error) return;
    let body = (it.text || "").replace(/\n{3,}/g, "\n\n").trim();
    if (body.length > per) body = body.slice(0, per) + "\n[…]";
    it.chars = body.length; total += body.length;
    text += '<page index="' + (n + 1) + '" title="' + (it.title || "").replace(/"/g, "'") + '" url="' + it.url + '">\n' + body + "\n</page>\n\n";
  });
  return { items, text: text.trim(), total };
}

// ================= UI: cabeçalho / contexto =================
function applyI18n() {
  document.documentElement.lang = S.lang;
  document.querySelectorAll("[data-i18n]").forEach((e) => (e.textContent = t(e.dataset.i18n)));
  document.querySelectorAll("[data-i18n-ph]").forEach((e) => (e.placeholder = t(e.dataset.i18nPh)));
  document.querySelectorAll("[data-i18n-title]").forEach((e) => (e.title = t(e.dataset.i18nTitle)));
  $("send").textContent = busy ? t("stop") : t("send");
}
function applyTheme() {
  const dark = S.theme === "dark" || (S.theme === "auto" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
}
function renderHeader() {
  const ps = $("profileSel"); ps.innerHTML = "";
  S.profiles.forEach((p) => ps.add(new Option(p.name || "?", p.id, false, p.id === S.profile)));
  const p = prof(), ms = $("modelSel"); ms.innerHTML = "";
  const c = conv(), list = new Set([...((p && p.models) || []), p && p.model, c && c.model].filter(Boolean));
  list.forEach((m) => ms.add(new Option(m, m)));
  ms.value = (c && c.model) || (p && p.model) || "";
}
async function refreshCur() {
  curTab = await activeTab();
  $("shareCur").checked = shareCur && !!curTab;
  $("shareCur").disabled = !curTab;
  const ok = curTab && !restricted(curTab.url);
  $("curChip").classList.toggle("on", shareCur && !!ok);
  $("curTxt").textContent = curTab ? "📄 " + t("curTab") + ": " + (curTab.title || curTab.url) : "📄 " + t("curNone");
  $("curTxt").title = curTab ? curTab.url : "";
}
function renderPins() {
  const box = $("pins"); box.innerHTML = "";
  pins.forEach((p) => {
    const c = document.createElement("span"); c.className = "chip on";
    const tt = document.createElement("span"); tt.className = "t"; tt.textContent = p.title || p.url; tt.title = p.url;
    const x = document.createElement("button"); x.textContent = "✕";
    x.onclick = () => { pins = pins.filter((q) => q.id !== p.id); saveCtx(); renderPins(); };
    c.append(tt, x); box.appendChild(c);
  });
  $("clearCtx").hidden = !pins.length;
}
async function openTabsPop() {
  const pop = $("tabsPop"); if (!pop.hidden) { pop.hidden = true; return; }
  const tabs = (await chrome.tabs.query({})).filter((x) => !/^chrome-extension:/.test(x.url || ""));
  pop.innerHTML = "";
  if (!tabs.length) pop.textContent = t("noTabs");
  tabs.forEach((tb) => {
    const lab = document.createElement("label"), cb = document.createElement("input"); cb.type = "checkbox";
    cb.checked = pins.some((p) => p.id === tb.id);
    const dis = restricted(tb.url); if (dis) { cb.disabled = true; lab.classList.add("dis"); lab.title = t("restricted"); }
    cb.onchange = async () => {
      if (cb.checked) {
        if (pins.length >= MAX_PINS) { cb.checked = false; return toast(t("pinMax")); }
        if (!(await requestOrigins([tb.url]))) { cb.checked = false; return toast(t("needTabPerm")); }
        pins.push({ id: tb.id, title: tb.title, url: tb.url });
      }
      else pins = pins.filter((p) => p.id !== tb.id);
      saveCtx(); renderPins();
    };
    const im = document.createElement("img"); if (tb.favIconUrl) im.src = tb.favIconUrl;
    const tt = document.createElement("span"); tt.className = "tt"; tt.textContent = tb.title || tb.url;
    lab.append(cb, im, tt); pop.appendChild(lab);
  });
  pop.hidden = false;
}

// ================= UI: mensagens / histórico =================
function msgEl(m, last) {
  const d = document.createElement("div"); d.className = "msg " + m.role;
  d.innerHTML = '<div class="who"></div><div class="body"></div><div class="ctxnote" hidden></div><div class="tools"></div>';
  d.querySelector(".who").textContent = m.role === "user" ? t("you") : t("ai");
  const body = d.querySelector(".body");
  if (m.role === "user") body.innerHTML = "<p>" + esc(m.content).replace(/\n/g, "<br>") + "</p>"; else body.innerHTML = md(m.content || "");
  if (m.err) body.classList.add("err");
  if (m.ctx) { const n = d.querySelector(".ctxnote"); n.hidden = false; n.textContent = m.ctx; }
  const tools = d.querySelector(".tools");
  const mk = (txt, fn) => { const b = document.createElement("button"); b.textContent = txt; b.onclick = fn; tools.appendChild(b); };
  mk(t("copy"), () => navigator.clipboard.writeText(m.content).then(() => toast(t("copied"))));
  if (m.role === "assistant" && last) mk(t("regen"), regenerate);
  return d;
}
function renderMsgs() {
  const box = $("msgs"), c = conv(); box.innerHTML = "";
  if (!c || !c.msgs.length) { box.innerHTML = '<div class="empty"><h2>' + esc(t("emptyT")) + "</h2><p>" + esc(t("emptyD")) + "</p></div>"; return; }
  c.msgs.forEach((m, i) => box.appendChild(msgEl(m, i === c.msgs.length - 1)));
  box.scrollTop = box.scrollHeight;
}
function renderHist() {
  const q = $("search").value.trim().toLowerCase(), box = $("histList"); box.innerHTML = "";
  S.convs.slice().sort((a, b) => b.upd - a.upd).filter((c) => !q || c.title.toLowerCase().includes(q)).forEach((c) => {
    const d = document.createElement("div"); d.className = "conv" + (c.id === S.cur ? " on" : "");
    const s = document.createElement("span"); s.textContent = c.title;
    const r = document.createElement("button"); r.textContent = "✎"; r.onclick = (e) => { e.stopPropagation(); const n = prompt(t("renamePrompt"), c.title); if (n) { c.title = n; save(); renderHist(); } };
    const x = document.createElement("button"); x.textContent = "🗑"; x.onclick = (e) => { e.stopPropagation(); S.convs = S.convs.filter((v) => v.id !== c.id); if (S.cur === c.id) S.cur = null; save(true); renderAll(); renderHist(); };
    d.append(s, r, x);
    d.onclick = () => { if (busy) stop(); S.cur = c.id; save(); $("hist").hidden = true; renderAll(); };
    box.appendChild(d);
  });
}
function renderAll() { renderHeader(); renderMsgs(); renderPins(); refreshCur(); applyI18n(); }

// ================= API =================
function endpoint(path, p) {
  const h = {}; if (p.apiKey) h.Authorization = "Bearer " + p.apiKey;
  return { url: (p.baseUrl || "").replace(/\/+$/, "") + path, headers: h };
}
function buildMessages(c, ctxText) {
  const ms = c.msgs.filter((m) => !m.err && m.content).map((m) => ({ role: m.role, content: m.content }));
  let sys = S.sys.trim();
  if (ctxText) sys = (sys ? sys + "\n\n" : "") + "Você tem acesso ao conteúdo das páginas abertas pelo usuário, entre as tags <page>. Use-o como contexto quando for relevante e cite o título da página ao usar. Responda no idioma do usuário.\n\n" + ctxText;
  if (sys) ms.unshift({ role: "system", content: sys });
  return ms;
}
async function generate(ctxPrep) {
  const c = conv(), p = prof();
  if (!p || !p.baseUrl) return toast(t("noServer"));
  const model = c.model || p.model; if (!model) return toast(t("noModel"));
  const am = { role: "assistant", content: "" }; c.msgs.push(am); c.upd = Date.now();
  renderMsgs(); setBusy(true);
  const box = $("msgs");
  abortCtl = new AbortController();
  try {
    const ctx = ctxPrep || (await gatherContext());
    const um = c.msgs[c.msgs.length - 2];
    if (um && um.role === "user" && ctx.items.length) {
      const ok = ctx.items.filter((i) => !i.error), bad = ctx.items.filter((i) => i.error);
      um.ctx = t("ctxUsed") + ": " + ok.length + " " + t("pages") + ", " + (ctx.total || 0) + " " + t("chars") + (bad.length ? " · ⚠ " + bad.map((b) => (b.tab.title || b.tab.url) + " (" + b.error + ")").join("; ") : "");
      renderMsgs();
    }
    const ep = endpoint("/chat/completions", p);
    const body = { model, messages: buildMessages({ msgs: c.msgs.slice(0, -1) }, ctx.text), stream: !!S.stream, temperature: +S.temp };
    if (S.maxTok > 0) body.max_tokens = +S.maxTok;
    const r = await fetch(ep.url, { method: "POST", signal: abortCtl.signal, headers: Object.assign({ "Content-Type": "application/json" }, ep.headers), body: JSON.stringify(body) });
    if (!r.ok) throw new Error(r.status + " " + (await r.text()).slice(0, 400));
    const live = box.lastChild.querySelector(".body"); live.classList.add("cursor");
    const upd = () => { live.innerHTML = md(am.content); if (box.scrollHeight - box.scrollTop - box.clientHeight < 120) box.scrollTop = box.scrollHeight; };
    let rf2 = 0; const s2 = () => { if (!rf2) rf2 = requestAnimationFrame(() => { rf2 = 0; upd(); }); };
    if (!S.stream || (r.headers.get("content-type") || "").includes("application/json")) {
      const j = await r.json(); am.content = (j.choices && j.choices[0] && (j.choices[0].message || {}).content) || "";
    } else {
      const rd = r.body.getReader(), dec = new TextDecoder(); let buf = "";
      for (;;) {
        const { value, done } = await rd.read(); if (done) break;
        buf += dec.decode(value, { stream: true });
        let nl; while ((nl = buf.indexOf("\n")) >= 0) {
          const line = buf.slice(0, nl).trim(); buf = buf.slice(nl + 1);
          if (!line.startsWith("data:")) continue;
          const d = line.slice(5).trim(); if (d === "[DONE]") continue;
          try {
            const j = JSON.parse(d); if (j.error) throw new Error(j.error.message || JSON.stringify(j.error));
            const dl = j.choices && j.choices[0] && j.choices[0].delta; if (dl && dl.content) { am.content += dl.content; s2(); }
          } catch (e) { if (!(e instanceof SyntaxError)) throw e; }
        }
      }
    }
  } catch (e) {
    if (e.name === "AbortError") am.content += (am.content ? "\n\n" : "") + t("stopped");
    else { am.err = true; am.content = t("errPrefix") + ": " + e.message; }
  } finally {
    if (!am.content) am.content = "…";
    c.upd = Date.now(); abortCtl = null; setBusy(false); save(true); renderMsgs();
  }
}
function setBusy(b) { busy = b; $("send").textContent = b ? t("stop") : t("send"); }
function stop() { if (abortCtl) abortCtl.abort(); }
function regenerate() {
  const c = conv(); if (!c || busy) return;
  while (c.msgs.length && c.msgs[c.msgs.length - 1].role === "assistant") c.msgs.pop();
  if (c.msgs.length) generate();
}
function newConv() {
  const c = { id: uid(), title: t("untitled"), msgs: [], upd: Date.now(), model: "" };
  S.convs.push(c); S.cur = c.id; save(true); return c;
}
async function sendMsg() {
  if (busy) return stop();
  const inp = $("input"), txt = inp.value.trim(); if (!txt) return;
  const sp = prof();
  if (sp && sp.baseUrl && !(await requestOrigins([sp.baseUrl]))) return toast(t("needServerPerm"));
  const tabUrls = [...pins.map((p) => p.url)]; if (shareCur && curTab && !restricted(curTab.url)) tabUrls.push(curTab.url);
  await requestOrigins(tabUrls);   // melhor esforço: só pede o que ainda falta
  let c = conv(); if (!c) c = newConv();
  if (!c.msgs.length) c.title = txt.slice(0, 40).replace(/\s+/g, " ");
  c.msgs.push({ role: "user", content: txt }); inp.value = ""; autosize(); renderHeader(); generate();
}
function autosize() { const e = $("input"); e.style.height = "auto"; e.style.height = Math.min(e.scrollHeight, 160) + "px"; }

// ================= configurações =================
function fillSettings() {
  const sel = $("pSel"); sel.innerHTML = "";
  S.profiles.forEach((p) => sel.add(new Option(p.name || "?", p.id, false, p.id === S.profile)));
  const pr = $("pPreset"); pr.innerHTML = ""; PRESETS.forEach((x) => pr.add(new Option(x.name, x.id)));
  const p = prof(); $("pName").value = p.name || ""; $("pUrl").value = p.baseUrl || ""; $("pKey").value = p.apiKey || ""; $("pModel").value = p.model || "";
  $("modelList").innerHTML = ""; (p.models || []).forEach((m) => { const o = document.createElement("option"); o.value = m; $("modelList").appendChild(o); });
  $("sSys").value = S.sys; $("sTemp").value = S.temp; $("tVal").textContent = S.temp; $("sMax").value = S.maxTok; $("sCtxChars").value = S.ctxChars;
  $("sStream").checked = S.stream; $("sClearNew").checked = S.clearOnNew; $("gLang").value = S.lang; $("gTheme").value = S.theme; $("pStatus").textContent = "";
}
function bindSettings() {
  const upd = (fn) => (e) => { fn(e); save(); renderHeader(); };
  $("pSel").onchange = (e) => { S.profile = e.target.value; save(true); fillSettings(); renderHeader(); };
  $("pPreset").onchange = (e) => {
    const x = PRESETS.find((q) => q.id === e.target.value); if (!x || !x.url) return;
    const p = prof(); p.baseUrl = x.url; if (x.model && !p.model) p.model = x.model; if (/^(Novo|New)/.test(p.name || "") || !p.name) p.name = x.name;
    save(true); fillSettings(); renderHeader();
  };
  $("pName").oninput = upd((e) => { prof().name = e.target.value; });
  $("pUrl").oninput = upd((e) => { prof().baseUrl = e.target.value.trim(); });
  $("pKey").oninput = upd((e) => { prof().apiKey = e.target.value.trim(); });
  $("pModel").oninput = upd((e) => { prof().model = e.target.value.trim(); });
  $("pEye").onclick = () => { const k = $("pKey"); k.type = k.type === "password" ? "text" : "password"; };
  $("pAdd").onclick = () => { const p = { id: uid(), name: t("newServer"), baseUrl: "", apiKey: "", model: "" }; S.profiles.push(p); S.profile = p.id; save(true); fillSettings(); renderHeader(); };
  $("pDel").onclick = () => { if (S.profiles.length < 2) return; S.profiles = S.profiles.filter((p) => p.id !== S.profile); S.profile = S.profiles[0].id; save(true); fillSettings(); renderHeader(); };
  $("pFetch").onclick = fetchModels; $("pTest").onclick = fetchModels;
  $("sSys").oninput = (e) => { S.sys = e.target.value; save(); };
  $("sTemp").oninput = (e) => { S.temp = +e.target.value; $("tVal").textContent = S.temp; save(); };
  $("sMax").oninput = (e) => { S.maxTok = Math.max(0, +e.target.value || 0); save(); };
  $("sCtxChars").oninput = (e) => { S.ctxChars = Math.max(1000, +e.target.value || 40000); save(); };
  $("sStream").onchange = (e) => { S.stream = e.target.checked; save(); };
  $("sClearNew").onchange = (e) => { S.clearOnNew = e.target.checked; save(); };
  $("gLang").onchange = (e) => { S.lang = e.target.value; save(true); renderAll(); fillSettings(); };
  $("gTheme").onchange = (e) => { S.theme = e.target.value; save(true); applyTheme(); };
  document.querySelectorAll("#tabs button").forEach((b) => (b.onclick = () => {
    document.querySelectorAll("#tabs button,.tab").forEach((x) => x.classList.remove("on")); b.classList.add("on"); $("tab-" + b.dataset.tab).classList.add("on");
  }));
  $("dExport").onclick = () => {
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 1)], { type: "application/json" }));
    a.download = "llm-sidebar-" + new Date().toISOString().slice(0, 10) + ".json"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  $("dImport").onclick = () => $("dFile").click();
  $("dFile").onchange = async (e) => {
    try { const o = JSON.parse(await e.target.files[0].text()); if (!o.profiles || !o.convs) throw 0; S = Object.assign(defaults(), o); save(true); applyTheme(); fillSettings(); renderAll(); toast(t("imported")); } catch (x) { toast(t("invalidFile")); }
    e.target.value = "";
  };
  $("dClear").onclick = () => { if (confirm(t("confirmClear"))) { S.convs = []; S.cur = null; save(true); renderAll(); renderHist(); } };
}
async function fetchModels() {
  const p = prof(), st = $("pStatus"); st.className = "status"; st.textContent = t("testing");
  try {
    if (p.baseUrl && !(await requestOrigins([p.baseUrl]))) throw new Error(t("needServerPerm"));
    const ep = endpoint("/models", p), r = await fetch(ep.url, { headers: ep.headers });
    if (!r.ok) throw new Error(r.status + " " + (await r.text()).slice(0, 200));
    const j = await r.json(), ids = (j.data || j.models || []).map((m) => (typeof m === "string" ? m : (m.id || m.name || "").replace(/^models\//, ""))).filter(Boolean).sort();
    p.models = ids; if (!p.model && ids.length) p.model = ids[0];
    save(true); fillSettings(); renderHeader(); st.className = "status ok"; st.textContent = t("okConn") + " — " + ids.length + " " + t("models");
  } catch (e) { st.className = "status bad"; st.textContent = t("fail") + ": " + e.message; }
}

// ================= init =================
async function init() {
  await loadState();
  applyTheme(); bindSettings(); fillSettings(); renderAll();
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applyTheme);
  $("send").onclick = sendMsg;
  $("input").addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); sendMsg(); } });
  $("input").addEventListener("input", autosize);
  $("newBtn").onclick = () => { if (busy) stop(); const c = conv(); if (!c || c.msgs.length) newConv(); if (S.clearOnNew) { pins = []; saveCtx(); } $("hist").hidden = true; renderAll(); $("input").focus(); };
  $("histBtn").onclick = () => { const h = $("hist"); h.hidden = !h.hidden; if (!h.hidden) { renderHist(); $("search").focus(); } };
  $("search").oninput = renderHist;
  $("setBtn").onclick = () => { fillSettings(); $("dlg").showModal(); };
  $("addTabs").onclick = openTabsPop;
  $("clearCtx").onclick = () => { pins = []; saveCtx(); renderPins(); $("tabsPop").hidden = true; };
  $("shareCur").onchange = async (e) => {
    if (e.target.checked && curTab && !restricted(curTab.url) && !(await requestOrigins([curTab.url]))) { e.target.checked = false; toast(t("needTabPerm")); }
    shareCur = e.target.checked; saveCtx(); refreshCur();
  };
  $("profileSel").onchange = (e) => { S.profile = e.target.value; const c = conv(); if (c) c.model = ""; save(true); renderHeader(); };
  $("modelSel").onchange = (e) => { const c = conv(); if (c) c.model = e.target.value; else prof().model = e.target.value; save(true); };
  document.addEventListener("click", (e) => { if (!e.target.closest("#tabsPop") && e.target !== $("addTabs")) $("tabsPop").hidden = true; });
  // aba atual muda: atualiza o chip
  chrome.tabs.onActivated.addListener(refreshCur);
  chrome.tabs.onUpdated.addListener((id, ch) => { if (ch.title || ch.url || ch.status === "complete") refreshCur(); });
  chrome.windows.onFocusChanged.addListener(refreshCur);
  chrome.tabs.onRemoved.addListener((id) => { if (pins.some((p) => p.id === id)) { pins = pins.filter((p) => p.id !== id); saveCtx(); renderPins(); } });
}
init();
