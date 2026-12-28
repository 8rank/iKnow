/* dict-retractions.js — 撤回档案（retractions.js）。 */

export default {
  'Retained retractions': '保留下来的撤回记录',
  'When the graph withdraws a fact, the row is not deleted — it moves to a table with no primary key, until a prune removes it':
    '图谱撤回一条事实时，那一行并没有被删除——它会被移进一张没有主键的表，直到某次清理把它扫掉',
  'When the graph stops asserting a fact, it moves the row to an expired table, with the confidence and sources it had. Rows stay there until a prune removes them. This page sorts them by what the live graph still holds.':
    '当图谱不再主张某条事实时，它会把该行移入一张过期表，连同它当时带着的置信度和来源。这些行会一直留在那里，直到某次清理把它们扫掉。这一页按「活图谱如今还持有什么」给它们分类。',
  'No withdrawn row was a link': '被撤回的行里没有一条是连线',
  'The archive holds 73 withdrawn rows and none of them was a link between two entities that the live graph no longer holds, so there is nothing to draw over it.':
    '这份档案里有 73 条被撤回的行，其中没有一条是活图谱已不再持有的两个实体之间的连线，所以没有什么可以在它上面画。',
  'of the 73 retained retraction rows describe something that is gone from the live graph':
    '在这 73 条保留下来的撤回记录里，占的那部分描述的东西已经从活图谱消失了',
  'The other 0 share a subject and a field with a live row; 0 of those also have the same value. Those look like rewrites rather than removals. What is gone from the live graph sits on 10 entities, 8 typed software, 2 typed calendar event.':
    '另外 0 条与某个活行共享同一个主体和同一个字段；其中 0 条连值也相同。这些更像是改写而不是删除。真正从活图谱消失的东西，落在 10 个实体上：8 个标为软件，2 个标为日历日程。',
  'same value still live': '值相同，且仍活着',
  'not one row — a live row has the same subject, field and value':
    '一行都没有——存在主体、字段、值都相同的活行',
  'not one row — the entity still has this field, with a different value':
    '一行都没有——实体还有这个字段，但值不同',
  'field dropped, entity kept': '字段已删，实体仍在',
  'not one row — the entity is still live but no longer has this field':
    '一行都没有——实体还活着，但已经没有这个字段',
  'gone with the entity': '随实体一起消失',
  '100% of the archive · the subject has no row left in the live graph':
    '档案的 100% · 该主体在活图谱里一行都不剩',
  'How each expired row was sorted': '每条过期行是怎么归类的',
  'An expired row is not necessarily a fact anyone deleted. Each one was checked against the live graph: 0 have a live row with the same subject, field and value; 0 belong to entities that still have the field, with a different value; 0 belong to entities that are still live but no longer have the field; and 73 belong to subjects with no row left in the live graph (100% of the total).':
    '过期行不一定是谁删掉的事实。每一行都拿去和活图谱核对过：0 条存在主体、字段、值都相同的活行；0 条所属的实体还在、字段也还在，但值变了；0 条所属的实体还活着，只是已经不再有这个字段；还有 73 条所属的主体在活图谱里一行都不剩（占总数的 100%）。',
  'The archive is a window, not a history': '这份档案是一扇窗口，不是一部历史',
  'expiredTriplesPruneTimestamp in graph_state reads 2026-12-26 01:00:32 UTC. The earliest surviving retraction was written 23.4 hours later, at 2026-12-27 00:24:33 UTC — everything retracted before the prune was discarded, and nothing on this page can speak for it. The whole archive spans 24.6 hours and arrived in exactly 2 distinct seconds of writing: every one of the 73 rows carries its own sub-second timestamp (73 distinct values), but they collapse into 2 moments. The timestamp column records when the graph withdrew the fact, not when the fact stopped being true, so there is no retraction timeline to draw here. For scale: the live stable layer was built from scratch on 2024-10-18 and has been accumulating ever since.':
    'graph_state 里的 expiredTriplesPruneTimestamp 读数是 2026-12-26 01:00:32 UTC。现存最早的一条撤回记录写在 23.4 小时之后，即 2026-12-27 00:24:33 UTC——清理之前撤回的内容都被丢掉了，这一页对它们无话可说。整份档案跨度 24.6 小时，恰好只落在 2 个不同的写入秒里：73 行每一行都带自己的亚秒级时间戳（73 个不同取值），但它们最终只收拢成 2 个时刻。时间戳记的是图谱撤回事实的时刻，而不是事实不再成立的那一刻，所以这里没有一条撤回时间线可画。参考规模：活的稳定层建于 2024-10-18，此后一直在累积。',
  'calendar entries, people, places and things': '日历条目、人物、地点与事物',
  'people, places and things': '人物、地点与事物',
  'What "expired" turned out to mean': '「过期」到底意味着什么',
  'All 73 retained rows, classified against the live layer they were withdrawn from. same value still live: a live row has the same subject, field and value · other value live: the entity still has this field, with a different value · field dropped, entity kept: the entity is still live but no longer has this field · gone with the entity: the subject has no row left in the live graph.':
    '全部 73 条保留行，按它们被撤回时所处的活层逐一归类。值相同且仍活着：存在主体、字段、值都相同的活行 · 值已不同：实体还有这个字段，但值变了 · 字段已删实体仍在：实体还活着，但已经没有这个字段 · 随实体消失：该主体在活图谱里一行都不剩。',
  'a live row has the same subject, field and value': '存在主体、字段、值都相同的活行',
  'the entity still has this field, with a different value': '实体还有这个字段，但值不同',
  'the entity is still live but no longer has this field': '实体还活着，但已经没有这个字段',
  'the subject has no row left in the live graph': '该主体在活图谱里一行都不剩',
  'Retained retractions by layer and predicate': '保留的撤回记录，按层和谓词',
  'expired_stable_graph holds 33 rows over 8 entities and 5 predicates (0 reified statements, 33 plain attributes), against 7,473 live rows; expired_event_graph holds 40 rows over 2 entities and 6 predicates (8 reified statements, 8 plain attributes), against 998 live rows. Neither expired table declares a primary key — only indexes. That is the structural proof that withdrawal here is an append: there is no row to overwrite and no uniqueness to violate. Bars show every predicate in the archive; the table adds the fate split for each.':
    'expired_stable_graph 有 33 行，落在 8 个实体、5 个谓词上（0 条具体化陈述、33 条普通属性），对应 7,473 条活行；expired_event_graph 有 40 行，落在 2 个实体、6 个谓词上（8 条具体化陈述、8 条普通属性），对应 998 条活行。两张过期表都没有声明主键——只有索引。这就是结构上的证据：这里的撤回是一次追加，既没有行可以被覆盖，也没有唯一性可以被违反。柱状图覆盖档案里的每个谓词；表格再为每个谓词补上命运拆分。',
  'is a (calendar entries)': '属于（日历条目）',
  'same as (calendar entries)': '同一（日历条目）',
  'name (calendar entries)': '名称（日历条目）',
  'is a, identifier type, identifier id': '属于、标识符类型、标识符 id',
  'is a, start time, end time, imputed end time, imputed occurrence date, imputed start time, occurrence date':
    '属于、开始时间、结束时间、推算结束时间、推算发生日期、推算开始时间、发生日期',
  'Where the loss is concentrated': '损失集中在哪儿',
  'The same 11 predicates, split by what happened to each row. Sequential shading: darker is more rows. 11 of the 11 predicates are pure loss — every expired row of them belongs to a subject with no live row — 0 mix churn with loss, and 0 lost nothing at all. Largest pure loss: identifier, 18 rows on 2 entities.':
    '同样的 11 个谓词，按每一行的下落来拆分。同色系深浅表示数量：越深行数越多。11 个谓词全是纯损失——它们的每条过期行都落在没有活行的主体上——0 个混着改写和损失，0 个什么都没丢。最大的纯损失：标识符，18 行落在 2 个实体上。',
  'is a (people, places and things)': '属于（人物、地点与事物）',
  'name (people, places and things)': '名称（人物、地点与事物）',
  'Did the entity survive its own retraction?': '实体在它自己的撤回里活下来了吗？',
  'Entities touched by a retraction, by whether anything of them is left. 8 people, places and things: 0 still live, 8 gone · 2 calendar entries: 0 still live, 2 gone. The gone ones account for 73 rows that no longer appear in the live graph. Some of that information may still be in other stores, such as Calendar.':
    '被撤回牵连过的实体，按「还剩多少」分类。8 个「人物、地点与事物」：0 个仍活着，8 个已消失 · 2 个日历条目：0 个仍活着，2 个已消失。已消失的那部分对应 73 条不再出现在活图谱里的行。其中一些信息可能还留在别的存储库里，比如日历。',
  'entity gone from the live graph': '实体已从活图谱消失',
  'calendar entries · edited': '日历条目 · 已改写',
  'calendar entries · gone': '日历条目 · 已消失',
  'entities in the archive': '档案里的实体',
  'rows on live entities': '落在活实体上的行',
  'rows on gone entities': '落在已消失实体上的行',
  'Every expired row keeps its confidence and its sources': '每条过期行都保留着它的置信度和来源',
  '0 of 73 rows had their confidence cleared on retraction and 0 lost their sources; 10 distinct source records are still named on these rows. The kept score takes only 1 values here (0.8), and 0 of the 2 ingest sources carry more than one. The live layers carry 6 distinct values, the highest of them 1.00. Where an expired row matches a live row, the two confidences differ on 0 rows.':
    '73 行里有 0 行在撤回时被清掉置信度，0 行丢了来源；这些行上仍写明 10 条不同的来源记录。保留下来的分数在这里只取 1 种值（0.8），2 路采集来源里有 0 路带不止一种值。活层有 6 种不同取值，最高的是 1.00。当一条过期行和某条活行对上时，两边的置信度在 0 行上不同。',
  'Calendar (EventKit)': '日历（EventKit）',
  'confidence values retained': '保留下来的置信度取值',
  'The retracted "same as" links': '被撤回的「same as」连线',
  '10 withdrawn rows on PS102 "same as", the predicate that binds a graph entity to a record in another store. They cover 10 distinct records across 10 entities. By namespace: lsBundleRecord: 8, ekEvent: 2; 0 point at another entity in this graph, and none at cnContact, literal, phPerson, faFamilyCircle, all of which the live layers do use for this same predicate. Each bar is one record; its height is the number of entities the graph unbound from it in the same write.':
    'PS102 的「same as」上有 10 条被撤回的行，这个谓词把图谱实体绑到另一个存储库的记录上。它们覆盖 10 条不同的记录、横跨 10 个实体。按命名空间：lsBundleRecord 8 条、ekEvent 2 条；0 条指向图谱里的另一个实体，也没有一条指向 cnContact、literal、phPerson、faFamilyCircle，而活层在这个谓词上这四个都用。每根柱子是一条记录；高度是图谱在同一次写入中从它上解绑的实体数。',
  'every unbound entity is gone from the live graph': '解绑的实体全部已从活图谱消失',
  'at least one unbound entity survives': '至少有一个解绑实体还在',
  'record the link pointed at': '连线指向的那条记录',
  'still bound to anything live': '仍绑着什么活的东西',
  'an EventKit event — a base64 token': '一个 EventKit 日程——base64 令牌',
  'an installed app — base64(sha256(bundle id))': '一个已安装应用——base64(sha256(bundle id))',
  'Where "same as" points, live and retracted': '「same as」指向哪里：活的和已撤回的',
  'The live layers use this predicate across 6 namespaces — contact cards, face clusters, installed apps, calendar records. The retracted set uses 2; the table compares them.':
    '活层在这个谓词上用了 6 个命名空间——通讯录卡片、人脸簇、已安装应用、日历记录。撤回集只用了 2 个；表格把两者并列比较。',
  'a Contacts record — resolves to ZABCDRECORD': '一条通讯录记录——解析到 ZABCDRECORD',
  'a Photos face cluster — plaintext <UUID>/L0/nnn': '一个照片人脸簇——明文 <UUID>/L0/nnn',
  'a Family Sharing circle (opaque)': '一个家人共享圈（不透明）',
  'The entities that went, and everything still readable about them': '已经消失的实体，以及关于它们还能读到的一切',
  '10 entities have no row left in any live layer: 8 typed software, 2 typed calendar event. Between them they hold 73 rows, of which 10 carry a name or title, 0 name a participant, 0 hold free text, 0 hold a meeting link and 0 hold a dial-in number with its passcode. The participant links resolve to 0 distinct people, 0 of whom are still named entities in the live graph. Every row in this table is listed — nothing is capped.':
    '10 个实体在任何一个活层里都不剩行了：8 个标为软件，2 个标为日历日程。它们合计持有 73 行，其中 10 行带名字或标题，0 行点出参与者，0 行含自由文本，0 行含会议链接，0 行含带密码的拨入号码。参与者连线解析出 0 个不同的人，其中 0 个在活图谱里还是有名实体。表格里每一行都列出来了——没有截断。',
  'What this page will not claim': '这一页不会声称的东西',
  'Withdrawing a fact adds a row to an expired table, and neither expired table has a primary key. That does not mean everything ever deleted is still in this file: 23.4 hours before the oldest row left, a prune discarded whatever came before, and 0% of what is left shares a subject and a field with a live row. What the graph withdraws is kept, with its confidence and sources, until the next prune. Right now that includes 10 entities that no longer appear in the live graph.':
    '撤回一条事实就是往过期表里加一行，而两张过期表都没有主键。但这不代表曾经删掉的东西都还留在这个文件里：在最早那条行离开之前的 23.4 小时，一次清理把之前的内容都丢了；剩下这部分的 0% 与任何活行共享主体和字段。图谱撤回的东西会被保留，连同它的置信度和来源，直到下一次清理。眼下这其中就包括 10 个不再出现在活图谱里的实体。',
  'Every figure on this page is computed from expired_stable_graph and expired_event_graph at request time and checked against stable_graph and event_graph before it is counted.':
    '这一页上的每个数字都是请求时从 expired_stable_graph 和 expired_event_graph 算出来的，并且在计入之前都对着 stable_graph 和 event_graph 核对过。',
};
