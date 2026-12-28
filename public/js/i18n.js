/* i18n.js — 中文界面层（DOM 部分）。
 *
 * 设计：不改动任何页面逻辑，只在渲染后的 DOM 上做一次文案替换。
 *
 *   · 英文原文仍是唯一事实来源，代码里一个字符串都没有被改；
 *   · `i18n/dict-*.js` 是词条表（英文原文 → 中文），编译与查表在 i18n-core.js；
 *   · 页面重建（路由切换、异步区块到达、图表重绘）由 MutationObserver 兜住，
 *     新节点也会被翻译，页面本身不需要知道这里的存在；
 *   · 切换语言只是带着同一棵树重走一遍，英文原文存在 WeakMap 里，随时切回。
 *
 * 只替换整段文本节点或带占位符的整句，所以单个人名、时间、谓词名不会被误伤。
 */

import { translate } from './i18n-core.js';

const KEY = 'iknow.lang';

/* 首次打开跟随浏览器语言：偏好里有中文就是中文，其余一律留英文原版。
 * 没有翻译的语言不能假装翻了，所以只认 zh，其它都给 en。 */
const fromBrowser = () => {
  const list = [navigator.language, ...(navigator.languages || [])];
  return list.some(t => typeof t === 'string' && t.toLowerCase().startsWith('zh')) ? 'zh' : 'en';
};

let lang = fromBrowser();
try {
  const saved = localStorage.getItem(KEY);   // 手动选过就以选的为准
  if (saved === 'en' || saved === 'zh') lang = saved;
} catch { /* 无 storage：用浏览器语言 */ }

/* <html lang> 跟着走：屏幕阅读器和断词都读它 */
document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';

const want = text => (lang === 'zh' ? translate(text) : text);

/* ---------- 走树 ---------- */

const originals = new WeakMap();      // Text -> 英文原文
const attrOriginals = new WeakMap();  // Element -> {name: 原文}
const ATTRS = ['title', 'aria-label', 'placeholder', 'alt'];

let applying = false;
let observer = null;

function keepText(node) {
  const orig = originals.get(node);
  const cur = node.nodeValue;
  // 页面自己改了这个节点（图表重绘、计时器）：原文以新的为准。
  if (orig === undefined || (cur !== orig && cur !== translate(orig))) {
    originals.set(node, cur);
    return cur;
  }
  return orig;
}

function keepAttr(el, saved, name) {
  const cur = el.getAttribute(name);
  if (saved[name] === undefined || (cur !== saved[name] && cur !== translate(saved[name]))) {
    saved[name] = cur;
  }
  return saved[name];
}

function walk(root) {
  if (!root) return;

  if (root.nodeType === 3) {
    const orig = keepText(root);
    const next = want(orig);
    if (next !== root.nodeValue) root.nodeValue = next;
    return;
  }

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
    acceptNode(node) {
      if (node.nodeType === 1) {
        const tag = node.tagName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEXTAREA') return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;  // 元素本身要给出来：它的 title/aria-label 也要翻
      }
      return NodeFilter.FILTER_ACCEPT;
    },
  });

  let node = walker.nextNode();
  while (node) {
    if (node.nodeType === 3) {
      const orig = keepText(node);
      const next = want(orig);
      if (next !== node.nodeValue) node.nodeValue = next;
    } else {
      let saved = attrOriginals.get(node);
      for (const name of ATTRS) {
        if (!node.hasAttribute(name)) continue;
        if (!saved) { saved = {}; attrOriginals.set(node, saved); }
        const next = want(keepAttr(node, saved, name));
        if (next !== node.getAttribute(name)) node.setAttribute(name, next);
      }
    }
    node = walker.nextNode();
  }
}

function apply(root = document.body) {
  if (applying || !root) return;
  applying = true;
  if (observer) observer.disconnect();
  try {
    walk(root);
  } finally {
    if (observer) observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    applying = false;
  }
}

let timer = null;
function schedule() {
  if (timer) return;
  timer = setTimeout(() => { timer = null; apply(document.body); }, 40);
}

function install() {
  apply(document.body);
  if (observer) return;
  observer = new MutationObserver(schedule);
  observer.observe(document.body, { childList: true, subtree: true, characterData: true });
}

/* ---------- 侧边栏的语言开关 ---------- */

export function language() { return lang; }

/* 开关自己那一行不归词条表管：它得两种语言都说得清，否则英文模式下会冒出中文「语言」。 */
const LANG_LABEL = { zh: '语言', en: 'Language' };

export function setLanguage(next) {
  if (next !== 'en' && next !== 'zh') return;
  lang = next;
  try { localStorage.setItem(KEY, lang); } catch { /* 仅本页生效 */ }
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  for (const el of document.querySelectorAll('.lang-label')) el.textContent = LANG_LABEL[lang];
  for (const btn of document.querySelectorAll('.lang-btn')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
    btn.classList.toggle('on', btn.dataset.lang === lang);
  }
  apply(document.body);
}

/** 把「语言 / 中文 / English」放进侧边栏。 */
export function mountSwitch(parent) {
  const row = document.createElement('div');
  row.className = 'sidebar-lang';

  const label = document.createElement('span');
  label.className = 'lang-label';
  label.textContent = LANG_LABEL[lang];
  row.appendChild(label);

  for (const [code, text] of [['zh', '中文'], ['en', 'English']]) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lang-btn' + (code === lang ? ' on' : '');
    btn.dataset.lang = code;
    btn.textContent = text;
    btn.setAttribute('aria-pressed', String(code === lang));
    btn.addEventListener('click', () => setLanguage(code));
    row.appendChild(btn);
  }

  parent.appendChild(row);
  return row;
}

if (document.body) install();
else document.addEventListener('DOMContentLoaded', install, { once: true });

/* 控制台里可以手动重跑一次替换。 */
globalThis.__i18n = { apply, translate, setLanguage, get lang() { return lang; } };

export { translate };
