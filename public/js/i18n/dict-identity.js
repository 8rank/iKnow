/* dict-identity.js — 身份解析（identity.js）。 */

export default {
  'Identity resolution': '身份解析',
  'One predicate links a handle, a face or an app to a named person':
    '一个谓词就把一个联系方式、一张脸或一个应用接到一个有名字的人身上',
  'Cross-store references in this graph flow mostly through one "same as" predicate, pointing into Contacts, the Photos face clusters, EventKit and the app catalogue. This page measures where each pointer lands, which ones still resolve against the source stores on this machine, and how often two of them land on the same person.':
    '这张图谱里的跨库引用绝大多数都走同一个「same as」谓词，指向通讯录、照片人脸簇、EventKit 和应用目录。这一页测量每个指针落在了哪里、哪些在这台机器上仍能在源存储库里解析出来，以及两个指针落到同一个人身上的频率。',
  'of 271 person entities carry references into two or more identity namespaces':
    '271 个人实体里有这么多带指向两个或更多身份命名空间的引用',
  '1% of the people this graph knows. 268 land in exactly one directory, and 0 in no person directory at all — they carry only an event reference, which names a meeting rather than a human.':
    '占这张图谱认识的人的 1%。268 个只落在一个目录里，0 个不落在任何人物目录——它们只带一个日程引用，而日程指的是会议，不是人。',
  'cnContact only': '仅 cnContact',
  '93% of person entities': '占人物实体的 93%',
  '6% of person entities': '占人物实体的 6%',
  'two or more namespaces': '两个或更多命名空间',
  'person entities with references into two or more namespaces': '带两个或更多命名空间引用的人物实体',
  'How far the graph fuses one person across stores': '图谱把同一个人跨库拼起来拼到了什么程度',
  'One entity can carry the Contacts id, the phone and mail handles, the Photos face cluster, the calendar seats and the installed apps side by side. Entities like that exist — 3 of 271 do. The other 268 carry exactly one of those, or only a seat at a meeting. This page leads with the ones that land in several stores.':
    '一个实体可以同时带着通讯录 id、电话与邮箱联系方式、照片人脸簇、日历席位和已安装的应用。这样的实体确实存在——271 个里有 3 个。其余 268 个只带其中一种，或者只带一个会议席位。这一页先讲那些落在好几个库里的。',
  'Where each person entity actually lands': '每个人物实体实际落在哪里',
  '271 person entities, grouped by the set of person-naming namespaces they resolve into. Contacts references and face clusters overlap on 1 person. Event-scoped references (a calendar or mail-suggestion seat) are counted separately because they name a meeting, not a human. The namespaces: cnContact is a Contacts record — resolves to ZABCDRECORD; faFamilyCircle is a Family Sharing circle (opaque); phPerson is a Photos face cluster — plaintext <UUID>/L0/nnn.':
    '271 个人物实体，按它们解析进去的「人物命名空间」集合分组。通讯录引用和人脸簇在 1 个人身上重叠。绑定到日程的引用（日历席位或邮件建议席位）单独计数，因为它们指的是会议，不是人。命名空间：cnContact 是一条通讯录记录——解析到 ZABCDRECORD；faFamilyCircle 是一个家庭共享圈（不透明）；phPerson 是照片人脸簇——明文 <UUID>/L0/nnn。',
  'namespace combination': '命名空间组合',
  'namespaces joined': '接入的命名空间数',
  'The people the join actually fused': '连接真正拼起来的人',
  'These are the entities where a contact card, a face cluster, a family circle or an Intents record meet on one node. Open one to see its whole fact set.':
    '就是在这些实体上，一张联系人卡片、一个人脸簇、一个家庭共享圈或者一条 Intents 记录汇到了同一个节点。展开一个，看它的全部事实。',
  'the device owner': '设备主人',
  '3 identity namespaces · 4 handles · 0 events invited to': '3 个身份命名空间 · 4 个联系方式 · 受邀 0 个日程',
  '2 identity namespaces · 2 handles · 0 events invited to': '2 个身份命名空间 · 2 个联系方式 · 受邀 0 个日程',
  '2 identity namespaces · 1 handles · 0 events invited to': '2 个身份命名空间 · 1 个联系方式 · 受邀 0 个日程',
  'What the graph is joinable to': '这张图谱能被连到什么上',
  '1,298 namespaced references across 8,544 objects in all four layers. Namespace is decided by an allowlist on the head of the value, never by splitting on a colon: 432 objects contain a colon and are NOT references — calendar prose, serialised dates, identifier strings. Bars show occurrences; the table adds distinct references and the entities that carry them.':
    '四层里共 8,544 个对象上挂着 1,298 条带命名空间的引用。命名空间靠值开头的白名单判定，绝不靠冒号切分：432 个对象里含冒号，但它们不是引用——那是日历文字、序列化日期、标识符串。柱子显示出现次数；表里另加不同引用数和承载它们的实体数。',
  'points at another store': '指向另一个存储库',
  'stays inside the graph (edges, URIs, enums)': '留在图谱内部（边、URI、枚举）',
  'an installed app — base64(sha256(bundle id))': '一个已安装的应用——base64(sha256(bundle id))',
  'another entity in this same graph': '同一张图谱里的另一个实体',
  'a Contacts record — resolves to ZABCDRECORD': '一条通讯录记录——解析到 ZABCDRECORD',
  'an EventKit event — a base64 token': '一个 EventKit 日程——base64 令牌',
  'a Photos face cluster — plaintext <UUID>/L0/nnn': '一个照片人脸簇——明文 <UUID>/L0/nnn',
  'a stated association reason': '一个写明的关联原因',
  'a Family Sharing circle (opaque)': '一个家庭共享圈（不透明）',
  'Which layer each namespace lives in': '每个命名空间住在哪一层',
  'Contacts and face-cluster references exist only in the stable layer; calendar references reach into the retracted layers too, so some of the join surface describes facts the graph has already withdrawn.':
    '通讯录和人脸簇引用只存在于稳定层；日历引用也伸进了撤回层，所以有一部分可连接的表面描述的是图谱已经撤回的事实。',
  'expired stable': '过期的稳定层',
  'Almost every cross-store reference flows through one predicate, with 1 exception':
    '几乎所有跨库引用都走同一个谓词，只有 1 个例外',
  '880 of 881 references into other stores are carried by PS102 "same as". The measured exception: 1 faFamilyCircle reference on PS72 "identifier". 4 of 5 namespaces use one predicate and nothing else. (Internal 417 references — entity-to-entity edges, URIs and the association enum — spread across 7 predicates instead, which is what makes the single-predicate result meaningful.)':
    '指向其他存储库的 881 条引用里有 880 条由 PS102「same as」承载。实测到的例外：PS72「identifier」上有 1 条 faFamilyCircle 引用。5 个命名空间里有 4 个只用这一个谓词，别的都不用。（内部的 417 条引用——实体到实体的边、URI 和关联枚举——反而散在 7 个谓词上，正因如此，「单一谓词」这个结论才有意义。）',
  'Contacts references, matched against the real address book': '通讯录引用，拿去跟真实通讯录比对',
  "269 of 269 distinct contact references (100%) resolve to a card in the address-book files that ship in this bundle, covering 261 of 261 graph entities. They come in 2 value forms (suffixed :ABPerson, bare identifier), each with its own join path: the suffixed form matches the record's own unique id, the bare form the link id that unifies a card across address-book files. The suffix is part of the stored key, so iKnow joins on the full value. Every reference resolves.":
    '269 个不同通讯录引用全部（269/269，100%）解析到本数据包里附带的通讯录文件中的某张卡片，覆盖图谱的 261 个实体中的 261 个。它们有 2 种取值形式（带后缀 :ABPerson、裸标识符），各有自己的连接路径：带后缀的对到记录自身的唯一 id，裸的对到在多个通讯录文件之间统合同一张卡片的 link id。后缀是存储键的一部分，所以 iKnow 用完整取值做连接。每一条引用都解析成功。',
  'suffixed :ABPerson → ZUNIQUEID': '带后缀 :ABPerson → ZUNIQUEID',
  'bare identifier → ZLINKID': '裸标识符 → ZLINKID',
  'distinct values': '不同取值',
  'Which address-book file the references land in': '这些引用落在哪本通讯录文件里',
  '5 address-book files ship in this bundle and 5 of them hold real person cards. Every match lands in those; the others contribute none. Raw record counts are dominated by sync stubs and say nothing about how many people a file holds.':
    '本数据包附带 5 个通讯录文件，其中 5 个装着真实的人名片。所有匹配都落在它们里面；其余的一个也没有。原始记录数被同步占位记录占满了，说明不了一个文件里到底有多少人。',
  'address-book file': '通讯录文件',
  'matched references': '匹配到的引用',
  'Face-cluster references are plaintext, not digests': '人脸簇引用是明文，不是摘要',
  'Measured here: all 17 values share one length, 17 of them begin with a plain UUID, and the remainder is a constant library-scope suffix. None of them decode as a 32-byte value under strict base64 — they are plaintext identifiers with a fixed shape, not digests. 17 of 17 match a person row in the Photos library on this machine (551 clusters exist there in total).':
    '这里实测到：全部 17 个取值长度相同，其中 17 个以明文 UUID 开头，剩下的部分是一个固定的库作用域后缀。按严格 base64 解码，没有一个能得到 32 字节的值——它们是形状固定的明文标识符，不是摘要。17 个全部（17/17）都在本机照片库的人脸行里匹配上（那里共有 551 个人脸簇）。',
  'face references that resolve to a Photos cluster': '能解析到照片人脸簇的人脸引用',
  'distinct references': '不同引用',
  'entities carrying one': '带这种引用的实体',
  'UUID-shaped prefix': 'UUID 形状的前缀',
  'distinct value lengths': '不同取值长度',
  'constant suffix': '固定后缀',
  'decodes to a 32-byte hash': '能解出 32 字节哈希',
  'resolves in Photos': '在照片库里解析成功',
  'sibling plaintext facet on the same entity': '同一实体上并列的明文分面',
  'Calendar tokens, re-derived from the Calendar store': '日历令牌，从日历存储库里重新推出来',
  "Hashing the store-qualified composite — the calendar store's persistent id, a colon, the item's unique identifier — and base64-encoding the digest reproduces 20 of 20 tokens against the 926 calendar items in this bundle. The same construction applied to the mail-suggestion namespace reproduces 0 of 0 — that store is genuinely not in this bundle, which is a bounded negative rather than a failure.":
    '把「带存储库限定的复合串」——日历存储库的持久 id、一个冒号、条目的唯一标识符——做哈希，再把摘要 base64 编码，对着本数据包里 926 个日历条目重现了 20 个令牌中的 20 个。同样的构造用在邮件建议命名空间上，重现 0 个中的 0 个——那个存储库确实不在这个数据包里，这是一个有边界的否定，而不是一次失败。',
  'calendar tokens re-derived from the Calendar store': '从日历存储库重新推出的日历令牌',
  'distinct tokens': '不同令牌',
  'The token scheme, proven inside the store': '令牌方案，在存储库内部被验证',
  'The app namespace is the controlled experiment, because 541 software entities carry the opaque token and the plaintext bundle id side by side. Re-hashing the plaintext reproduces the token 541 times out of 541 — unsalted, no secret, one guess per identifier. That is what the calendar test above rides on, and it is why "opaque token" is not a privacy property: it defeats browsing, not guessing. 22 entities carry a token with no plaintext beside it; those are recoverable the same way, from a public list of bundle ids.':
    '应用命名空间是这个受控实验，因为 541 个软件实体同时带着不透明令牌和明文 bundle id。把明文重新哈希，541 次里 541 次复现出令牌——不加盐、没有密钥，每个标识符一次尝试就够。上面那个日历测试靠的就是这个，也正因为如此，「不透明令牌」不是一条隐私属性：它挡住的是浏览，不是猜测。还有 22 个实体只带令牌、旁边没有明文；它们也能用同样的办法恢复，从一份公开的 bundle id 列表里。',
  'app tokens reproduced from their plaintext': '由明文复现出的应用令牌',
  'entities carrying a token': '带令牌的实体',
  'also carrying the plaintext id': '同时带明文 id 的',
  'distinct plaintext ids': '不同明文 id',
  'reproduced by re-hashing': '重新哈希后复现',
  'padding kept / stripped': '保留填充 / 去掉填充',
  'Why resolvable matters': '「能不能解析」为什么重要',
  'Whether a namespace is opaque or resolvable is the whole question: it decides whether a copy of this file is a list of hashes or a working index into the photo library and the calendar. The panels above give the measured rate for each.':
    '一个命名空间是不透明还是可解析，这就是全部问题：它决定了这份文件的副本是一串哈希，还是一份能直接用的照片库和日历索引。上面几块给出了各自的实测比例。',
  'Contact handles by the label Apple stored': '按 Apple 存储的标签看联系方式',
  "250 phone facets and 45 mail facets hang off the reified contact-information statements. Labels wrapped in Apple's sentinel syntax are unwrapped here; free-text and localised labels are shown verbatim because the user typed them.":
    '250 个电话分面和 45 个邮箱分面挂在具象化的联系方式陈述上。被 Apple 哨兵语法包裹的标签在这里被剥掉；自由文本和本地化标签原样显示，因为是用户自己敲的。',
  'Apple sentinel': 'Apple 哨兵',
  'Handle → person: the reverse index': '联系方式 → 人：反向索引',
  'reveal handles': '显示联系方式',
  '293 distinct handles resolve to 255 person entities, 255 of them carrying a name. 1 handles resolve to more than one entity — the same human stored twice. Handles are masked until you ask; showing the first 60 of 295 rows.':
    '293 个不同联系方式解析到 255 个人物实体，其中 255 个带名字。有 1 个联系方式解析到不止一个实体——同一个人被存了两遍。在你要求之前联系方式是打码的；这里展示 295 行里的前 60 行。',
  'Where the handles stop': '联系方式到此为止',
  'The same handles, tested outward against chat.db, the conversation store on this machine. 26 of 1,693 conversation handles can be matched back to a person the graph knows. 20 phone values match a conversation handle exactly; relaxing the comparison to the last nine digits reaches 20, and 6 mail address matches. The join key is exact, so the count depends only on which handles the two stores share.':
    '同一批联系方式，向外拿去和 chat.db（这台机器上的会话存储库）比对。1,693 个会话联系方式里有 26 个能对回图谱认识的人。20 个电话值精确匹配到某个会话联系方式；把比较放宽到最后九位能到 20 个，另有 6 个邮箱地址匹配。连接键是精确的，所以数量只取决于两个存储库共享了哪些联系方式。',
  'chat.db handles reachable from the graph': '可从图谱触达的 chat.db 联系方式',
  'graph phone values': '图谱电话值',
  'graph mail values': '图谱邮箱值',
  'handles in chat.db': 'chat.db 里的联系方式',
  'phone matches, exact': '电话精确匹配',
  'phone matches, last nine digits': '电话匹配（后九位）',
  'mail matches, exact': '邮箱精确匹配',
  'How many reachable handles the graph holds per person': '图谱为每个人持有多少个可触达的联系方式',
  '255 of 271 person entities carry contact information at all (94%), across 250 phone and 45 mail facets. 224 of them are reachable exactly one way.':
    '271 个人物实体里有 255 个带联系方式（94%），分布在 250 个电话分面和 45 个邮箱分面上。其中 224 个只有一种触达方式。',
  'share of people with contact info': '有联系方式的人占比',
  'Contact-information rollup, most reachable first': '联系方式汇总，最容易触达的在前',
  'One row per person entity that carries any contact information, with the Apple labels unwrapped and the identity namespaces the same entity resolves into. Counts only — open a row to see the values it holds.':
    '每个带联系方式的人物实体一行，Apple 标签已剥壳，并列出同一实体解析进的身份命名空间。只给数量——展开一行才能看到它持有的取值。',
  'identity namespaces': '身份命名空间',
  'How calendar invitees resolve to other stores': '日历受邀人如何解析到其他存储库',
  '0 person entities are invited to at least one event. 0 of them also resolve to a person record in another store; the rest are known to the graph by an email handle on a meeting invitation and nothing more. The per-namespace table shows where they land.':
    '有 0 个人物实体受邀参加至少一个日程。其中 0 个还能解析到别的存储库里的人物记录；其余的对图谱来说只是一个会议邀请上的邮箱联系方式，别的什么都没有。按命名空间分的表显示它们落在哪里。',
  'calendar attendees that also resolve to a person record somewhere else': '同时解析到别处人物记录的日历参与者',
  'attendees also resolving there': '在那里也能解析的参与者',
  'all people in that namespace': '该命名空间里的全部人',
  'How often two identity namespaces meet on one person': '两个身份命名空间多久会在一个人身上相遇',
  'Every pair of person-naming namespaces that share at least one entity, and how many entities they share. This is the whole of the cross-directory correlation in this snapshot.':
    '每一对「人物命名空间」里共享至少一个实体的组合，以及共享了多少个实体。这份快照里跨目录的关联就这么多。',
  'namespace pair': '命名空间配对',
  'people in both': '两边都有的人',
};
