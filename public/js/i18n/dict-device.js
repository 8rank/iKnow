/* dict-device.js — 已安装应用（device.js）。 */

export default {
  'Installed applications': '已安装的应用',
  'Every app on this Mac is written down in plain text': '这台 Mac 上的每个应用都被用明文记了下来',
  'The graph lists the apps on this Mac by bundle id. Where it adds a token beside each one, this page re-derives it in your browser from the public id.':
    '图谱按 bundle id 列出这台 Mac 上的应用。凡是旁边多带了一个令牌的，这一页就在你的浏览器里用那个公开 id 把它重新算出来。',
  'applications this Mac writes down by name, in plain text, in one file':
    '这台 Mac 用明文、在一个文件里按名字记下的应用',
  '541 of them additionally appear as a base64 token that reads as an anonymised handle — and for 541 of 555 of those token rows, the string that hashes to the token is stored on the very same subject.':
    '其中 541 个还以一个 base64 令牌的形式出现，读起来像个匿名化过的句柄——而在 555 条这样的令牌行里，有 541 条把「算出该令牌的那个字符串」就存在同一个主体上。',
  'references that wear a token': '戴着令牌的引用',
  '577 distinct values across 4 namespaces': '4 个命名空间里共 577 种不同取值',
  'tokens re-derived from this file alone': '仅凭这个文件就重算出来的令牌',
  '100% of the 560 that really are 32-byte digests, using only the 4,088 strings the file already holds':
    '真正是 32 字节摘要的 560 个里，100% 都重算出来了，只用了文件本身已有的 4,088 个字符串',
  'tokens reproduced in this browser': '在这个浏览器里复现的令牌',
  'press verify in the panel below': '点下面面板里的「verify」',
  'records a capability word matched': '命中某个能力词的记录',
  '9% of the inventory — the rules below name no product, so this is a floor':
    '占清单的 9%——下面的规则不提任何具体产品，所以这只是个下限',
  'Hash something. See if this machine already knows it.': '给一个字符串做哈希，看这台机器是不是早就认识它。',
  'The construction is unsalted base64(sha256(identifier)) with no key and no salt, so it is reproducible by anyone. Type an identifier — a bundle id, a phone number, an email address, any string at all. Your browser hashes it locally and compares the result against every token the server read out of the store. Nothing is sent anywhere, and no preimage travels with the token list: a token is only ever named here once your own input has produced it.':
    '这个构造是无盐的 base64(sha256(identifier))，既没有密钥也没有盐，所以任何人都能复现。输入一个标识符——bundle id、电话号码、邮箱地址、随便什么字符串。你的浏览器在本地给它做哈希，再把结果和服务器从存储库里读出的每个令牌比对。什么都不往外发，令牌列表里也不带原像：只有一个令牌被你的输入算出来之后，它才会在这里被点名。',
  'take one from the inventory': '从清单里取一个',
  'verify every stored token': '校验每一个已存令牌',
  'Pseudonymous is not anonymous': '化名不等于匿名',
  'Hashing defeats browsing: you cannot read a token. It does not defeat guessing, and guessing is all that is required when the input space is enumerable. Bundle identifiers are public, finite and published by the vendors themselves, so an "anonymised" app list over that vocabulary is not anonymised — it is an index anyone can build once and reuse against every copy of every store.':
    '哈希挡得住随手翻阅：你读不出一个令牌。它挡不住猜，而当输入空间可以穷举时，猜就够了。bundle 标识符是公开的、有限的，而且由厂商自己发布，所以用这套词表做出来的「匿名化」应用清单并不匿名——它是一个索引，任何人建一次，就能拿去对着每一份存储库的每一份拷贝用。',
  'Which of these references actually hide anything': '这些引用里究竟有哪些真的藏住了东西',
  "The server built a word list out of every string this file already holds — 4,088 literals and entity ids — hashed each one, and looked the results up against every token. lsBundleRecord: 541 of 541 re-derived; ekEvent: 18 of 18 re-derived. The rest were not re-derived to this word list, which is a bounded negative and not a guarantee: their inputs simply are not strings this file contains.":
    '服务器把文件里已有的每个字符串都拆成了词表——4,088 个字面量和实体 id——逐个做哈希，再拿结果去对每一个令牌。lsBundleRecord：541 个全中；ekEvent：18 个全中。其余没对上这份词表，这个否定是有边界的、不是保证：它们对应的输入本来就不在这个文件里的字符串里。',
  'namespace': '命名空间',
  'distinct': '不同取值',
  'length': '长度',
  'decodes to a 32-byte digest': '能解码成 32 字节摘要',
  're-derived from this file': '从这个文件重算出来',
  'preimage stored on the same subject': '原像存在同一主体上',
  'family': '家族',
  'One of these namespaces is not a hash': '其中一个命名空间根本不是哈希',
  'phPerson holds 17 values of 43 characters over an alphabet of only 19 distinct characters, and not one of them decodes to a 32-byte digest. A 64-character base64 alphabet does not produce that. Those values are structured plaintext wearing the shape of a token, which is why they resolve by string comparison and not by hashing — and why reading the namespace as "opaque" understates what it gives away.':
    'phPerson 里那 17 个取值都是 43 个字符，而它们只用了 19 个不同字符，没有一能解码成 32 字节摘要。64 个字符的 base64 字母表不会产出这种东西。这些取值是穿着令牌外衣的结构化明文，所以它们靠字符串比较对上，而不是靠哈希——也因此，把这个命名空间读成「不透明」会低估它到底泄露了多少。',
  'The token rows that are not apps': '那些不是应用的令牌行',
  '14 of the 555 app-namespace rows sit on a subject that carries no bundle id of its own. 14 of them hash a bundle id belonging to one of that publisher\'s own applications — so the publisher entity is addressed by a digest of a product it ships. A per-subject "every token hashes its own row" check scores these as neither match nor mismatch and quietly drops them.':
    '555 条应用命名空间行里有 14 条落在不带自己 bundle id 的主体上。这 14 条哈希的 bundle id 都属于该发行商自己的一款应用——于是这个发行商实体被一个它自家产品的摘要来寻址。按主体逐一做「每个令牌都哈希它自己那一行」的检查，会把它们判成既非命中也非不命中，然后悄悄丢掉。',
  'subject': '主体',
  'carries a team identifier': '带团队标识符',
  'its token is the hash of': '它的令牌是……的哈希',
  'organization': '机构',
  'What the strings alone say this machine can do': '仅凭这些字符串，这台机器能做什么',
  "Each bundle id is split into words and tested against 6 rules written in this page's source. The rules contain generic capability words only — no vendor, no product, nothing taken from this store — so they match 47 of 541 records (9%) and miss everything that is branded rather than described. Click a bar for the records behind it; the patterns themselves are in the table.":
    '每个 bundle id 都拆成词，再去套这一页源码里写的 6 条规则。规则里只有通用的能力词——没有厂商、没有产品、也没有从存储库里取的任何东西——所以它们只命中 541 条记录里的 47 条（9%），凡是靠品牌而不靠描述的都漏掉。点柱子看它背后的记录；规则本身在表里。',
  'Credential vaults & key stores': '凭据保险箱与密钥库',
  'Messaging, mail & calling': '消息、邮件与通话',
  'Browsers & web engines': '浏览器与 Web 引擎',
  'Developer & AI tooling': '开发与 AI 工具',
  'Finance & payments': '金融与支付',
  'VPN, proxy & tunnels': 'VPN、代理与隧道',
  'capability class': '能力类别',
  'records matched': '命中的记录',
  'what this kind of app holds': '这类应用装着什么',
  'pattern': '规则',
  'passwords and keys': '密码与密钥',
  'messages and calls': '消息与通话',
  'browsing sessions and saved logins': '浏览会话与已存登录信息',
  'code and developer credentials': '代码与开发者凭据',
  'financial accounts': '金融账户',
  'network tunnels': '网络隧道',
  'Who wrote the software, read off the identifier': '谁写的这个软件，从标识符上就能读出来',
  'The reverse-DNS prefix of a bundle id names its vendor without any lookup. 94 distinct vendor prefixes appear across the inventory; the largest carries 325 records (60%). Top 12 shown; the table has all 94.':
    'bundle id 的反向 DNS 前缀不需要查任何东西就点出了厂商。整份清单里出现 94 个不同厂商前缀；最大的一个带着 325 条记录（60%）。这里只展示前 12 个，表里有全部 94 个。',
  'vendor prefix': '厂商前缀',
  'records': '记录数',
  '(not charted)': '（未画入图）',
  'The publisher edge the graph drew for itself': '图谱自己画出来的发行商边',
  '321 of 541 applications carry a "published by" edge to an organization entity in this same graph; 220 carry none. 5 of the 14 publisher entities share a display name with another, so a rollup keyed on the name silently merges entities the graph keeps apart.':
    '541 个应用里有 321 个带着一条「published by」边，连到同一张图里的某个机构实体；另外 220 个没有。14 个发行商实体里有 5 个与另一个共用同一个显示名，所以按名字做汇总会把图谱特意分开的实体悄悄并成一个。',
  'publisher entity': '发行商实体',
  'applications': '应用数',
  'The full inventory, as the store holds it': '完整清单，按存储库的原样',
  'Every application record, with the plaintext bundle id, the display name the graph resolved, the publisher edge and the stored token. 541 of 541 carry a display name and 127 additionally carry a team-qualified application identifier. A generic suffix rule marks 178 of the records as support processes rather than things a person launches, so a count of "apps installed" taken from this table without that filter is inflated.':
    '每一条应用记录，都带明文 bundle id、图谱解析出的显示名、发行商边和已存令牌。541 条全部（541/541）带显示名，另有 127 条还带团队限定的应用标识符。一条通用的后缀规则把其中 178 条标为支持进程，而不是人手动启动的东西；所以直接从这个表里数「已安装应用」而不加这层过滤，数字会偏高。',
  'support processes (helper, agent, daemon, extension…)': '支持进程（helper、agent、daemon、extension…）',
  'everything else': '其余全部',
  'bundle id': 'bundle id',
  'publisher': '发行商',
  'first asserted': '首次断言',
  'stored token': '已存令牌',
  'When the graph wrote each application down': '图谱是什么时候把每个应用记下来的',
  'The timestamp on a bundle-id fact is when the graph asserted it, not when the app was installed. The busiest month carries 359 of 541 records (66%), which looks like one bulk write rather than 359 installs. 182 records were asserted after it.':
    'bundle-id 事实上的时间戳是图谱断言它的时刻，不是应用被安装的时刻。最忙的一个月带着 541 条记录里的 359 条（66%），看起来像一次批量写入，而不是 359 次安装。此后又断言了 182 条。',
  'records first asserted': '首次断言的记录',
  "App ids in the activity logs, against this Mac's inventory": '活动日志里的应用 id，对照这台 Mac 的清单',
  "Scanning both artifact stores for a column that names an application turns up 2 logs and 16 distinct bundle ids. 5 of those are in this Mac's inventory and 11 are not. An id missing from the inventory is not by itself an app on another device; the inventory may not list system components. Where a log has columns such as isLocal or remoteDeviceId, their meaning is not documented, so iKnow does not use them to place an app on a device.":
    '在两个 artifact 存储库里找「用某列点名某个应用」的地方，扫出 2 个日志和 16 个不同 bundle id。其中 5 个在这台 Mac 的清单里，11 个不在。某个 id 不在清单里，本身并不说明它是另一台设备上的应用；清单可能压根不列系统组件。日志里若有 isLocal 或 remoteDeviceId 这类列，它们的含义没有文档说明，所以 iKnow 不用它们把应用判定到某台设备上。',
  "also in this Mac's inventory": '也在这台 Mac 的清单里',
  "not in this Mac's inventory": '不在这台 Mac 的清单里',
  'logs it appears in': '出现在几个日志里',
  "in this Mac's inventory": '在这台 Mac 的清单里',
  'tokens re-derived from this file alone': '仅凭这个文件重算出来的令牌',
  'records a capability word matched': '命中某个能力词的记录',
};
