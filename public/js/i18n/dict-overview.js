/* dict-overview.js — 存储库总览（overview.js）。 */

export default {
  'The file itself': '文件本身',
  'One file holds the join: Contacts records, handles, face clusters, the family circle, the calendar and the installed apps, resolved onto single entities':
    '一个文件容纳了这次 join：通讯录记录、联系方式、人脸簇、家庭圈、日历和已安装应用，全部归拢到单个实体上',
  'What the store models, by entity type; two real rows expanded into every namespace they reach, with the facets as stored and the confidence attached; every namespace the file points into, tested against the source stores on this Mac; and how far the identity join actually reaches on this device. Everything is counted from the file the moment you open this page.':
    '存储库按实体类型建模了什么；两条真实行展开成它们能触达的每个命名空间，分面按存储原样呈现、置信度也一并带上；文件指向的每个命名空间，都对着这台 Mac 上的源存储库验过；以及身份 join 在这台设备上究竟延伸了多远。你打开这一页的那一刻，所有内容都是从文件里数出来的。',
  'facts this Mac asserts about its owner and the people around them':
    '这台 Mac 关于它的主人和身边人断言的事实',
  '1 row in all of them says which person is you. The other 8,470 are what it holds about everyone and everything else it models — software (541), person (271), event (64), and 63 more entities across 5 further types — and the links between them.':
    '其中只有 1 行说明哪个人是你。其余 8,470 行是它关于其他人和其他一切建模对象持有的内容——软件（541）、人（271）、日程（64），还有分布在另外 5 个类型里的 63 个实体——以及它们之间的连线。',
  'rows in the person layer and the calendar layer': '人物层与日历层里的行',
  'of those rows are facets that reassemble into whole statements':
    '其中这些行是能重新拼成完整陈述的分面',
  'entities carry at least one fact': '个实体至少带一条事实',
  'built from scratch 2024-10-18 · last written 2026-12-28 · retraction archive pruned 2026-12-26':
    '建于 2024-10-18 · 最后写入 2026-12-28 · 撤回档案清理于 2026-12-26',
  'What the graph models, by entity type': '图谱建模了什么，按实体类型',
  'The largest population in the personal knowledge graph is software: 541 of 939 entities, 58% of everything it holds a fact about. People are 29%.':
    '个人知识图谱里最大的群体是软件：939 个实体里占 541 个，也就是它持有的所有事实对象中的 58%。人占 29%。',
  'calendar event': '日历日程',
  'organization': '机构',
  'group of humans': '人群组',
  'entity type': '实体类型',
  'One row, every namespace': '一行，每个命名空间',
  'These are real statement rows, expanded. Each block is one namespace the entity actually resolves into, with the facets as they are stored and the confidence the machine attached. Where a resolution could be tested it was tested just now, against the address book, the photo library, chat.db and the calendar store on this Mac — the last of those by searching all 4,796 of its short text values.':
    '这些是真实的陈述行，被展开了。每个区块是该实体真正解析进去的一个命名空间，分面按存储原样呈现，并带上机器附加的置信度。凡是能验的解析都刚刚验过：对着这台 Mac 上的通讯录、照片库、chat.db 和日历存储库——最后一个是通过检索它全部 4,796 个短文本值来验的。',
  'the owner of this Mac': '这台 Mac 的主人',
  'person · 134 facts · 27 statements · 6 namespaces · 2 name forms':
    '人 · 134 条事实 · 27 条陈述 · 6 个命名空间 · 2 种名字形式',
  'a Contacts record — resolves to ZABCDRECORD': '一条通讯录记录——解析到 ZABCDRECORD',
  'confidence 1.0 · asserted by Contacts': '置信度 1.0 · 由通讯录断言',
  '→ 2 of 2 exist verbatim in the address book on this Mac — tested just now':
    '→ 2 条中 2 条原样存在于这台 Mac 的通讯录里——刚刚验过',
  'a bare phone or mail handle, no scheme': '一个裸电话或邮箱联系方式，不带协议头',
  'email address': '邮箱地址',
  'phone number': '电话号码',
  '→ plaintext, dialable as stored': '→ 明文，按存储原样可直接拨号',
  'a Photos face cluster — plaintext <UUID>/L0/nnn': '一个照片人脸簇——明文 <UUID>/L0/nnn',
  'confidence 0.9 · asserted by Photos (face clusters) · 217 faces in the photo library, named there too':
    '置信度 0.9 · 由照片（人脸簇）断言 · 照片库里有 217 张脸，在那里也有名字',
  '→ 1 of 1 exists verbatim in the photo library on this Mac — tested just now':
    '→ 1 条中 1 条原样存在于这台 Mac 的照片库里——刚刚验过',
  'a Family Sharing circle (opaque)': '一个家人共享圈（不透明）',
  'confidence 0.8 · asserted by Family Sharing': '置信度 0.8 · 由家人共享断言',
  '→ opaque token, shared across the circle': '→ 不透明令牌，圈内共用',
  'another entity in this same graph': '同一张图里的另一个实体',
  'has location': '有位置',
  'person identifier': '人物标识符',
  '→ an entity in this same file': '→ 同一个文件里的一个实体',
  'a stated association reason': '一个写明的关联原因',
  'association reason': '关联原因',
  'confidence 0.9 · asserted by Photos (face clusters)': '置信度 0.9 · 由照片（人脸簇）断言',
  '→ a stated reason, not a reference': '→ 一个写明的理由，不是引用',
  'and pointed at, from elsewhere in the same file': '以及被这个文件里别处指向的',
  'group includes individual': '群组包含个体',
  'the person whose row reaches furthest': '那一行伸得最远的人',
  'person · 28 facts · 7 statements · 3 namespaces': '人 · 28 条事实 · 7 条陈述 · 3 个命名空间',
  'confidence': '置信度',
  'asserted by': '由……断言',
  'has contact information': '有联系方式',
  'Photos (face clusters)': '照片（人脸簇）',
  'Family Sharing': '家人共享',
  'has location relationship': '有位置关系',
  'has association': '有关联',
  'association': '关联',
  'has visual identifier': '有视觉标识符',
  'Every namespace this store points into': '这个存储库指向的每一个命名空间',
  'A namespace is recognised by an allowlisted head, never by splitting on a colon: 424 live objects contain a colon and are not references at all — calendar descriptions, serialised dates, free-text locations. The handle row is the exception: it is not a namespace but the phone and mail values stored bare on contact-information statements, counted here because they are the most directly usable thing in the file. Open the table for what each one was measured to resolve to.':
    '命名空间靠白名单里的开头来识别，绝不靠冒号切分：有 424 个活对象含冒号却根本不是引用——日历描述、序列化的日期、自由文本的位置。联系方式那一行是例外：它不是命名空间，而是裸存在「有联系方式」陈述上的电话和邮箱值，之所以在这里计数，是因为它们是文件里最直接可用的东西。展开表格看每一个实测解析到了什么。',
  'occurrences': '出现次数',
  'on the owner row': '在主人那一行',
  'on the widest row': '在最宽的那一行',
  'what it resolves to': '解析到什么',
  "136 of 269 references exist verbatim in the AddressBook stores on this Mac, ':ABPerson' suffix and all":
    '269 条引用里有 136 条原样存在于这台 Mac 的通讯录存储中，连「:ABPerson」后缀一起',
  '26 of 293 handles also appear in the local chat.db store, which holds 1686; the handles here are plaintext and dialable exactly as stored':
    '293 个联系方式里有 26 个也出现在本地 chat.db（那里共 1686 个）；这里的联系方式是明文，按存储原样就能拨',
  '17 of 17 face clusters resolve to a Photos person row — through the plaintext UUID beside the token, not the token itself':
    '17 个人脸簇全部（17/17）解析到照片库里的人物行——靠的是令牌旁边那串明文 UUID，不是令牌本身',
  "1 distinct token across 4 entities; iKnow does not resolve it. Entities that share a token are in the same Family Sharing circle, by iKnow's reading":
    '4 个实体共用 1 个不同令牌；iKnow 不解析它。按 iKnow 的读法，共用一个令牌的实体在同一个家人共享圈里',
  'names one of the 18 EventKit event entities inside this same file; 0 of 18 tokens appear among the 4,796 short text values in the local Calendar store':
    '点出同一个文件里 18 个 EventKit 日程实体中的一个；18 个令牌里 0 个出现在本地日历存储的 4,796 个短文本值中',
  '541 of 541 tokens re-derive as base64(sha256(bundle id)) — unsalted, so the scheme defeats browsing, not guessing':
    '541 个令牌全部（541/541）都能重新算成 base64(sha256(bundle id))——没有加盐，所以这套方案挡的是随手翻阅，不是猜',
  '48 of 49 reference targets are a live entity in this store': '49 个引用目标里有 48 个是这个存储库里的活实体',
  '2 distinct values over 17 rows — an enum of reasons that happens to contain a colon, not a namespace':
    '17 行里只有 2 种取值——一个恰好带冒号的原因枚举，不是命名空间',
  'How far the identity join actually reaches': '身份 join 究竟延伸了多远',
  'Every one of the 271 person entities in the store, by how many external namespaces its own rows resolve into. Contacts people and Photos face clusters overlap in exactly 1 person.':
    '存储库里 271 个人物实体全部列出，按它自己的行解析进了多少个外部命名空间来分组。通讯录的人和照片人脸簇恰好重叠在 1 个人上。',
  'Contacts only': '仅通讯录',
  'Photos face cluster only': '仅照片人脸簇',
  'two or more namespaces': '两个或以上命名空间',
  'how many namespaces': '几个命名空间',
  'share of all people': '占全部人比例',
  'How many people land in more than one store': '有多少人落进了不止一个存储库',
  'By the references each person entity carries: 252 to Contacts alone, 16 to Photos face cluster alone, 0 to nothing outside this file, and 3 people of 271 into two or more. 3 of those 3 are members of the Family Sharing circle.':
    '按每个人物实体带着的引用看：252 个只连到通讯录，16 个只连到照片人脸簇，0 个连不到这个文件之外的任何东西，271 个人里有 3 个连进了两个或更多。这 3 个全部是家人共享圈的成员。',
};
