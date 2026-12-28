/* i18n-core.js — 词条编译与查表，不碰 DOM。
 *
 * 单独拆出来是为了能在 Node 里离线验证：同一份编译逻辑，网页和测试用的是
 * 同一个函数，不会出现"改了一边忘了另一边"。
 */

import dictShell from './i18n/dict-shell.js';
import dictShared from './i18n/dict-shared.js';
import dictHome from './i18n/dict-home.js';
import dictKinship from './i18n/dict-kinship.js';
import dictFaces from './i18n/dict-faces.js';
import dictCertainty from './i18n/dict-certainty.js';
import dictSocial from './i18n/dict-social.js';
import dictComms from './i18n/dict-comms.js';
import dictCalendar from './i18n/dict-calendar.js';
import dictIdentity from './i18n/dict-identity.js';
import dictRetractions from './i18n/dict-retractions.js';
import dictOverview from './i18n/dict-overview.js';
import dictDevice from './i18n/dict-device.js';
import dictExposure from './i18n/dict-exposure.js';
import dictLabels from './i18n/dict-labels.js';
import dictPatch from './i18n/dict-patch.js';

const DICTS = [dictShell, dictShared, dictHome, dictKinship, dictFaces, dictCertainty,
               dictSocial, dictComms, dictCalendar, dictIdentity, dictRetractions,
               dictOverview, dictDevice, dictExposure, dictLabels, dictPatch];

const PH = '\u00a7';

export const TABLE = new Map();
for (const d of DICTS) {
  for (const [en, zh] of Object.entries(d || {})) {
    if (en && typeof zh === 'string') TABLE.set(en, zh);
  }
}

const escape = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export const norm = s => s
  .replace(/\u00a0/g, ' ')
  .replace(/[\u2018\u2019\u02bc]/g, "'")   // 弯引号统一成直引号，原文两种都用过
  .replace(/\s+/g, ' ')
  .trim();

export const NORM = new Map();
export const PATTERNS = [];

for (const [en, zh] of TABLE) {
  if (!en.includes(PH)) { NORM.set(norm(en), zh); continue; }
  // 正则一律用归一化后的键：原文首尾的空格在文本节点里本来就被削掉了
  const parts = norm(en).split(PH);
  const body = parts.map((seg, i) => {
    let out = escape(seg);
    // 占位两侧加词边界：让 "§ link" 不会吃掉 "links" 里的那半个词
    if (i > 0 && /^\w/.test(seg)) out = '\\b' + out;
    if (/\w$/.test(seg)) out = out + '\\b';
    return out;
  });
  let re;
  try {
    re = new RegExp('^' + body.join('(.+?)') + '$', 's');
  } catch { continue; }
  PATTERNS.push({ re, zh, slots: parts.length - 1 });
}

function fill(zh, groups) {
  let i = 0;
  const parts = zh.split(PH);
  const out = [parts[0]];
  for (let k = 1; k < parts.length; k++) {
    const g = groups[i++] ?? '';
    // 英文复数后缀（"7 rows" 里的 s）只是语法残留，中文里直接丢掉
    out.push(/^(s|es|ies|'s)$/.test(g) ? '' : g);
    out.push(parts[k]);
  }
  return out.join('');
}

/* ---------- 数字 + 名词 ----------
 *
 * 页面里大量文案是 plural(n, 'person', 'people') 拼出来的，翻句子时它只是
 * 一个占位符。这一层在译文生成之后，把"7 people"这类片段收成"7 人"。
 */
const NOUNS = [
  ['people', '人'], ['person', '人'],
  ['faces', '张人脸'], ['face', '张人脸'],
  ['photographs', '张照片'], ['photograph', '张照片'],
  ['rows', '行'], ['row', '行'],
  ['group chats', '个群聊'], ['group chat', '个群聊'],
  ['group entities', '个群组实体'], ['group entity', '个群组实体'],
  ['employers', '个雇主'], ['employer', '个雇主'],
  ['events', '个日程'], ['event', '个日程'],
  ['records', '条记录'], ['record', '条记录'],
  ['handles', '个联系方式'], ['handle', '个联系方式'],
  ['phone numbers', '个电话号码'], ['phone number', '个电话号码'],
  ['mail addresses', '个邮箱地址'], ['mail address', '个邮箱地址'],
  ['interactions', '条交互'], ['interaction', '条交互'],
  ['correspondents', '个通信对象'], ['correspondent', '个通信对象'],
  ['days', '天'], ['day', '天'],
  ['apps', '个 App'], ['app', '个 App'],
  ['hours', '小时'], ['hour', '小时'],
  ['lines', '条线'], ['line', '条线'],
  ['links', '条连线'], ['link', '条连线'],
  ['entities', '个实体'], ['entity', '个实体'],
  ['statements', '条陈述'], ['statement', '条陈述'],
  ['clusters', '个簇'], ['cluster', '个簇'],
  ['columns', '列'], ['column', '列'],
  ['dates', '个日期'], ['date', '个日期'],
  ['legs', '段行程'], ['leg', '段行程'],
  ['views', '个视图'], ['view', '个视图'],
  ['checks', '项检查'], ['check', '项检查'],
  ['circles', '个圈子'], ['circle', '个圈子'],
  ['nodes', '个节点'], ['node', '个节点'],
  ['parties', '方'], ['party', '方'],
  ['photographs', '张照片'],
  ['photos', '张照片'], ['photo', '张照片'],
  ['words', '个字'], ['word', '个字'],
  ['withdrawn rows', '条撤回的行'], ['withdrawn row', '条撤回的行'],
  ['person entities', '个人实体'], ['person entity', '个人实体'],
  ['face clusters', '个人脸簇'], ['face cluster', '个人脸簇'],
  ['meeting circles', '个会议圈'], ['meeting circle', '个会议圈'],
  ['relationship columns', '个关系列'], ['relationship column', '个关系列'],
  ['event and other record', '个日程与其它记录'],
  ['events and other records', '个日程与其它记录'],
  ['stored group', '个存储群组'], ['stored groups', '个存储群组'],
  ['upcoming dates', '个即将到来的日期'], ['upcoming date', '个即将到来的日期'],
  ['more' , '更多'],
];

const NUMWORD = NOUNS.map(([en, zh]) => [
  new RegExp('(\\d[\\d,]*)\\s+' + escape(en) + '(?![A-Za-z])', 'g'), '$1 ' + zh,
]);

function tidy(out) {
  return out.replace(/(\d[\d,]*)\s+(\d)/g, '$1 $2');
}

function phrases(out) {
  let s = out;
  for (const [re, rep] of NUMWORD) s = s.replace(re, rep);
  return tidy(s);
}

/* 精确 → 去空白精确 → 模板。'zh' 之外的任何语言都返回原文。 */
export function translate(text) {
  if (typeof text !== 'string' || !text) return text;

  const hit = TABLE.get(text);
  if (hit !== undefined) return phrases(hit);

  const lead = text.match(/^\s*/)[0];
  const trail = text.match(/\s*$/)[0];
  const core = text.slice(lead.length, text.length - trail.length);
  if (!core) return text;

  if (TABLE.has(core)) return lead + phrases(TABLE.get(core)) + trail;

  const ncore = norm(core);
  const nhit = NORM.get(ncore);
  if (nhit !== undefined) return lead + phrases(nhit) + trail;

  for (const { re, zh, slots } of PATTERNS) {
    const m = re.exec(ncore);
    if (m && m.length === slots + 1) {
      const built = fill(zh, m.slice(1).map(s => s.trim()));
      return lead + phrases(built) + trail;
    }
  }
  return text;
}
