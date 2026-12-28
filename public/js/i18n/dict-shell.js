/* dict-shell.js — 外壳（app.js）、图表原语（viz.js）、力导向图（force.js）、index.html。 */

export default {
  /* ---------- 侧边栏分组与静态文字 ---------- */
  'Start here': '从这里开始',
  'What it concluded': '它得出了什么',
  'What it recorded': '它记录了什么',
  'The machinery': '背后的机器',
  'reading…': '读取中…',
  'loading the store…': '正在读取存储库…',
  'reading the store…': '正在读取存储库…',

  /* ---------- 侧边栏页面标题 ---------- */
  'The face index': '人脸索引',
  'Guessed or given': '猜的还是给的',
  'Social graph': '社交图谱',
  'Who you talked to': '你和谁说过话',
  'The calendar': '日历',
  'The join table': '汇聚表',
  'The store': '存储库',
  'Installed apps': '已安装应用',
  'Who else reads it': '还有谁在读它',
  'Eighth Rank': 'Eighth Rank',

  /* ---------- 品牌与页脚 ---------- */
  'from ': '来自 ',
  'the ': '',
  'iKnow is fully LLM-generated and may not be 100% accurate. If something should be updated, ':
    'iKnow 完全由大模型生成，可能并非 100% 准确。如果某处需要更新，',
  'open an issue on GitHub': '去 GitHub 提个 issue',

  /* ---------- 脱敏开关 ---------- */
  'Redact for sharing': '分享时脱敏',
  'Names, phone numbers and addresses become stand-ins; photographs are blurred. Every count and link stays as it is.':
    '姓名、电话和地址会变成编号替身，照片会被打码。所有计数和连线保持原样。',

  /* ---------- 缺口提示 ---------- */
  'iKnow could not read everything this page draws on. Whatever depends on the lines below is shown empty or as zero, and that is not a measurement.':
    'iKnow 没能读到这一页依赖的全部内容。下面这些行所支撑的部分会显示为空或零——那并不代表测出来就是零。',
  'Apple adds and renames columns between macOS releases, so a store on this Mac can have a different shape from the one iKnow was written against.':
    'Apple 会在不同 macOS 版本之间增删、重命名列，所以这台 Mac 上的存储库结构，可能和 iKnow 编写时依据的不一样。',
  'A store macOS would not open usually means the terminal running server.py lacks Full Disk Access.':
    'macOS 拒绝打开某个存储库，通常意味着运行 server.py 的终端没有「完全磁盘访问权限」。',
  'With “Redact for sharing” on, what the sources below hold is not replaced on this page.':
    '开着「分享时脱敏」时，本页所展示的源数据不会被替换。',
  'Some of this page may be missing': '这一页可能缺了一部分',
  'Redaction may be incomplete': '脱敏可能不完整',
  'If this looks wrong, ': '如果这里看起来不对，',
  ' with these lines and your macOS version.': '，把这些行和你的 macOS 版本一起写上。',

  /* ---------- 路由与错误 ---------- */
  '§ — the server did not return JSON': '§ — 服务端没有返回 JSON',
  'This page could not be built. ': '这一页没能构建出来。',
  '§ facts': '§ 条事实',
  'local store': '本地存储库',
  'store unavailable': '存储库不可用',

  /* ---------- 力导向图 ---------- */
  'nothing to draw here': '这里没有可绘制的内容',
  'Zoom in (+)': '放大（+）',
  'Zoom out (−)': '缩小（−）',
  'Fit the graph to the frame (0)': '让图适应画面（0）',
  'Fill the window (f)': '铺满窗口（f）',
  'Back to the page (Esc)': '返回页面（Esc）',
  'Pinch or §-scroll to zoom': '双指捏合，或按住 § 滚动缩放',
  'Force-directed graph: § nodes, § links. Tab moves between nodes in size order, Enter selects, Escape clears, arrow keys pan, plus and minus zoom, 0 fits the graph, f fills the window.':
    '力导向图：§ 个节点、§ 条连线。Tab 按大小顺序在节点间移动，Enter 选中，Esc 取消，方向键平移，加减号缩放，0 让图适应画面，f 铺满窗口。',
  '§ link': '§ 条连线',
  '§ links': '§ 条连线',
  'weight §': '权重 §',
  'forceGraph: a DOM container is required': 'forceGraph：需要一个 DOM 容器',
};
