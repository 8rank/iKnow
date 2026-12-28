/* dict-social.js — 社交图谱（social.js）。 */

export default {
  'Who knows whom': '谁认识谁',
  'Who your Mac links to whom: the graph as the store keeps it, and the circles iKnow finds in it':
    '你的 Mac 把谁连到了谁：存储库原样保存的那张图，以及 iKnow 在其中找出的圈子',
  'The store holds a group entity with its members, the people invited to each calendar event, a family-and-friends score per person in its kinship scorecard, and a log of message metadata in its interaction log. The graph draws the store’s rows as they are, with the scorecard on top. Everything marked iKnow’s analysis is this app’s own work over those rows, stored nowhere: it clusters shared invitations into meeting circles and group chats into chat clusters, at cuts you can move, and opens any circle to its members and the evidence behind it.':
    '存储库里有一个带成员名单的群组实体、每个日历日程的被邀请人、亲属记分卡里每个人的亲友分数，以及交互日志里的消息元数据。图谱按原样画出存储库的行，记分卡的数据叠在上面。凡是标着「iKnow 的分析」的，都是这个应用自己在那批行上算出来的东西，没有存到任何地方：它把共享邀请聚成会议圈、把群聊聚成聊天簇，阈值可以自己拖，任何一个圈都能展开看它的成员和背后的证据。',
  'people on the graph': '图上的人',
  'Linked, as the store keeps it, to 4 events and other records, 1 stored group and 3 employers; 5 of them are here only for a kinship-scorecard score. iKnow’s analysis: 0 meeting circles and 0 chat clusters, clustered from overlap at the cuts below — open any one and the rule, its parameters and the evidence it fired on are on screen.':
    '按存储库原样，连到 4 个日程与其它记录、1 个存储群组和 3 个雇主；其中 5 个只是因为亲属记分卡上有分数才出现在这里。iKnow 的分析：按下面的阈值，从重叠里聚出 0 个会议圈和 0 个聊天簇——展开任意一个，就能看到那条规则、它的参数以及它命中的证据。',
  '5 kinds of link, including 3 group-membership facets, one of them you':
    '5 种连线，其中 3 条是群组成员分面，其中一条就是你',
  'Meeting circles · iKnow’s analysis': '会议圈 · iKnow 的分析',
  'at a Jaccard cut of 0.5; 0 chat clusters at 2 shared participants':
    'Jaccard 阈值 0.5；共享 2 个参与者的聊天簇有 0 个',
  'People on the graph': '图上的人',
  '0 reached through the calendar': '0 人通过日历触达',
  'People iKnow places in a meeting circle': 'iKnow 放进会议圈的人',
  '7 outside any circle — open the inspector': '7 人不在任何圈里——打开检查器看看',
  'Group chats the interaction log names': '交互日志里点名的群聊',
  'outside the graph; 0 contain a person iKnow can match to it':
    '在图谱之外；其中 0 个包含 iKnow 能与图谱对上的人',
  'People on the kinship scorecard': '亲属记分卡上的人',
  'outside the graph; 7 at or above iKnow’s cut of 0.5':
    '在图谱之外；其中 7 人达到或超过 iKnow 的阈值 0.5',
  'Clustering cuts — move them and every circle below is redrawn':
    '聚类阈值——拖动它们，下面每个圈都会重画',
  'iKnow’s analysis': 'iKnow 的分析',
  'Two thresholds, stored nowhere: the share of meetings two people must have in common to be joined into one circle, and the number of participants two group chats must share to be clustered together. Move either and only the circles are recomputed; the statements under them do not change.':
    '两个阈值，哪儿都没存：两个人要共享多大比例的会议才会被并进同一个圈，以及两个群聊要共享多少个参与者才会聚成一簇。拖动任何一个，只有圈会重算；它们底下的那些陈述不变。',
  'Meeting-circle cut · Jaccard overlap of two people’s meeting sets':
    '会议圈阈值 · 两个人会议集合的 Jaccard 重叠度',
  'two people are joined at or above this share of the meetings either is invited to — or are joined to someone who is, because single linkage needs only a chain · the endpoint accepts 0.05 to 0.95':
    '两个人共享的会议占「任一方被邀请的会议」的比例达到或超过这个值就被连起来——或者通过某个达到这个值的人连起来，因为单连接只需要一条链 · 接口接受 0.05 到 0.95',
  'Chat-cluster cut · participant handles two group chats share':
    '聊天簇阈值 · 两个群聊共享的参与者联系方式数',
  'two chats join the same cluster at or above this many shared participants · the endpoint accepts 1 to 10':
    '两个群聊共享这么多参与者就并入同一簇 · 接口接受 1 到 10',
  'Back to the defaults · 0.5 / 2': '恢复默认 · 0.5 / 2',
  'Applied by the endpoint: Jaccard 0.5, 2 shared participants, closeness 0.5. At most 8 circles can carry a colour; any beyond that are grey.':
    '接口实际采用：Jaccard 0.5、共享 2 个参与者、亲密度 0.5。最多 8 个圈能分到颜色，再多的都是灰的。',
  'The same store yields a different number of circles at every cut':
    '同一份存储库，在每一档阈值下给出不同数量的圈',
  'Nothing in the graph changes across this sweep — only the threshold does, and the count of circles runs from 0 to 0. At the 0.5 now applied the rule finds 0 circles and leaves 0 people unplaced.':
    '整个扫描过程中图谱里的东西一点没变——变的只是阈值，圈的数量从 0 到 0。现在采用的 0.5 这一档，规则找出 0 个圈，留下 0 人没有归处。',
  'people unplaced': '未归类的人',
  'largest circle': '最大的圈',
  'the cut applied': '当前阈值',
  'And a different set of people inside them': '圈里的人也跟着换了一批',
  'Three counts of people, on one axis because they are all counts of people: how many the rule places in some circle, how many it leaves out, and how many end up in the single largest circle. Raising the cut shrinks the circles and grows the unplaced pile; lowering it eventually collapses everyone into one blob.':
    '三种人数，画在同一条轴上，因为它们数的都是人：规则放进某个圈的有多少、被排除在外的有多少、最后落进最大那个圈的有多少。把阈值抬高，圈会缩小、没归处的人堆会变大；压低则最终把所有人揉成一团。',
  'people placed in a circle': '被放进圈里的人',
  'people the rule cannot place': '规则归不进去的人',
  'people in the largest circle': '最大那个圈里的人',
  'The chat cut does the same thing to the group chats': '聊天阈值对群聊做的是同一件事',
  'Two chats are called related when they share this many participant handles. Across the sweep the cluster count runs from 0 to 3; the highlighted bar is the 2 now applied. Everything else is greyed — one story, one colour.':
    '两个群聊共享这么多参与者联系方式时就被认为相关。扫描下来簇的数量从 0 到 3；高亮的那根柱子是现在采用的 2。其余都是灰的——一个故事，一种颜色。',
  'shared participants': '共享参与者',
  'largest cluster': '最大的簇',
  'Open a circle: who is in it, and what put them there': '打开一个圈：谁在里面，以及是什么把他们放进来的',
  '1 of these rows are circles — 1 stored group, 0 meeting circles and 0 chat clusters. The other 5 rows, holding 39 nodes between them, are catalogue buckets: the owner, the employers and their employees, chats overlapping no other chat, and the people no circle holds. They are listed because the reason a node is NOT in a circle is evidence too, and they are counted apart so the table never claims more structure than the data holds. Click any row to open it: the rule that made it in words, the parameters it ran with, its members, and the evidence — measured pairwise overlap for a clustered circle, the actual statements with their confidence and ingest sources for the stored group. Sort by any column; the header you sorted on carries an arrow.':
    '这些行里有 1 行是圈——1 个存储群组、0 个会议圈、0 个聊天簇。其余 5 行合计 39 个节点，是归类桶：本人、雇主及其雇员、不与任何其他聊天重叠的群聊，以及没有被任何圈收下的人。把它们列出来，是因为「某个节点为什么不在圈里」同样是证据；它们单独计数，这样表格就不会声称比数据本身更多的结构。点任意一行展开：用文字写出的规则、它跑的参数、它的成员，以及证据——对聚类出来的圈是实测的两两重叠度，对存储群组则是带置信度和采集来源的真实陈述。可按任意列排序；你排序的那一列表头会带箭头。',
  'the rule that put them there': '把它们放进去的那条规则',
  'a group entity the store holds, with its membership facets': '存储库持有的一个群组实体，带它的成员分面',
  'Below this line: catalogue buckets, not circles — the owner, the employers and their employees, chats overlapping no other chat, and the people no circle holds. They are not in the tally above.':
    '这条线以下是归类桶，不是圈——本人、雇主及其雇员、不与任何其他聊天重叠的群聊，以及没有被任何圈收下的人。它们不计入上面的合计。',
  'Chat overlapping no other chat': '不与任何其他聊天重叠的群聊',
  'a group chat sharing no handle with another chat': '一个与任何其他聊天都不共享联系方式的群聊',
  'Known, but placed in no circle': '已知，但没被放进任何圈',
  'known to the store, outside every circle': '存储库知道，但在所有圈之外',
  'Reached only through an employer': '只通过雇主触达',
  'attached to an employer and to nothing else here': '挂在某个雇主上，在这里别的什么都没连',
  'Organisation, not a person': '机构，不是人',
  'an organisation, not a person': '一个机构，不是人',
  'the nm_isCurrentUser anchor — in every circle by construction':
    'nm_isCurrentUser 的锚点——从构造上就必然在每个圈里',
  'All 6 catalogue rows with members are listed — 1 components and 5 that are not; nothing is capped.':
    '带成员的 6 行归类桶全部列出——1 个是连通分量，5 个不是；没有任何截断。',
  'No circle is open. Pick a row above — the largest meeting circle is a good first one.':
    '还没有打开的圈。从上面挑一行——最大的那个会议圈是个不错的起点。',
  'The social graph': '社交图谱',
  'Every solid edge is a row of the store, coloured by its predicate; hover one to read it. Node colour is iKnow’s analysis: the meeting circle its clustering put the node in, which the store does not hold. Node size counts the rows that name the node: its graph facts and references, and its interactions in the log. Drag to pin, double-click to unpin, click to inspect. Opening a circle in the inspector above isolates it here.':
    '每条实线都是存储库里的一行，按谓词着色；把鼠标停在上面就能读它。节点颜色是 iKnow 的分析：聚类把它放进了哪个会议圈，这个信息存储库并不持有。节点大小数的是点到该节点的行数：它的图谱事实与引用，以及它在日志里的交互。拖动可固定位置，双击取消固定，单击查看详情。在上面检查器里打开某个圈，会在这里把它单独隔出来。',
  'Node colour — which meeting circle iKnow placed it in (iKnow’s analysis). Red marks the group the store holds as an entity of its own; it is the reserved alarm colour, and it is labelled wherever it appears. Grey means only “no colour slot left” — at most 8 circles get one.':
    '节点颜色——iKnow 把它放进了哪个会议圈（iKnow 的分析）。红色标出的是存储库作为独立实体持有的那个群组；那是预留的警示色，出现在哪里都会带标签。灰色只表示「颜色位子用完了」——最多 8 个圈能分到一个。',
  'Stored group · 1': '存储群组 · 1',
  'no colour slot · 4 rows, 18 nodes, all grey': '没有颜色位子 · 4 行，18 个节点，全灰',
  'The graph as the store keeps it, and one thing from outside it.':
    '存储库原样保存的图谱，外加一件来自图谱之外的东西。',
  'Every solid line is one row of the graph, with its predicate: 8 here, membership of the stored group, statements with a person at both ends, and the rows tying a person to other records. The 4 events and other records those rows point at are drawn as nodes of their own. The dashed lines come from outside the graph: the kinship scorecard, a separate table Apple keeps in the same store. iKnow draws one from you to each of the 7 people it scores 0.5 or more on family-and-friends. 5 of them are on this graph only because of that score.':
    '每条实线都是图谱里的一行，带着它的谓词：这里共 8 种，包括存储群组的成员关系、两端都是人的陈述，以及把人接到其他记录上的行。这些行指向的 4 个日程与其它记录，各自被画成节点。虚线来自图谱之外：亲属记分卡，Apple 在同一个存储库里另存的一张表。iKnow 从你出发，连到 7 个亲友分数达到 0.5 及以上的人。其中 5 个只是因为这条分数才出现在这张图上。',
  'kinship scorecard · from outside the graph': '亲属记分卡 · 来自图谱之外',
  'Edge colour — which kind of link (click to filter)': '连线颜色——它是哪种连线（点击可筛选）',
  'group includes individual (PS753) · 3': '群组包含个体（PS753）· 3',
  'Scored as close to you · 7': '与你亲密度达标 · 7',
  'employer (PS500) · 7': '雇主（PS500）· 7',
  'has association (PS598) · 1': '有关联（PS598）· 1',
  'has location relationship (PS225) · 4': '有位置关系（PS225）· 4',
  'People, meetings, the stored group · 4': '人、会议、存储群组 · 4',
  'Employers · 10': '雇主 · 10',
  'Isolation — what the picture is showing': '隔离视图——画面现在显示的是什么',
  'Highlight it in place': '就地高亮',
  'Show only this component': '只显示这个分量',
  'Show everything': '显示全部',
  'SHOWING EVERYTHING the layers allow — 15 nodes. Open a component above to isolate it.':
    '正在显示各图层允许的全部内容——15 个节点。在上面打开某个分量即可单独隔离它。',
  'group of humans': '人群组',
  'nothing to draw here': '这里没有可绘制的内容',
  'Pinch or ⌘-scroll to zoom': '双指捏合或 ⌘ 滚轮缩放',
  'How to read this': '怎么读这张图',
  'Click a node — or a name in the list below — to see what the store actually holds about it. Nothing is summarised here that is not in the record.':
    '点一个节点——或下面列表里的一个名字——就能看到存储库对它实际持有什么。这里不会概述任何记录里没有的东西。',
  'rows in the store naming it': '存储库里点到它的行数',
  'the circle it landed in': '它落进的圈',
  'the group the store holds as an entity': '存储库作为实体持有的群组',
  'outside the component you isolated': '在你隔离出的分量之外',
  'the predicate of the row it is — see the pills above': '它所在那行的谓词——见上面的标签',
  'from outside the graph: a kinship scorecard score at or above the cut':
    '来自图谱之外：亲属记分卡上达到或超过阈值的分数',
  'no link survives the current filter': '当前筛选下没有连线剩下',
  'Keyboard: Tab walks the nodes in size order, Enter selects, Escape clears, arrows pan, + and − zoom, 0 re-fits, f fills the window.':
    '键盘：Tab 按大小顺序遍历节点，Enter 选中，Esc 清除，方向键平移，+ 和 − 缩放，0 重新适配，f 铺满窗口。',
  'iKnow’s analysis, for the node colours: two people are JOINED when at least 0.5 of the events either is invited to are events they are both invited to — but a circle is one connected component of those joins, not a clique, so two people share a circle when they clear that cut between them OR are joined to someone who is. Single linkage needs only a chain, so a pair inside a circle can share less than the cut, or nothing at all. Open a circle above and the pair table marks exactly which rows fired and which were carried in. A scorecard line is drawn at 0.5 or more; two chats are called related at 2 shared participants. At most 8 circles carry a colour — any beyond that are grey.':
    '节点颜色所用的 iKnow 分析：两个人算「相连」，是指「任一方被邀请的日程」里至少 0.5 是两人都被邀请的——但一个圈是这些连接的一个连通分量，不是团，所以两个人同在一个圈里，既可能是他们之间达到了这个阈值，也可能是因为都连到了某个达到阈值的人。单连接只需要一条链，因此圈里一对人之间共享的比例可能低于阈值，甚至一点都没有。在上面打开一个圈，配对表会标出到底哪些行命中了、哪些是被带进来的。记分卡的连线画在 0.5 及以上；两个群聊共享 2 个参与者就算相关。最多 8 个圈带颜色——再多的都是灰的。',
  'The circles, and the people no circle holds': '这些圈，以及没被任何圈收下的人',
  'Single-linkage on meeting overlap at 0.5, and on group chats sharing 2 participant handles. The first 1 bars are the circles; the 5 below them are catalogue buckets — the owner, the employers and their employees, chats overlapping no other chat, and the people no circle holds. A circle of one is not a circle, so those people are reported as unplaced rather than dressed up as a group. One series, one colour: the row label is the identity here, not the bar. Click any bar to open that row in the inspector above.':
    '会议重叠在 0.5 上做单连接，群聊按共享 2 个参与者联系方式来做。前 1 根柱子是圈；其下 5 根是归类桶——本人、雇主及其雇员、不与任何其他聊天重叠的群聊，以及没有被任何圈收下的人。只有一个人的圈不算圈，所以这些人被报成「未归类」，而不是被包装成一个群体。一个系列、一种颜色：这里识别身份靠行标签，不靠柱子。点任意一根柱子，就能在上面检查器里打开那一行。',
  'meetings all members share': '全体成员共享的会议',
  'Meeting overlap is density, not intimacy': '会议重叠是密度，不是亲密',
  'iKnow pairs every two people invited to the same event — 0 pairs over 0 calendar events with attendees. The pairs feed the meeting circles and are not drawn in the graph, because no row of the store links two invitees. A recurring meeting is one event in the store, so it counts once however often it repeats; many events in common means many shared invitations, not a friendship.':
    'iKnow 把每个日程的被邀请人两两配对——0 对，来自 0 个有参与者的日历日程。这些配对喂给会议圈，但不在图里画出来，因为存储库里没有任何一行把两个被邀请人连起来。重复举行的会议在存储库里就是一个日程，所以不管重复多少次都只算一次；共同日程多，只说明共享的邀请多，不代表交情。',
  'meetings in common': '共同会议',
  'The family-and-friends score on the kinship scorecard': '亲属记分卡上的亲友分数',
  '271 people carry a family-and-friends score in the kinship scorecard, a separate table of the store, outside the graph. The bands are iKnow’s. Nearly all of the people sit in one flat band, and only 7 reach iKnow’s cut of 0.5 — which is what makes the top of the list a shortlist rather than a ranking.':
    '亲属记分卡里有 271 人带亲友分数，那是存储库里另一张表，位于图谱之外。分段是 iKnow 自己划的。几乎所有的人都挤在一个平坦的分段里，只有 7 人达到 iKnow 的阈值 0.5——正因如此，列表顶端只是一份候选名单，而不是一个排名。',
  'How far the calendar and the message log reach the same people': '日历和消息日志各自触达同一批人有多深',
  'Two populations: the people reached through calendar events in the graph, and the people the interaction log, a separate store, resolves to through its handle index. “In both” is iKnow’s join of the two by graph id; the store keeps no such count.':
    '两组人：一组是通过图谱里的日历日程触达的人，另一组是交互日志（另一个存储库）通过它的联系方式索引解析出来的人。「两边都有」是 iKnow 按图谱 id 做的连接；存储库本身不保存这样的计数。',
  'people reached via the calendar': '通过日历触达的人',
  'people with resolved log volume': '解析出日志量的人',
  'group chats naming a resolvable person': '点名了可解析人物的群聊',
  'group chats in total': '群聊总数',
  'reached via the calendar': '通过日历触达',
  'resolved log volume': '解析出的日志量',
  'distinct chat handles seen': '见到的不同聊天联系方式',
  'chats with a resolvable person': '含可解析人物的聊天',
  'chats in total': '聊天总数',
  'The group chats the store keeps by name': '存储库按名字保存的群聊',
  '21 channels in the interaction log, a separate store outside the graph; they are not drawn in it. Showing the busiest 20 of 21; the table holds them all.':
    '交互日志里有 21 个频道，那是图谱之外的另一个存储库；它们不在图里画。这里展示 21 个中最忙的 20 个；表里是全的。',
  'Every node as a list — the graph is not the only way in': '每个节点的清单——图不是唯一的入口',
  'All 46 nodes, sortable, with the meeting circle iKnow placed each in. Selecting a row centres that node in the graph above and fills the detail panel. Nothing here is hidden behind the picture.':
    '全部 46 个节点，可排序，并带上 iKnow 各自放进的会议圈。选中一行会把上面那张图里对应的节点居中，并填充详情面板。这里没有任何东西藏在图后面。',
  'circle (iKnow)': '所在圈（iKnow）',
  'rows naming it ↓': '点到它的行数 ↓',
  'events invited to': '受邀日程',
  'Read from 0 calendar events with attendees, 271 scored people and 21 named channels, at a Jaccard cut of 0.5 and 2 shared chat participants. Everything on this page is computed at page load; nothing is stored by it.':
    '读自 0 个有参与者的日历日程、271 个已打分的人和 21 个有名频道，Jaccard 阈值 0.5、共享聊天参与者 2 个。这一页的一切都在加载时算出来；它不存任何东西。',
};
