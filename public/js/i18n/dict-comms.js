/* dict-comms.js — 通信元数据（comms.js）。 */

export default {
  'Communication metadata': '通信元数据',
  'It keeps a log of who you talked to, when, and on which app — but not what was said':
    '它记了一份日志：你和谁说过话、什么时候、用哪个应用——但没有说内容',
  'No message text is stored in this file. Volume, direction and timing alone rank the people you talk to most, show the hours you go quiet (which might be used to infer when you sleep), and show which app you use with each person.':
    '这个文件里不存任何消息正文。仅凭数量、方向和时点，就能排出发消息最多的人、看出你安静下来的那几个小时（这些信息可能被用来推断你什么时候睡觉），以及你和每个人用哪个应用。',
  'interactions recorded over the rolling window, with no message text anywhere in the file':
    '滚动窗口内记录的交互，文件里任何地方都没有消息正文',
  '315 days · 2026-02-15 to 2026-12-28 · 82 counterparties · 21 group channels · 15 apps · 1,843 entity links':
    '315 天 · 2026-02-15 至 2026-12-28 · 82 个通信对象 · 21 个群频道 · 15 个应用 · 1,843 条实体链接',
  'counterparties with a display name': '带显示名的通信对象',
  'of 82 people the log names at all': '日志总共点到 82 人，其中有名字的',
  'interactions donated by Siri': '由 Siri 贡献的交互',
  'of 661 — 2% of a store named for Siri': '共 661 条——在一个以 Siri 命名的存储库里占 2%',
  'traffic in apps that are not Apple’s': '非 Apple 应用里的流量',
  '350 interactions across 10 third-party apps': '10 个第三方应用里共 350 条交互',
  'conversations reconstructable': '可重建的会话',
  'distinct thread keys over 661 interactions': '661 条交互里有几个不同的会话键',
  'talk time on the voice log': '语音日志上的通话时长',
  '13 connected of 13 calls': '13 通电话里接通了 13 通',
  'devices donating into this file': '向这个文件贡献数据的设备',
  '8 donation streams · other devices’ log, readable on this Mac':
    '8 条贡献流 · 其他设备的日志，在这台 Mac 上可读',
  'traffic inside the quiet window (06:00–08:00)': '安静窗口（06:00–08:00）内的流量',
  '6 of 635 message and call events, CST': '635 个消息与通话事件里有 6 个，CST',
  'group channels carrying traffic': '有流量的群频道',
  'attached to 304 interactions (46% of the log)': '挂到 304 条交互上（占日志 46%）',
  'What one row holds': '一行里装着什么',
  'There is no column for what was said': '没有任何一列记录说了什么',
  'Every column on an interaction row: rowid · id · domain · type · bundleId · isDonatedBySiri · direction · handlingStatus · startDate · durationSeconds · fields · contentHash · donorStream · biomeEventTimestamp · isLocal · devicePlatform · userDonatorType · sourceStreams · remoteDeviceId. The only per-interaction payload is the ‘fields’ blob, and enumerating its keys finds 3 of them across the whole corpus — 15 rows carry nothing at all. The store does hold 185 Message entities, and 0 of them carry a display name.':
    '一条交互行上的全部列：rowid · id · domain · type · bundleId · isDonatedBySiri · direction · handlingStatus · startDate · durationSeconds · fields · contentHash · donorStream · biomeEventTimestamp · isLocal · devicePlatform · userDonatorType · sourceStreams · remoteDeviceId。唯一逐条的内容载荷是 `fields` 这个 blob，把它的键全枚举出来，整个语料里只有 3 个——还有 15 行什么都没有。存储库里确实有 185 个 Message 实体，其中 0 个带显示名。',
  'rows carrying it': '带该键的行',
  'distinct values': '不同取值',
  'longest value (chars)': '最长取值（字符）',
  'What the log resolves each interaction to': '日志把每条交互解析到了什么',
  'Counterparties arrive as typed entities, most of them carrying a resolved display name. A message body is never one of those types.':
    '通信对象是以带类型的实体形式进来的，大多带着解析出来的显示名。消息正文从来不在这些类型里。',
  'with a display name': '带显示名',
  'Three columns read by measurement, not by enum': '三列靠实测来读，不靠枚举定义',
  'Direction 1 is incoming here — the reverse of INInteractionDirection’s numbering':
    '这里的 direction 1 是「收到」——和 INInteractionDirection 的编号正好相反',
  'Measured, not assumed: an interaction can only carry a ‘sender’ parameter if it came in. Direction 1 carries one on 355 of its 548 rows, pointing at 75 distinct people; direction 2 carries one on 0 rows and instead names recipients on 74. So direction 1 is INCOMING and direction 2 is OUTGOING. INInteractionDirection numbers them differently, but nothing shows this column uses that enum, so it is only a comparison. Every chart on this page is labelled from the measurement.':
    '靠实测，不靠假设：一条交互只有是「收到」的才可能带 `sender` 参数。direction 1 在它的 548 行里有 355 行带这个参数，指向 75 个不同的人；direction 2 一行都没带，而是在 74 行上点名收件人。所以 direction 1 是收到、direction 2 是发出。INInteractionDirection 的编号与此不同，但没有任何证据表明这一列用的是那个枚举，所以那只能作为对照。这一页每张图上的标注都来自实测。',
  'neither (non-communication intents)': '都不是（非通信类意图）',
  'incoming (direction = 1)': '收到（direction = 1）',
  'outgoing (direction = 2)': '发出（direction = 2）',
  'direction value': 'direction 取值',
  'rows carrying a sender': '带发件人的行',
  'rows naming recipients': '点名收件人的行',
  'measured meaning': '实测含义',
  'INInteractionDirection would say': 'INInteractionDirection 会说',
  'The third direction value is not communication at all': '第三个 direction 取值压根不是通信',
  'The 25 rows at direction 0 are device intents, not messages — they are excluded from every rhythm and reciprocity chart here. They are also the only part of the store that reveals what the owner asked a device to do rather than who they spoke to.':
    'direction 0 的那 25 行是设备意图，不是消息——本页所有节律图和往来图都把它们排除在外。它们也是存储库里唯一一部分会暴露「本人让设备做了什么」，而不是「跟谁说了话」的内容。',
  'Call status 4 carries the minutes — INIntentHandlingStatus would read it as “failure”':
    '通话状态 4 才带着通话分钟——INIntentHandlingStatus 会把它读成「失败」',
  'Ranking call statuses by the talk time their rows actually carry puts status 4 on top: 13 of its 13 rows have a non-zero duration, holding 7 min. Read as INIntentHandlingStatus, the connected calls would be filed as “failure”; nothing shows the store uses that enum, so the minutes decide.':
    '按各行实际带的通话时长给通话状态排序，状态 4 排在最前：13 行全部有非零时长，合计 7 分钟。若按 INIntentHandlingStatus 来读，这些接通了的电话会被归进「失败」；没有任何证据表明存储库用的是那个枚举，所以由分钟数说了算。',
  'rows with a duration': '带时长的行',
  'rows with a message entity': '带消息实体的行',
  'INIntentHandlingStatus would say': 'INIntentHandlingStatus 会说',
  'contentHash behaves as a thread key here, not a message hash':
    '这里的 contentHash 作用像会话键，不是消息哈希',
  '661 interactions carry only 326 distinct hash values. 19 of those values recur and the busiest one covers 199 interactions on its own, so it cannot be a per-message digest. Only 4 of the 326 values span more than one (app, domain, direction, participant set) combination, so here it behaves as a conversation key. Counting hashes as messages would undercount the corpus by 51%.':
    '661 条交互只带着 326 个不同哈希值。其中有 19 个值反复出现，最忙的那一个单独就覆盖 199 条交互，所以它不可能是逐条消息的摘要。326 个值里只有 4 个跨了不止一种（应用、域、方向、参与者集合）组合，所以它在这里的作用是会话键。把哈希当成消息来数，会让语料少算 51%。',
  'one interaction': '一条交互',
  'interactions they carry': '它们承载的交互数',
  'The busiest conversations, by thread key alone (top 12 of 326)':
    '最忙的会话，仅凭会话键排列（326 个里的前 12 个）',
  'Built entirely from the thread key, the app and the timestamps — no participant list is needed to see the shape of a conversation, how long it has run, and whether the owner leads or follows in it. The key itself is a signed 64-bit integer and is shown truncated.':
    '完全靠会话键、应用和时间戳就能画出来——不需要参与者名单，也能看出一次会话的形状、已经持续多久，以及本人是在其中主导还是在跟随。键本身是有符号 64 位整数，这里做了截断显示。',
  '2% of these interactions are flagged as donated by Siri': '这些交互里有 2% 被标为由 Siri 贡献',
  'Only 13 of 661 interactions are flagged as donated by Siri (2%), and they are DirectEngagement, MHSceneAutoIntent, INPlayMediaIntent rows rather than messages or calls. Everything else was handed over by the apps themselves, across 8 donation streams. The file is named for the assistant; the corpus belongs to the messengers.':
    '661 条交互里只有 13 条被标为由 Siri 贡献（2%），而且它们是 DirectEngagement、MHSceneAutoIntent、INPlayMediaIntent 这几类，不是消息也不是通话。其余全部由应用自己交出来的，来自 8 条贡献流。这个文件以助手命名，语料其实属于那些通信应用。',
  'donated by an app': '由应用贡献',
  'donated by Siri': '由 Siri 贡献',
  'share of the corpus': '占语料比例',
  'The shape of the year': '这一年的形状',
  'The monthly timeline, and the step in the middle of it': '逐月时间线，以及它中间的那个台阶',
  'The largest month-on-month jump in the series lands at 2026-11: 3 interactions in 2026-10 become 91, a rise of 88 (×30.3). The next chart shows which apps were donating before and after.':
    '整条序列里最大的月度跳变落在 2026-11：2026-10 的 3 条交互变成 91 条，涨了 88 条（×30.3）。下一张图显示台阶前后分别是哪些应用在贡献数据。',
  'The step looks like a capture onset, not a life event': '这个台阶看起来是采集起点，不是生活事件',
  '3 apps have no record at all before 2026-11: com.hpbr.bosszhipin, com.mi.car.mobile, com.alipay.iphoneclient. They account for 17 of that month’s 91 interactions (19%). Over the same boundary the apps that were already donating went from 3 to 74 interactions (×24.7, against ×30.3 for the series as a whole). A step like this is easy to read as something that changed in the owner’s life. Measured, what changed is which apps were donating: the log widened, and the earlier months are an undercount rather than a quiet period.':
    '有 3 个应用在 2026-11 之前完全没有记录：com.hpbr.bosszhipin、com.mi.car.mobile、com.alipay.iphoneclient。它们占了那个月 91 条交互里的 17 条（19%）。跨过同一条界线，本来就在贡献数据的应用从 3 条交互涨到 74 条（×24.7，而整条序列是 ×30.3）。这样的台阶很容易被读成本人的生活出了变化。实测下来，变的是「哪些应用在贡献数据」：日志变宽了，更早的月份是被少算了，而不是那段时间更安静。',
  'apps already donating before the step': '台阶前就在贡献数据的应用',
  'apps whose record begins at the step': '记录从台阶处才开始的应用',
  'from established apps': '来自既有应用',
  'from apps that start at the step': '来自台阶处才开始的应用',
  'Which apps the interactions came from': '这些交互来自哪些应用',
  '350 of 661 interactions (53%) happened in apps whose bundle id is not Apple’s. Each app’s first and last appearance is in the table.':
    '661 条交互里有 350 条（53%）发生在 bundle id 不属于 Apple 的应用里。每个应用的首次与最后一次出现都在表里。',
  'third-party app': '第三方应用',
  'The daily rhythm': '每日节律',
  'Weekday against hour of day — when the log is busy, and when it is quiet':
    '星期几 对 一天中的小时——日志什么时候忙，什么时候静',
  '635 message and call events, placed on a 7×24 grid; 134 of 168 cells are occupied. Hours are the host’s local clock (CST, UTC+08:00), resolved per timestamp so daylight saving is handled rather than smeared. Non-communication intents are excluded.':
    '635 个消息与通话事件，放到 7×24 的格子上；168 个格子里有 134 个有内容。小时用的是这台主机的本地时钟（CST，UTC+08:00），逐个时间戳换算，所以夏令时是被处理掉的，而不是被抹平。非通信类意图已排除。',
  "The hours the log goes quiet, by iKnow's heuristic": '日志安静下来的那几个小时，按 iKnow 的启发式判定',
  'Hours carrying less than 25% of an even spread form one unbroken run of 2 hours, 06:00 to 08:00 CST. 6 of 635 events fall inside it (0.94%). The window is derived from the distribution by iKnow, not by the store. The log does not say why these hours are quiet, but a run like this might be used to infer when you sleep.':
    '承载量不足均匀分布 25% 的小时，连成了一段不间断的 2 小时，CST 06:00 到 08:00。635 个事件里有 6 个落在里面（0.94%）。这个窗口是 iKnow 从分布里推出来的，不是存储库给的。日志不解释这几个小时为什么安静，但这样一段连续区间可能被用来推断你什么时候睡觉。',
  'inside the quiet window': '落在安静窗口内',
  'Ranked correspondents (top 24 of 82)': '通信对象排名（82 个里的前 24 个）',
  'Identities are grouped by display name, so one human who appears under more than one identity is counted once; 82 groups remain, 24 of them named. No counterparty in this store resolves to the graph owner, so no self-row had to be removed.':
    '身份按显示名归组，所以同一个以多个身份出现的人只算一次；最后剩 82 组，其中 24 组有名字。这个存储库里没有任何通信对象解析到图谱主人，所以不需要删掉「自己」那一行。',
  'Who chases whom (top 24 of 29 with real history)': '谁在追谁（29 个有真实历史的里前 24 个）',
  'Share of each exchange the owner sent, sorted. Half is the balance point and the two colours split the list at it: above it are the relationships the owner drives, below it the ones that arrive unbidden — broadcast channels and bots sit at the bottom. 3 of the 24 shown lean outbound. Only counterparties with at least 2 interactions (the median volume) are eligible, so a single stray ping cannot look like a one-sided relationship.':
    '本人发出的占比，排序展示。一半是平衡点，两种颜色在这里把名单分开：上面的关系由本人推动，下面的则是不请自来——广播频道和机器人都在最底部。展示的 24 个里有 3 个偏向外发。只有至少 2 条交互（也就是中位数量）的通信对象才入选，这样一条偶然的招呼不会被看成单方面关系。',
  'the owner sends more than they receive': '本人发得比收得多',
  'the counterparty sends more': '对方发得更多',
  'share the owner sent': '本人发出的占比',
  'Who is contacted inside the quiet window (3 of 29 with real history)':
    '谁会在安静窗口里被联系（29 个有真实历史的里有 3 个）',
  'Only 3 counterparties are ever contacted between 06:00 and 08:00 CST at all — which is what makes the list interesting. The bar is the share of that relationship falling inside the hours the corpus itself marks as quiet. Off-hours contact is a proxy for intimacy or urgency that no stated relationship field in this bundle carries, and it is visible here without a word of content. Eligibility is the same median-volume floor of 2 interactions.':
    '只有 3 个通信对象在 CST 06:00 到 08:00 之间被联系过——名单之所以有意思就在这里。柱子是这段关系里落在「语料自己标为安静」的那些小时中的占比。非正常时段的联系是亲密或紧急的替代指标，本数据包里没有任何写明的字段能承载这件事，而它在这里不靠一个字的内容就显现出来了。入选门槛同样是 2 条交互的中位数量。',
  'Gone quiet (top 20 of 29 with real history)': '已经安静了（29 个有真实历史的里前 20 个）',
  'Days since the last recorded contact, measured against the last timestamp in the corpus (2026-12-28) rather than against today, so these numbers do not drift. The log covers a limited window: a counterparty can look dormant because the relationship ended, or simply because their history aged out of the window. The chart cannot tell those apart.':
    '距最后一次记录的接触有几天，基准是语料里最后一个时间戳（2026-12-28），而不是今天，所以这些数字不会随时间漂移。日志只覆盖一个有限的窗口：一个通信对象看起来沉寂，可能是关系结束了，也可能只是它的历史掉出了窗口。这张图区分不了这两种情况。',
  'lifetime interactions': '全部交互',
  'Calls per month': '每月通话',
  '13 calls in the window, 8 placed and 5 received. Direction here uses the measured meaning, not the enum.':
    '窗口里 13 通电话，8 通打出、5 通收到。这里的「方向」用的是实测含义，不是枚举定义。',
  'Talk time per month': '每月通话时长',
  '7 min of connected conversation in total, longest single call 1.1 minutes, mean connected call 0.5 minutes. Unconnected attempts carry a zero duration and are excluded from the mean, or it collapses.':
    '接通通话合计 7 分钟，单次最长 1.1 分钟，平均每次接通 0.5 分钟。没接通的尝试时长为零，已从均值里排除，否则均值会被拉垮。',
  'connected calls': '已接通通话',
  'Connection rate': '接通率',
  '13 of 13 calls carry a non-zero duration (100%). The remainder were never answered — and an unanswered call is still a recorded attempt, with a counterparty, a timestamp and a direction attached.':
    '13 通电话全部（13/13）带非零时长（100%）。其余从未被接听——而一次没接的电话仍然是一条被记录的尝试，带着通信对象、时间戳和方向。',
  'calls that actually connected': '真正接通的电话',
  'never connected': '从未接通',
  'mean connected call (minutes)': '平均接通时长（分钟）',
  'longest call (minutes)': '最长通话（分钟）',
  'Voice contacts, ranked by minutes (3 people)': '语音联系人，按时长排序（3 人）',
  'A far shorter list than the messaging ranking: only 3 of the 82 counterparties in the log are ever spoken to. The top line holds 40% of all talk time across 5 calls. 0 calls name more than one participant and are counted against each of them, so these rows sum to slightly more than the 13 calls behind them.':
    '这份名单比消息排名短得多：日志里 82 个通信对象只有 3 个被真正说过话。最上面那一行占了全部通话时长的 40%，分布在 5 通电话里。有 0 通电话点名了不止一个参与者，并被分别计入每个人，所以这些行的合计会略多于背后的 13 通电话。',
  'all interactions': '全部交互',
  'Group channels': '群频道',
  'Group channels by traffic (top 18 of 21)': '群频道按流量排（21 个里的前 18 个）',
  '304 interactions name a group channel (46% of the log).': '304 条交互点名了群频道（占日志 46%）。',
  'The absence of content is not the protection it sounds like': '没有内容，并不等于听起来的保护',
  'Filtering this log to one app and one counterparty is a two-column query over 661 rows, and it returns the fact that a named person and the owner correspond privately, repeatedly, on a specific private messenger, with dates and a rhythm. For anyone whose associations are the sensitive thing — a source, a clinician, a lawyer, a recruiter — the existence of the correspondence is the secret, and this file discloses it in full without holding one word of it.':
    '把这份日志筛到「一个应用 + 一个通信对象」，就是对 661 行做一次两列查询，而它返回的事实是：某个有名有姓的人与本人通过某个具体的私密通信应用私下、反复地联系着，还带着日期和节律。对于「交往对象本身就是敏感信息」的人来说——线人、医生、律师、猎头——这段通信的存在本身就是秘密，而这个文件一个字都没存，却把它完整地泄露了。',
  'What this page deliberately does not claim': '这一页特意不去声称的东西',
  'Publishing the limits beside the findings is what makes the findings credible.':
    '把局限和结论一起摆出来，结论才可信。',
  '340 of the 661 rows name one of 2 other devices, and the rest name none across 8 streams, and only 15 app bundles ever appear. Anything the owner does on another device, or in an app that never donates, is simply absent: this is the whole of what the file saw, not the whole of their communication.':
    '661 行里有 340 行点名了 2 台其他设备中的一个，其余在 8 条流里都没点名，而且一共只出现过 15 个应用 bundle。本人在其他设备上、或者在不贡献数据的应用里做的一切，干脆就不在里面：这里只是这个文件看到的全部，不是他通信的全部。',
  '58 of 82 counterparty groups carry no display name and appear here as opaque identities; they are still fully rankable by volume and timing.':
    '82 组通信对象里有 58 组不带显示名，在这里以不透明身份出现；它们依然能按数量和时点完整排名。',
  'The window is rolling, not historical: 2026-02-15 to 2026-12-28. A relationship that ended before it opened leaves no trace at all, so silence in this store is not evidence of silence in life.':
    '这个窗口是滚动的，不是全历史的：2026-02-15 到 2026-12-28。在窗口打开之前就结束的关系一点痕迹都留不下，所以这个存储库里的沉默不能证明生活里的沉默。',
  'Hours are resolved in the host’s zone (CST, UTC+08:00). Read on a machine in another zone, every clock statement on this page shifts with it — the underlying timestamps do not.':
    '小时按主机所在时区（CST，UTC+08:00）换算。换到别的时区的机器上看，这一页每一句和钟点有关的说法都会跟着平移——底下的时间戳不会。',
};
