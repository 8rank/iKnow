/* dict-certainty.js — 置信度与来源（certainty.js）。 */

export default {
  'Guessed or given': '猜的还是给的',
  'Confidence and provenance': '置信度与出处',
  'Facts copied into your Mac and facts it inferred sit in the same table, in the same shape':
    '被复制进你 Mac 的事实，和它自己推出来的事实，躺在同一张表里，形状也一样',
  "Every row carries a confidence score and a source bitmask. This page shows how the score is spread, decodes the bitmask into ingest sources (iKnow's decode), and lists what sits at the top score.":
    '每一行都带一个置信度分数和一个来源位掩码。这一页展示分数怎么分布、把位掩码解码成采集来源（iKnow 的解法），并列出站在最高分上的那些内容。',
  'of 8,471 live facts are stored below a confidence of 1.0': '8,471 条活事实里，存在置信度低于 1.0 的有',
  '5,217 live facts (62%) carry the highest score the store uses; the rest sit below it, in the same columns. A lower score does not by itself mean a fact was inferred.':
    '5,217 条活事实（62%）带着这个存储库用的最高分；其余的就在同一批列里，分数更低。分数低本身并不代表这条事实是推断出来的。',
  'at a confidence of 1.0': '置信度 1.0 上',
  '62% of the live store': '活存储库的 62%',
  '38% of the live store': '活存储库的 38%',
  'distinct confidence values': '不同置信度取值',
  'the whole scale the store actually uses, across 8,471 rows':
    '这个存储库实际用到的整个刻度范围，覆盖 8,471 行',
  'predicates found on both sides of the line': '在分界线两侧都出现的谓词',
  'of 33 in the person graph — with rows at the top score and rows below it':
    '人物图谱共 33 个——既有站在最高分的行，也有在下面的行',
  'ingest bits seen in the data': '数据中出现过的采集位',
  '5 more ingests ran and wrote nothing': '另有 5 路采集跑了但什么都没写',
  'Every confidence value in the person graph, at the resolution it is stored':
    '人物图谱里的每一个置信度取值，按它存储时的分辨率',
  '6 distinct values across 7,473 rows. Nothing on this chart is bucketed: one bar is one exact stored number. 3 values carry 7,459 rows (100%) and the remaining 3 carry 14 between them, which is why most of this chart is hairlines. A four-bucket summary of the same column would hide how few distinct values the scale really uses.':
    '7,473 行里只有 6 种不同取值。这张图上没有任何分桶：一根柱子就是一个精确的存储数值。3 种取值扛着 7,459 行（100%），剩下 3 种合计只有 14 行，所以这张图大部分看起来就像发丝。同一列做四段汇总，就会把「这个刻度其实只用了几种值」这件事盖住。',
  'confidence': '置信度',
  'share of layer': '占该层比例',
  'plain attributes': '普通属性',
  'reified statements': '具体化陈述',
  'predicates': '谓词',
  'The thin tail, at its own scale': '细长的尾巴，用属于它的刻度',
  'The same rows, on their own scale. The cut is stated rather than eyeballed: every stored value carrying under 1% of the layer. The store does not say how these values are produced. If each value came from one statement written as three facets, it would arrive in groups of three. Measured here, 0 of 3 values do exactly that, and 3 do not — 0.9984 carries 2, 0.9959999999999999 carries 5 and 0.96 carries 7.':
    '同样的行，换成它们自己的刻度。截断线是说明白的，不是目测的：所有占该层不足 1% 的取值。存储库没说这些值是怎么产生的。如果每个值都来自一条写成三个分面的陈述，它们就该三个一组出现。这里量下来，3 种取值里有 0 种正好如此，3 种不是——0.9984 带 2 行，0.9959999999999999 带 5 行，0.96 带 7 行。',
  'Certain and uncertain, across the live store': '确定的与不确定的，横跨整个活存储库',
  'These four groups are bands, not stored values — the chart above is the exact distribution. The person graph holds 7,473 rows over 6 distinct values; the calendar graph holds 998 rows over 2 distinct values. The 73 retracted rows are kept out of these totals; each one still carries the score it had on the day the fact was withdrawn, and none of them is certain.':
    '这四个组是分段，不是存储取值——上面那张图才是精确分布。人物图谱 7,473 行、6 种取值；日历图谱 998 行、2 种取值。那 73 条被撤回的行不算进这些合计；它们每一条还带着事实被撤回那天的分数，而且没有一条是确定的。',
  'stated as certain': '写明为确定',
  'what it holds': '持有什么',
  'the person graph': '人物图谱',
  'the calendar graph': '日历图谱',
  'expired stable': '过期稳定层',
  'retracted person facts': '被撤回的人物事实',
  'expired event': '过期事件层',
  'retracted calendar facts': '被撤回的日历事实',
  'Sort the store by confidence, and this is what the top of the list is made of':
    '按置信度给存储库排序，列表顶端就是由这些东西组成的',
  "4,579 rows sit at the store's highest score (1.0), spread over 285 entities — 255 of them people, 279 of them carrying a name, 255 of them carrying contact information. One ORDER BY on the confidence column produces this list; nothing else is filtered or inferred.":
    '4,579 行站在存储库的最高分（1.0）上，分布在 285 个实体上——其中 255 个是人，279 个带名字，255 个带联系方式。对置信度列做一次 ORDER BY 就得到这份列表；除此之外没有任何过滤或推断。',
  'entity alias relationship': '实体别名关系',
  'identifier': '标识符',
  'has contact information': '有联系方式',
  'family name': '姓',
  'first name': '名',
  'album identifier': '专辑标识符',
  'song album name': '歌曲专辑名',
  'artist identifier': '艺人标识符',
  'song artist name': '歌曲艺人名',
  'has address': '有地址',
  'has location relationship': '有位置关系',
  'has association': '有关联',
  'also known as': '又名',
  'date of birth': '出生日期',
  'imputed date of birth': '推算的出生日期',
  'what it asserts': '它断言了什么',
  'rows about a person': '关于人的行',
  'What your Mac is unsure about, ranked by what it is asserting':
    '你的 Mac 拿不准的东西，按它在断言什么来排序',
  '2,894 rows in the person graph sit below the top score, over 20 predicates. Read this one carefully before being alarmed by it: the subjects carrying these rows are 2,612 on software, 217 on person, 56 on organization, 9 on group of humans, so the single biggest block of uncertainty in the graph sits on software (90% of it), not on people. The "rows about a person" column is the one that matters, and it is the smaller number.':
    '人物图谱里有 2,894 行不在最高分上，覆盖 20 个谓词。看这一段时先别慌：这些行的主体落在软件上 2,612 行、人上 217 行、机构上 56 行、人群组上 9 行——所以图谱里最大的一块不确定压在软件上（90%），而不是人身上。真正要紧的是「关于人的行」那一列，而它是更小的那个数字。',
  'published by': '由……发布',
  'application identifier': '应用标识符',
  'has visual identifier': '有视觉标识符',
  'person type': '人物类型',
  'photos detection type': '照片检出类型',
  'team identifier': '团队标识符',
  'group includes individual': '群组包含个体',
  'family member type': '家庭成员类型',
  'is current user': '是当前用户',
  'Predicates with rows on both sides of the line': '分界线两侧都有行的谓词',
  "8 predicates in the person graph appear at the top score AND below it, on different rows (the table's key keeps any one claim to a single row). 25 of the layer's 33 predicates stay on one side. Cells show the share of each predicate's rows in each band; the table gives the counts. The confidence alone does not say whether a given \"same as\" or \"name\" row was copied or concluded.":
    '人物图谱里有 8 个谓词既出现在最高分上、也出现在下面，落在不同的行上（表的键把任何一条主张锁在一行里）。这一层 33 个谓词里有 25 个只待在一侧。每个格子显示该谓词的行在各分段中的占比；表格给出计数。光看置信度，说不清某一条「same as」或「name」的行是抄来的还是推出来的。',
  'Where each fact came from, decoded out of the bitmask': '每条事实从哪来，从位掩码里解出来',
  'The 8 ingest sources that wrote this store, recovered from the `sources` column. That column is a bitmask, not an id: 3 of the 9 distinct values observed set more than one bit, because several ingests asserted the same fact. 14 live rows are like that, and a GROUP BY on the raw column files every one of them under a combination number that names no ingest at all — so they drop out of every ingest total at once, 30 attributions lost, 14 of them from Contacts alone. The bars below test bits instead, so a fact asserted by several ingests is counted once under each of them and the bars deliberately sum past the 8,471 live rows. 1 bit in use cannot be named. This decode is derived, not documented — no shipped Apple resource in this bundle names these bits.':
    '写这个存储库的 8 路采集来源，是从 `sources` 列里还原出来的。那一列是位掩码，不是 id：观测到的 9 种取值里有 3 种设了不止一位，因为有若干路采集断言了同一条事实。像这样的活行有 14 条，而对原始列做 GROUP BY 会把它们统统归到一个谁也不是的组合数下——于是一次性从每一路采集的合计里掉出去，丢掉 30 次归属，其中 14 次只因通讯录而丢。下面的柱子改成逐位测试，所以一条被多路采集断言的事实，会在每一路下各计一次，柱子的和会故意超过 8,471 条活行。有 1 个在用的位叫不出名字。这份解法是推导出来的，不是文档写明的——本数据包里没有任何随系统发布的 Apple 资源给这些位命名。',
  'App catalogue': '应用目录',
  'Calendar (EventKit)': '日历（EventKit）',
  'Photos (face clusters)': '照片（人脸簇）',
  'Family Sharing': '家人共享',
  'Intents (INPerson)': '意图（INPerson）',
  'Suggestions contacts': '建议（通讯录）',
  'Suggestions events': '建议（日程）',
  'a raw GROUP BY would say': '裸 GROUP BY 会给出的说法',
  'rows it would miss': '会漏掉的行',
  'The decode, re-derived on this machine rather than taken on trust':
    '这份解法是在这台机器上重新推出来的，不是照信的',
  'No resource shipped in this bundle names the bits, so the mapping above has to be earned. Two independent tests, both run against this store just now. First: on every row that sets exactly one bit, look at which provenance namespace the row cites — if a bit is one ingest, it should always be the same one. 5 of 8 bits cite exactly one namespace and nothing else. Second: count every row carrying that namespace anywhere in the store and compare it to every row with that bit set — 8 of 8 match exactly.':
    '本数据包里没有任何随系统发布的资源给这些位命名，所以上面那张对应表得自己挣出来。两个独立检验，都是刚才对着这个存储库跑的。第一：在每一行只设一位的那些行里，看它引用的是哪个出处命名空间——如果一位就是一路采集，那它应该永远是同一个。8 位里有 5 位只引用一个命名空间，别无其他。第二：把库里所有带该命名空间的行数出来，再和带该位设位的行数比——8 位里 8 位完全吻合。',
  'provenance namespace it cites': '它引用的出处命名空间',
  'namespaces seen on single-bit rows': '单一位行上见到的命名空间',
  'single-bit rows': '单位行',
  'rows with that namespace': '带该命名空间的行',
  'rows with that bit': '带该位的行',
  'counts agree': '计数吻合',
  'Ingests that ran and contributed nothing': '跑了却没贡献任何东西的采集',
  '13 ingest sources are registered in the build-status table and 5 bits appear in the data. The other 5 completed with no triple on this device. Every registered ingest reports the same terminal status (3), so this snapshot cannot tell you what other status values would mean.':
    '构建状态表里登记了 13 路采集来源，数据里出现了 5 个位。另外 5 路完成了，但在这台设备上没留下一条三元组。所有登记的采集报的都是同一个终态（3），所以这个快照没法告诉你别的状态值是什么意思。',
  'implied bitmask': '隐含的位掩码',
  'reported status': '报告的状态',
  '4 of 8 ingests put at least 95% of their rows on a single confidence value':
    '8 路采集里有 4 路把至少 95% 的行放在同一个置信度上',
  "Each row is one ingest; each cell is the share of that ingest's live output landing in that band. 4 of the 8 ingests put at least 95% of their rows on a single value (Contacts at 1.0, App catalogue at 0.8, Calendar (EventKit) at 0.8, Photos (face clusters) at 0.9) — App catalogue and Calendar (EventKit) never reach for a second value at all. Taking each confidence value and guessing the ingest that wrote most of its rows places 7,132 of 8,471 live rows (84%) correctly, and in 3 of the 4 layers — the calendar graph, retracted person facts and retracted calendar facts — the mapping is exact: 1,071 rows in which no confidence value is ever shared by two ingests. So the number is a good proxy for WHERE a fact entered the graph and a poor one for how likely it is to be true.":
    '每一行是一路采集；每个格子是该路采集的活产出落在该分段的比例。8 路里有 4 路把至少 95% 的行放在同一个取值上（通讯录 1.0、应用目录 0.8、日历（EventKit）0.8、照片（人脸簇）0.9）——应用目录和日历（EventKit）压根没用到第二个取值。拿每个置信度取值去猜「写了它大部分行的那路采集」，能把 8,471 条活行里的 7,132 条（84%）放对，而且在 4 层里的 3 层——日历图谱、被撤回的人物事实、被撤回的日历事实——对应是精确的：这 1,071 行里没有任何一个置信度取值被两路采集共用。所以这个数字是「事实从哪进入图谱」的好替身，却是「它有多可能为真」的差替身。',
  'confidence value': '置信度取值',
  'ingest on most of them': '占其中大部分的那路采集',
  'rows with that ingest': '带该采集的行',
  'Below the bitmask, every row names the record it came out of':
    '在位掩码下面，每一行都写明它出自哪条记录',
  "`sourceDuplicates` is the finer-grained provenance column. It is present on all 8,544 rows in every layer, and 0 of them are empty. Each cell holds one or more typed, namespaced references across 6 namespaces, joined by an ASCII record separator (0x1E), not a comma, a semicolon or a pipe: split on the wrong character and you read this store's widest cell — 18,299 characters of it — as a single reference. 537 rows name more than one source record, and the widest cell alone holds 305 references.":
    '`sourceDuplicates` 是更细的出处列。它出现在每一层的全部 8,544 行上，其中 0 行是空的。每个格子装着一条或多条带类型、带命名空间的引用，跨 6 个命名空间，用 ASCII 记录分隔符（0x1E）连接，不是逗号、分号或竖线：用错字符去切，你就会把这个存储库里最宽的格子——18,299 个字符——当成一条引用。537 行写明了不止一条来源记录，最宽的那个格子单独就装着 305 条引用。',
  '(unrecognised)': '（无法识别）',
  'what it names': '它命名的是什么',
  'distinct source records': '不同来源记录',
  'in multi-record cells': '在多记录格子里',
  'a Contacts record — resolves to ZABCDRECORD': '一条通讯录记录——解析到 ZABCDRECORD',
  'an installed app — base64(sha256(bundle id))': '一个已安装应用——base64(sha256(bundle id))',
  'not in the namespace allowlist': '不在命名空间白名单里',
  'an EventKit event — a base64 token': '一个 EventKit 日程——base64 令牌',
  'a Photos face cluster — plaintext <UUID>/L0/nnn': '一个照片人脸簇——明文 <UUID>/L0/nnn',
  'a Family Sharing circle (opaque)': '一个家人共享圈（不透明）',
  'How many source records one fact is allowed to cite': '一条事实允许引用多少条来源记录',
  'The distribution of references per cell. Rows further right cite more source records for the same row.':
    '每个格子里的引用条数分布。越靠右的行，为同一行引用的来源记录越多。',
  '10 records': '10 条记录',
  '305 records': '305 条记录',
  'source records cited': '引用的来源记录',
  '`sourceDuplicates` adds attribution, not join targets':
    '`sourceDuplicates` 加的是归属，不是 join 目标',
  '`sourceDuplicates` looks like a second join surface into Contacts, one that could reference contact records appearing nowhere else. Measured across all 8,544 rows and all 6 provenance namespaces, it is not one here: 64 references exist in the provenance column that are not also present in the object column, in either direction. The column adds no new join targets. What it does add is attribution: 7,183 live rows whose value is a plain literal — a name, a date, a handle, a description — still name the exact source record they were lifted from, so a reader can walk any of them back to a contact card, a photo cluster or a calendar entry without the value itself containing a reference.':
    '`sourceDuplicates` 看起来像第二个能 join 进通讯录的接面，一个能引用别处都没出现过的通讯录记录的接面。在全部 8,544 行和全部 6 个出处命名空间上量下来，这里它不是：有 64 条引用只出现在出处列里，而不出现在对象列里（两个方向都是）。这一列没带来新的 join 目标。它带来的是归属：7,183 条活行的值只是普通字面量——一个名字、一个日期、一个联系方式、一段描述——它们依然写明自己是从哪条来源记录上摘下来的，所以读者可以把其中任何一条走回一张通讯录卡片、一个人脸簇或一条日历条目，而值本身根本不含引用。',
  'What the row does not have': '这一行没有的东西',
  'The whole row is subject, predicate, relationshipId, relationshipPredicate, object, sources, confidence, sourceDuplicates and timestamp — 9 columns, and not one of them records derivation. `sources` names which ingest handed the fact over, which is the closest thing to an answer available, but an ingest is not a provenance: a face cluster arriving from Photos is already a machine conclusion, and a name arriving from Contacts may have been typed by someone else entirely. No column on the row records whether anyone confirmed it.':
    '整行就是 subject、predicate、relationshipId、relationshipPredicate、object、sources、confidence、sourceDuplicates 和 timestamp——9 列，没有一列记录「怎么推出来的」。`sources` 写明是哪路采集把事实交过来的，这是最接近答案的东西，但一路采集不等于一个出处：从照片来的人脸簇本身就已经是机器的结论，而从通讯录来的名字可能是别人手输的。这一行上没有哪一列记录它有没有被人确认过。',
};
