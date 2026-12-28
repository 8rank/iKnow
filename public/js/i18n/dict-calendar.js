/* dict-calendar.js — 日历（前瞻层，calendar.js）。 */

export default {
  'The forward-looking layer': '前瞻层',
  'Your graph holds your meetings, including the ones still ahead: when, where, and who is invited':
    '你的图谱里存着你的会议，包括还没发生的：什么时候、在哪、谁被邀请',
  'For each meeting it keeps the time, the place, the people invited and the dial-in number. Many of those meetings include other people, who may not know this is kept.':
    '每个会议它都留下时间、地点、被邀请的人和拨入号码。其中很多会议牵涉到别人，而他们可能不知道这些被保存了下来。',
  'appointments in this copy that had not happened yet when it was taken':
    '这份快照里在它被取走时还没发生的日程',
  "12 distinct events across 4 days, running out to 2027-01-05, naming 0 people besides the owner. The line is the store's own last write, 2026-12-28 01:00:32 UTC; the nearest event-date sits 23 h from it, so no timezone reconciliation moves anything across it.":
    '4 天里 12 个不同日程，最远到 2027-01-05，除本人外点名了 0 个人。那条线是存储库自己最后一次写入的时间，2026-12-28 01:00:32 UTC；最近的日程日期距它 23 小时，所以任何时区对齐都不会把东西挪过这条线。',
  'characters of meeting prose': '会议文字字符数',
  "0 descriptions · 0.0% of the graph's readable text, 0.0% of every object it stores":
    '0 条描述 · 占图谱可读文字的 0.0%，占它存储的每个对象的 0.0%',
  'events carrying a way to join': '带加入方式的日程',
  '0 links in total · 0 distinct dial-in bridges across 0 country codes':
    '共 0 条链接 · 跨 0 个国家码共 0 个不同拨入桥',
  'people named on these invitations': '这些邀请上点名的人',
  '0 invitation statements over 0 events, the owner excluded from the count; 0 people ever organise one':
    '0 条邀请陈述，分布在 0 个日程上，计数不含本人；有 0 个人组织过其中一个',
  'events with a booking type': '带预订类型的日程',
  '0 kinds, including 0 flight legs with carrier, number and both airports':
    '0 种，其中包含 0 段航程带承运方、航班号和两端机场',
  'Everything still ahead, hour by hour': '还没发生的一切，按小时排',
  'One row per scheduled occurrence, so a weekly meeting appears once per week. Bar length is the number of people on the invitation; 12 of the 12 carry no attendee list at all and draw as nothing. 0 carry a join link or dial-in. Times are the local wall clock the store recorded; every date facet in this layer carries the same timezone (Asia/Shanghai). Hover a bar for its title, or open the table for the attendee list.':
    '每个预定发生各占一行，所以每周例会一周出现一次。柱子长度是被邀请的人数；12 个里有 12 个完全不带参与者名单，于是画不出任何东西。有 0 个带加入链接或拨入号码。时间是存储库记下的本地墙钟时间；这一层每个日期分面都带同一个时区（Asia/Shanghai）。把鼠标停在柱子上看标题，或打开表格看参与者名单。',
  'expected in the room': '预计到场',
  'The hours somebody could count on': '别人能指望你在场的那些小时',
  'All 64 timed occurrences in the layer, over 2026-12-19 to 2027-01-05. The 18 all-day entries are excluded rather than filed under midnight. The busiest hour is 02:00 with 44.':
    '这一层全部 64 个有时刻的发生，跨 2026-12-19 至 2027-01-05。18 条全天条目被排除，而不是被归到午夜。最忙的小时是 02:00，有 44 个。',
  'Thu carries 66 of 82 occurrences. Weekends hold 1.': '周四承载了 82 个发生里的 66 个。周末只有 1 个。',
  'How long they hold you': '它们占你多久',
  'Median 0 min, shortest 0 min, longest 12 min. Top 8 lengths of 9 distinct; the rest are folded into one row.':
    '中位 0 分钟，最短 0 分钟，最长 12 分钟。9 个不同时长里取前 8 个；其余折成一行。',
  'One ingest writes into this layer': '有一个采集来源写入这一层',
  'One ingest writes into this layer.': '有一个采集来源写入这一层。',
  'invitation statements': '邀请陈述',
  'characters of description': '描述字符数',
  'events carrying a join link': '带加入链接的日程',
  'with attendees': '带参与者',
  'with a description': '带描述',
  'description chars': '描述字符',
  'with a join link': '带加入链接',
  'Which fields hold the most text': '哪些字段装的文字最多',
  'Characters per field across both graph layers, top 12 of 37. Descriptions hold free text. Most of the characters under the identifier and same-as fields are tokens and IDs, not words. This page never shows the description text, only its size.':
    '两层图谱里各字段的字符数，37 个里前 12 个。描述里是自由文本。标识符和 same-as 类字段里绝大多数字符是令牌和 ID，不是词。这一页从不显示描述正文，只显示它的大小。',
  'The share depends entirely on the denominator': '这个比例完全取决于分母',
  'The same — characters, divided three ways: against every object in both layers (177,975), against that minus entity references and serialised dates (144,609), and against readable text only — references, ontology codes, opaque tokens and dates all removed (72,469). The share moves with the denominator, so a figure for it means nothing without one; the most cautious reading is the smallest bar.':
    '同一批字符，除以三种分母：两层里每个对象（177,975）、再减去实体引用和序列化日期（144,609）、以及只算可读文字——引用、本体编码、不透明令牌和日期全部剔除（72,469）。比例随分母而变，所以脱离分母说一个数字毫无意义；最保守的读法是最短的那根柱子。',
  'of every object stored': '占存储的每个对象',
  'of everything but references and dates': '占「除引用与日期外的一切」',
  'of readable text only': '只占可读文字',
  'description share': '描述占比',
  'How long a meeting description runs': '一段会议描述有多长',
  '0 descriptions in 0 buckets of 0 characters. Median 0, mean 0, shortest —, longest — — long enough to be an agenda, a dial-in block and a set of notes.':
    '0 条描述，分在 0 个字符区间里。中位 0，均值 0，最短 —，最长 — ——长得足以放下议程、拨入信息和一堆笔记。',
  'length (characters)': '长度（字符）',
  'Who sent the invitations': '邀请是谁发的',
  'iKnow can see who sent each invitation, not who wrote its text. 0 of the 0 events with a description were sent by someone other than you (0 different senders), with 0 characters; you sent 0, with 0. So 0.0% of the description text came in invitations from other people.':
    'iKnow 能看到每个邀请是谁发的，看不到文字是谁写的。带描述的 0 个日程里，有 0 个不是你发的（0 个不同发件人），共 0 个字符；你发了 0 个，共 0 个。所以描述文字里有 0.0% 是从别人发来的邀请里进来的。',
  'share of characters': '字符占比',
  'Month by month, and which ingest was awake': '逐月看，以及哪个采集源是醒着的',
  '2 months of real meeting dates, 2026-12 to 2027-01, taken from the start-time objects rather than from when the triples were written. The two can be far apart, and bucketing on the write timestamp draws a calendar that does not exist.':
    '2 个月的真实会议日期，2026-12 到 2027-01，取自开始时间对象，而不是三元组被写入的时刻。这两者可能差很远，按写入时间分桶会画出一张并不存在的日历。',
  "Only 0 of the layer's 82 events carry an attendee list at all; the remaining 82 record no participants. Largest recorded invitation: 0 people.":
    '这一层 82 个日程里只有 0 个带参与者名单；其余 82 个没记录任何参与者。记录到的最大邀请：0 人。',
  'people on the invitation': '邀请上的人数',
  'The people who share your week': '与你共度这一周的人',
  'Ranked by events invited to. You are on 0 of the 0, so you are left out of the ranking. Showing the top 0 of 0; the table lists them all. People without a name in the graph appear as the address on the invitation.':
    '按受邀日程数排序。你在 0 个中的 0 个里，所以被排除在排名之外。展示 0 个里的前 0 个；表里是全的。图谱里没有名字的人以邀请上的地址出现。',
  'events invited to': '受邀日程',
  'invitations sent': '发出的邀请',
  'distinct co-invitees': '不同共同受邀人',
  'And the people who set the time': '以及定时间的人',
  '0 people organise the 0 events that record an organiser.':
    '记录了组织者的 0 个日程，由 0 个人组织。',
  'Affiliation, without naming anybody': '归属关系，不点任何人的名',
  'Mail domains of everyone on these invitations, ranked by events, owner excluded. 0 distinct domains; the top 0 are drawn and the rest folded into one bar. A company domain can name an employer without naming a person. 0 of these domains never appear as an invitee or organiser; those may be systems mailing you rather than people.':
    '这些邀请上每个人的邮箱域名，按日程数排序，不含本人。0 个不同域名；画出前 0 个，其余折成一根柱子。一个公司域名可以在不点出任何人的情况下点出雇主。其中有 0 个域名从未作为受邀人或组织者出现；那些可能只是给你发邮件的系统，而不是人。',
  'ever in the room': '至少到场过',
  'What the location field holds': '地点字段里装着什么',
  '0 different locations across 0 events. 0 contain a link. 0 have no link, and iKnow counts those as places; the chart below ranks them. The graph also holds 0 place entities for these events, and 0 of the 3 places in the whole graph have a name.':
    '0 个日程里有 0 个不同地点。0 个含链接。0 个不含链接，iKnow 把那些算作地点；下面那张图给它们排名。图谱里还为这些日程持有 0 个地点实体，而整张图谱 3 个地点里只有 0 个有名字。',
  'The 0 labels that name a place, ranked by events (showing 0):':
    '0 个点名了地点的标签，按日程数排序（展示 0 个）：',
  'location label': '地点标签',
  'Ways into the meeting': '进会议的路子',
  "0 join links over 0 events. Dial-in numbers are carried by the virtual-conference field (). Checked rather than claimed: the 0 distinct dial-in numbers were compared digit-for-digit against 2,179 phone handles drawn from the messages store, the graph's own contact handles and every address book in the bundle, and matched 0. None of them matches a person's number here.":
    '0 个日程上有 0 条加入链接。拨入号码由虚拟会议字段承载（）。查过才敢说：那 0 个不同拨入号码逐位对比了从消息存储库、图谱自己的联系方式以及数据包里每本通讯录里抽出的 2,179 个电话联系方式，命中 0 个。这里没有任何一个能对到某个人的号码。',
  'Dial-in bridges by country code — the conference vendors, and roughly where the meetings are hosted:':
    '按国家码排的拨入桥——会议服务商，以及大致在哪儿开会：',
  'checked against': '对照了',
  'handles in the pool': '号码池里的联系方式',
  'dial-in numbers matched': '匹配上的拨入号码',
  'messages handles': '消息库联系方式',
  'graph phone handles': '图谱电话联系方式',
  'address book numbers': '通讯录号码',
  'Events with a booking type': '带预订类型的日程',
  "0 events carry a booking type, across 0 kinds. The graph does not record which app or service found them. Their descriptions are shorter: a median of — characters, against — for a meeting. 0 of the layer's 82 entities are typed as event rather than as events; the table lists their carrier, flight number and airports where the graph has them.":
    '0 个日程带预订类型，跨 0 种。图谱不记录它们是哪个应用或服务找来的。它们的描述更短：中位 — 个字符，而普通会议是 —。这一层 82 个实体里有 0 个被标为「事件」而不是「日程」；图里有的，表里列出承运方、航班号和机场。',
  'The calendar database on this Mac, next to the graph': '这台 Mac 上的日历数据库，就在图谱旁边',
  "The calendar database on this machine holds 934 event definitions running 1980-01-01 to 2076-11-15, with 20,228 characters of description over 345 of them, 4 participant rows and 7 identities across 5 mail domains. The graph's EventKit references match it 20 of 20 times, with 0 ambiguous. iKnow finds none of the graph's other population in that database. Forward of the capture line the source store holds 371 expanded occurrences reaching 2028-12-24, against the 12 the graph knows about. Nothing here is a subset claim: the two are charted separately because they are two different corpora that overlap on one population.":
    '这台机器上的日历数据库有 934 个日程定义，跨 1980-01-01 至 2076-11-15，其中 345 个带共 20,228 个字符的描述，4 行参与者、7 个身份分属 5 个邮箱域名。图谱的 EventKit 引用与它 20 次对中 20 次，0 次有歧义。图谱里其余那批人，iKnow 在这个数据库里一个都没找到。跨过采集界线之后，源存储库还有 371 个展开的发生，最远到 2028-12-24，而图谱只知道 12 个。这里没有任何「子集」的声称：两者分开画，因为它们是两份不同的语料，只是在一批人上重叠。',
  'calendar events': '日历日程',
  'in the graph layer': '在图谱层里',
  'in the calendar database': '在日历数据库里',
  'graph calendar layer': '图谱日历层',
  'calendar database': '日历数据库',
  'events with a description': '带描述的日程',
  'forward of the capture line': '采集界线之后',
  '257 definitions · 371 occurrences': '257 个定义 · 371 个发生',
  'What this page deliberately does not show': '这一页特意不去展示的东西',
  'This page shows counts, lengths and shares, never the text itself. 0 of these 0 descriptions came from someone other than you, and the people named in them may not know their agendas, dial-ins or notes are kept on this Mac.':
    '这一页只给数量、长度和占比，从不显示正文本身。这 0 条描述里有 0 条是别人写的，而那些被点名的人可能不知道自己的议程、拨入号码或笔记被留在了这台 Mac 上。',
};
