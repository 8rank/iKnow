/* dict-home.js — 落地页（home.js）。 */

export default {
  /* ---------- 导航与标题 ---------- */
  'What your Mac knows': '你的 Mac 都知道些什么',
  'What your Mac knows about you': '你的 Mac 都知道你什么',
  'a group the store holds as an entity': '存储库当作实体持有的群组',
  'family, as scored': '按打分认定的家人',
  'scored close to you': '与你的亲近度达标',
  'group chat': '群聊',
  'an event': '某个日程',
  'another record: a place, an app, …': '其它记录：一个地点、一个 App，…',
  'known, not scored close': '认识，但亲近度没达标',
  'group of humans': '一群人',
  'calendar event': '日历日程',
  'Open the view anyway': '仍然打开这个视图',
  'Open the social graph': '打开社会图',
  'The § could not be read on this device§.': '这台设备上的 § 读不出来§。',
  'The social layer could not be read on this device§.': '这台设备上的社交层读不出来§。',

  /* ---------- 首屏 ---------- */
  '§, §, § and § — as the store on this Mac links them':
    '§、§、§，以及 § —— 都按这台 Mac 上的存储库怎么把它们串起来算',
  'Read live just now. Colour is what each node is to you: the stored group in red, family and closeness by iKnow’s rules on the kinship scorecard. Size is how many rows in the store name it. Click a node to read its record; drag to pin, double-click to unpin; pinch or ⌘-scroll to zoom, or use the buttons in its corner.':
    '刚刚实时读取。颜色表示每个节点对你而言是什么：存储的群组是红色，家人和亲近度按 iKnow 在亲属关系记分卡上的规则来定。大小是存储库里提到它的行数。点节点可读它的记录；拖动固定、双击取消固定；双指捏合或按住 ⌘ 滚动缩放，也可以用右上角的按钮。',
  'dotted outline · only in the retraction archive · §': '点线轮廓 · 只存在于撤回归档 · §',
  'iKnow’s analysis': 'iKnow 的分析',
  'Computed by iKnow from the store’s rows when the page loads; the store holds none of it':
    'iKnow 在页面加载时从存储库的行算出来的；存储库里并没有这些内容',
  ' “Family” and “close” are iKnow’s rules, not labels the store holds, and the scorecard applies no cut of its own. Family: any score above zero in a column that names a specific relative (mother, father, …), or membership of the stored group. Close: a family-and-friends score of § or more.':
    ' 「家人」和「亲近」是 iKnow 的规则，不是存储库里的标签，记分卡本身并不划线。家人：在指名某位亲属（母亲、父亲……）的列上分数大于零，或是那个存储群组的成员。亲近：家人与朋友分数达到 § 或以上。',
  ' § entities no person or event touches (§); The retraction archive draws those.':
    ' § 个实体既没有人也没有日程触及（§）；那些由撤回归档来画。',
  'And what the graph withdrew.': '以及图谱撤回了什么。',
  ' The dotted violet lines are § the graph no longer holds, read from its retraction archive (the expired layers of graph.db): §.':
    ' 紫色点线是图谱已不再持有的 §，从它的撤回归档（graph.db 的过期层）读出：§。',
  ' § no row left in the live graph: ': ' § 在活图谱里已经一行不剩：',
  'they are': '它们',
  ' drawn as a dotted outline, in the colour of what ': ' 以点线轮廓画出，颜色表示它是',
  'each is': '什么',
  ' The § from the retraction archive, and the entities only they reach, are switched off.':
    ' 来自撤回归档的 §，以及只有它们才触及的实体，已关闭。',
  'Rows the graph has withdrawn, kept in the expired layers of graph.db':
    '图谱已撤回的行，留在 graph.db 的过期层里',
  'withdrawn rows · retraction archive · §': '撤回的行 · 撤回归档 · §',
  'also draw:': '另外画出：',
  'employers · §': '雇主 · §',

  /* ---------- 读图说明 ---------- */
  'Click a node, or Tab to one and press Enter. Every name here is a row in the store; nothing is summarised that is not in the record.':
    '点一个节点，或用 Tab 选中后按 Enter。这里每个名字都是存储库里的一行；凡是记录里没有的，一个都没有被概括。',
  'node colour': '节点颜色',
  'what it is to you — see the key; family and closeness are iKnow’s rules on the scorecard':
    '它对你而言是什么 —— 见左侧图例；家人和亲近度是 iKnow 在记分卡上的规则',
  'yellow line': '黄线',
  'an employment statement': '一条雇佣陈述',
  'aqua node': '青色节点',
  'an event a person is linked to': '与某个人关联的日程',
  'light node': '浅色节点',
  'another record a person is linked to: a place, an app, …': '与某个人关联的其它记录：一个地点、一个 App，…',
  'blue dashed line': '蓝色虚线',
  'from outside the graph: a family-and-friends score of § or more on the kinship scorecard':
    '来自图谱之外：亲属关系记分卡上家人与朋友分数达到 § 或以上',
  'violet dotted line': '紫色点线',
  'a row the graph withdrew, kept in its retraction archive': '图谱撤回的一行，留在它的撤回归档里',
  'dotted outline': '点线轮廓',
  'an entity with no row left in the live graph, coloured by what it is': '在活图谱里一行都不剩的实体，颜色表示它是什么',
  'faded node': '褪色节点',
  'no link in the layers drawn': '在所画的这些层里没有任何连线',
  'Keyboard: Tab walks the nodes in size order, Enter selects, Escape clears, arrows pan, + and − zoom, 0 re-fits, f fills the window.':
    '键盘：Tab 按大小顺序走过节点，Enter 选中，Esc 取消，方向键平移，+ 和 − 缩放，0 重新适应画面，f 铺满窗口。',

  /* ---------- 节点卡 ---------- */
  'Selected node': '选中的节点',
  'you · the owner of this Mac': '你 · 这台 Mac 的主人',
  'named by the stored group': '由存储群组点名',
  'closeness §': '亲近度 §',
  'entity retracted': '实体已撤回',
  'name only in the retraction archive': '名字只留在撤回归档里',
  'message rows': '消息行',
  'incoming / outgoing': '呼入 / 呼出',
  'distinct handles seen': '见过的不同联系方式',
  'first / last': '最早 / 最近',
  'ingest sources': '摄入来源',
  'people employed here': '在这里就职的人',
  'stored rows to people': '指向人的存储行',
  'events invited to · has attendee': '受邀的日程 · 有受邀人',
  'events organised · has organizer': '组织的日程 · 有组织者',
  'events sent · calendar event sender': '发出的日程 · 日程发送者',
  'phones / emails': '电话 / 邮箱',
  'graph facts': '图谱事实',
  'interactions in the log': '日志里的交互',
  'first / last contact': '最早 / 最近联系',
  'resolves into': '指向到',
  'The live entity is gone — § rows survive in the retraction archive, retracted §, and the closeness score was kept.':
    '这个活实体已经消失 —— 有 § 行留在撤回归档里，撤回于 §，亲近度分数被保留了下来。',
  'withdrawn rows linking it': '与它相关的撤回行',
  'open in the social graph →': '在社会图里打开 →',
  'open the scorecard →': '打开记分卡 →',
  'reading the rest of the record…': '正在读取记录剩下的部分…',
  'no row left in the live graph': '活图谱里一行都不剩',
  'live, not on this graph': '仍存在，但不在这张图上',
  'by its withdrawn rows': '依据它被撤回的那些行',
  'rows in the retraction archive': '撤回归档里的行',
  'rows still in the live graph': '活图谱里仍在的行',
  'what else the archive holds on it': '归档里还有关于它的什么',
  '§ rows': '§ 行',
  'showing § of § kinds of row': '显示 § / § 种行',
  'open the retraction archive →': '打开撤回归档 →',
  'apps carrying this chat': '承载这个会话的 App',
  'reachable at · §': '可通过 · § 联系到',
  'showing § of §': '显示 § / §',
  'calendar record · § rows': '日历记录 · § 行',
  'showing the § most recent of §': '显示最近 § 条 / 共 § 条',
  '§ in the graph — the social graph lists them.': '图谱里的 § —— 社会图会全部列出。',

  /* ---------- 人脸 ---------- */
  'The faces it keeps': '它保留的人脸',
  'photo library': '照片库',
  'The photo library could not be read on this device — §.': '这台设备上的照片库读不出来 — §。',
  'To make it work: §.': '要让它能用：§。',
  'Open the face index': '打开人脸索引',
  '§ in the photo library, over § — § carry a name in Photos, § are bound to a person in the graph.':
    '照片库里有 §，分布在 § 之上 —— 其中 § 在照片里带名字，§ 在图谱里绑定到了某个人。',
  'Previews cannot be shown': '预览图无法显示',
  '§ · § in § — open': '§ · §，出现在 § 里 —— 打开',
  'cluster §': '簇 §',
  'No face cluster in the photo library holds a face.': '照片库里没有任何人脸簇含有可用的脸。',
  'The § largest of §, by faces. A ring marks a cluster the graph binds to a person. A name is what Photos calls them, or what the graph calls the person the cluster is bound to; a code means iKnow found no name for it in Photos or in the graph’s name fields. Click a face for its photographs and who it appears with.':
    '按人脸数取最大的 § 个（共 § 个）。带环的表示图谱把这个簇绑到了某个人。名字是照片里对它的称呼，或图谱对它所绑那个人的称呼；显示代号说明 iKnow 在照片和图谱的姓名字段里都没找到名字。点一张脸可看它的照片，以及它和谁同框。',

  /* ---------- 亲属 ---------- */
  'Family, as the scorecard has it': '家人：记分卡怎么认的',
  'kinship scorecard': '亲属关系记分卡',
  '§ scored on §. The scores are the device’s; by its shipped feature list, some inputs are relationships you declared.':
    '§ 在 § 上被打过分。分数是设备打的；按它随附的特征清单，部分输入是你在通讯录里声明过的关系。',
  'No person carries a specific relationship score above zero on this device.':
    '这台设备上没有任何人在指名亲属的列上分数大于零。',
  'reachable handle': '可用的联系方式',
  'unnamed · §': '未命名 · §',
  'Showing § of § people with a score above zero in a specific relationship column.':
    '显示 § / § 个在指名亲属列上分数大于零的人。',
  'How many of iKnow’s § checks each person passes': '每个人通过了几项 iKnow 的 § 检查',
  ' An unweighted count of iKnow’s checks; the store ranks nobody this way.':
    ' iKnow 各项检查的等权计数；存储库本身并不这样给人排名。',
  'The kinship scorecard could not be read§; what follows is read from the graph alone.':
    '亲属关系记分卡读不出来§；下面只有图谱里的内容。',
  'The group the store asserts': '存储库断言的群组',
  'confidence §': '置信度 §',
  'asserted by §': '由 § 断言',
  'no ingest source decoded': '没有解出摄入来源',
  'Open the kinship scorecard': '打开亲属关系记分卡',

  /* ---------- 联系方式 ---------- */
  'Reachable, exactly as stored': '可联系，完全按存储原样',
  'join table': '连接表',
  '§ for § — §, §, plaintext.': '§ 个联系方式，属于 § —— §、§，全是明文。',
  '§ of § carry a name; § carry a handle. Numbers are dialable and addresses mailable as stored.':
    '§ / § 个实体带名字；§ 个带联系方式。号码按存储原样可以拨通，地址可以直接寄信。',
  'No contact-information statement on this device carries a phone or mail value.':
    '这台设备上没有任何一条联系方式陈述带有电话或邮箱值。',
  'unnamed entity': '未命名实体',
  ' · you': ' · 你',
  'Showing § of § — the join table lists every one, with where each resolves.':
    '显示 § / § —— 连接表会全部列出，并写明每个指向到哪里。',
  'Open the join table': '打开连接表',

  /* ---------- 通信 ---------- */
  'Who you talked to': '你和谁说过话',
  'interaction log': '交互日志',
  '§ is not present': '§ 不存在',
  '§ over §, § (§ named), § — and not one word of text.':
    '§ 条交互，跨 §，涉及 §（§ 个有名字）、§ —— 但一个字的内容都没有。',
  'No interaction on this device resolves to a person.': '这台设备上没有任何一条交互能指向某个人。',
  '§ in · § out': '§ 呼入 · § 呼出',
  ' · last §': ' · 最近 §',
  'Showing § of the § the endpoint ranks, out of § correspondents.':
    '显示接口排出的 § 条中的 § 条，共 § 个通信对象。',
  'The hours the log goes quiet (iKnow’s heuristic)': '日志安静下来的时段（iKnow 的启发式）',
  'Quietest stretch §–§§: § of the log’s § interactions, §, fall in those §.':
    '最安静的时段 §–§§：日志里的 § 条交互中有 § 条（§）落在这 § 里。',
  'Open who you talked to': '打开通信记录',

  /* ---------- 群组 ---------- */
  'Groups it keeps by name': '它按名字记下的群组',
  'social layer': '社交层',
  '§, § and § named in the store.': '存储库里有 §、§，以及 §。',
  'Stored as a group entity': '作为群组实体存储',
  'Group chats · §': '群聊 · §',
  'last §': '最近 §',
  'Showing § of § — the social graph lists them all.': '显示 § / § —— 社会图会全部列出。',
  'Employers · §': '雇主 · §',
  'Showing § of §.': '显示 § / §。',
  ' iKnow clusters § into § from the events they are invited to together (a Jaccard cut of §); the store holds no such circles.':
    ' iKnow 按他们共同受邀的日程，把 § 聚成 §（Jaccard 阈值 §）；存储库里并没有这样的圈子。',
  'Open the social graph': '打开社会图',

  /* ---------- 日历 ---------- */
  'Events still ahead in the calendar': '日历里还没发生的日程',
  'calendar layer': '日历层',
  'no dated event in the store': '存储库里没有带日期的日程',
  'No event in the store starts after its last write.': '存储库里没有任何日程在它最后一次写入之后才开始。',
  '§ over §, after the graph’s last write; § of them list you as invited. § invited, § with a dial-in or video link.':
    '图谱最后一次写入之后，§ 分布于 §；其中 § 把你列为受邀人。共邀请 § 人，§ 个带拨入号或视频链接。',
  'with §§': '带 §§',
  '§ invited': '邀请了 § 人',
  'Showing § of § upcoming dates, soonest first.': '显示 § / § 个即将到来的日期，最近的在前。',
  'Travel · §': '出行 · §',
  'Showing § of § legs.': '显示 § / § 段行程。',
  'Mail domains on the invitations · §': '邀请上的邮箱域名 · §',
  'A company domain can name an employer without naming a person.': '公司域名能指出雇主，但指不出具体的人。',
  'Open the calendar': '打开日历',

  /* ---------- 其它视图 ---------- */
  'Every other view of the same file': '同一个文件的其它所有视图',
  'store summary': '存储库概览',
  '§ more views of the same file': '同一个文件还有 § 个视图',
  'Every number here was counted from the store just now, the same way the view it points at counts its own.':
    '这里每个数字都是刚刚从存储库数出来的，和它指向的那个视图自己数的方式一样。',
  'the § page': '§ 这一页',
  'the graph store is not present': '图谱存储库不存在',
};
