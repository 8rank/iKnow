/* dict-faces.js — 人脸索引页（faces.js）。 */

export default {
  'Photo face clusters': '照片人脸簇',
  'Your Mac keeps a face index of the people in your photo library':
    '你的 Mac 为照片库里的每个人建了一份人脸索引',
  'The reference that binds a person in the graph to a face cluster in Photos is plaintext, not a hash, so iKnow can join them with one string comparison. This page counts how many of those faces have a name, and draws who appears in photos with whom (iKnow’s analysis).':
    '把图谱里的一个人绑定到照片里的一个人脸簇，用的那个引用是明文而不是哈希，所以 iKnow 用一次字符串比较就能把它们对上。这一页统计其中有多少张脸有名字，并画出谁和谁一同出现在照片里（iKnow 的分析）。',
  'face clusters the graph points at can be given a name anywhere on this machine':
    '图谱指向的人脸簇中，能在这台机器上任何地方找到名字的有多少',
  'Every one of the 17 references resolves into the photo library — the identifier is plaintext, and the match rate is 100%. What the graph cannot do is say who any of them are: 1 carry a name in the graph, 1 is named inside Photos, and the two sets are the same cluster.':
    '17 个引用全部能在照片库里对上——标识符是明文，命中率 100%。图谱做不到的是说出它们是谁：图谱里 1 个带名字，照片里有 1 个被命名，而且两边指的是同一个簇。',
  'face clusters referenced by the graph': '被图谱引用的人脸簇',
  'out of 551 clusters Photos holds, 398 of which have at least one face in them':
    '照片库共 551 个簇，其中 398 个至少有一张脸',
  'of those that carry a dialable handle': '其中带有可拨号联系方式的',
  'and 1 carry a Contacts card reference': '另有 1 个带通讯录卡片引用',
  'faces detected and stored': '已检出并存储的人脸',
  '2,119 of them assigned to a cluster, 2,174 with a stored faceprint (1.8 MB)':
    '其中 2,119 张归入了簇，2,174 张存有面部特征模板（1.8 MB）',
  'people in the co-appearance network': '同框网络里的人',
  'linked by 633 co-appearance edges over 149 photographs holding more than one face · the messaging store reaches 66 handles':
    '由 633 条同框边相连，分布在 149 张含一张以上人脸的照片上 · 消息库能触达 66 个联系方式',
  'The face reference is plaintext, not a hash': '人脸引用是明文，不是哈希',
  'Every store that carries the identifier, and whether it resolves':
    '每个带着这个标识符的存储库，以及它是否对得上',
  'Measured now: all 17 distinct identifiers are 43 characters drawn from a 19-character alphabet — "-/0123456789ABCDEFL" — where base64 needs 64. Decoding one as base64 yields 29 bytes, not the 32 a SHA-256 would give, because the decoder silently drops the characters that are not in its alphabet. That is why it passes for a hash: an unpadded base64 of a 32-byte hash is also this length. Compared as plain text against the photo library\'s own person identifiers, every store here resolves at 100%.':
    '实测：17 个不同的标识符都是 43 个字符，取自一个只有 19 个字符的字母表——"-/0123456789ABCDEFL"——而 base64 需要 64 个。按 base64 解码只得到 29 字节，不是 SHA-256 该给的 32 字节，因为解码器会悄悄丢掉不在它字母表里的字符。正因如此它才冒充成了哈希：32 字节哈希的无填充 base64 也正好是这个长度。把这些标识符当明文，去和照片库自己的人物标识符比较，这里每个存储库都能 100% 对上。',
  'rows carrying it': '带该标识符的行',
  'distinct identifiers': '不同标识符',
  'stored forms': '存储形态',
  'resolved in Photos': '在照片库中对上',
  'What the value is made of': '这个值由什么组成',
  'The shape below is the real value with every hexadecimal digit replaced by x, so the structure is visible and no identifier is. All 17 take this one shape: a 36-character identifier, 17 of them distinct, followed by a 7-character library-scope marker that is the same on every value. A hash would not have a constant tail, and it would not be built from hexadecimal.':
    '下面这个形状是真实取值，只把每个十六进制位换成了 x，这样结构能看见、标识符看不见。17 个全部是这个形状：先是 36 个字符的标识符（17 个各不相同），后面接 7 个字符的照片库范围标记（每个值都一样）。哈希不会有一截固定的尾巴，也不会只用十六进制字符构成。',
  'x = one hexadecimal digit · everything else is literal ·':
    'x = 一个十六进制位 · 其余字符都是字面量 ·',
  '17 of 17 values take this shape': '17 个取值全是这个形状',
  'identifier · 36 chars': '标识符 · 36 个字符',
  'constant scope · /L0/070 · 1 distinct': '固定范围 · /L0/070 · 1 种取值',
  'length in characters': '字符长度',
  'alphabet actually used': '实际用到的字母表',
  'alphabet size': '字母表大小',
  '19 (base64 uses 64)': '19（base64 用 64）',
  'identifier part': '标识符部分',
  '36 chars, 17 distinct': '36 个字符，17 种取值',
  'constant scope suffix': '固定范围后缀',
  '7 chars, 1 distinct value': '7 个字符，1 种取值',
  'bytes from a base64 decode': 'base64 解码得到的字节数',
  'bytes a SHA-256 would give': 'SHA-256 应有的字节数',
  'How the binding is written: "has visual identifier"':
    '这个绑定是怎么写的：「has visual identifier」',
  'The face link is not a plain attribute — it is a reified statement, one row per facet, all sharing a statement id. The facets are shown by how many distinct values each one holds, which is what separates the facet that identifies a cluster from the two that label the statement. Every facet here was asserted by Photos (face clusters) at a confidence of 0.900, identical on every row — so confidence separates nothing here. The same identifier is also written twice more on the same subject, under "same as" and under "identifier". All of it sits in the stable_graph layer, and none of it in a retracted one.':
    '这条人脸连线不是普通属性——它是一条具体化陈述，每个分面一行，共享同一个陈述 id。分面按各自有多少种不同取值来展示，这也正好把「标识某个簇」的那个分面和「给这条陈述加标签」的两个分面区分开。这里每个分面都由照片（人脸簇）在置信度 0.900 下断言，每一行都一样——所以置信度在这里区分不出任何东西。同一个标识符还在同一个主体上又写了两次，分别挂在「same as」和「identifier」下。这些全部落在 stable_graph 层，撤回层里一个也没有。',
  'association reason': '关联原因',
  'visual identifier': '视觉标识符',
  'distinct values': '不同取值',
  'ingest source': '采集来源',
  'Why the machine says it made each link': '机器为什么说它建了这些连线',
  'Every binding carries a stated reason. 16 of 17 read "association:identifierNoMatch". The projection that records a person rejecting one of these guesses holds 0 rows, so not one of these assertions has ever been challenged.':
    '每个绑定都写明了一个理由。17 个里有 16 个写的是「association:identifierNoMatch」。记录本人否决这类猜测的那张投影表是 0 行，所以这些断言一条都没被推翻过。',
  'stated reason': '写明的原因',
  'How many of the faces it can name': '有多少张脸它能叫出名字',
  'What else the graph can attach to a face': '图谱还能往一张脸上挂什么',
  'One bar per thing that can come attached to a face cluster, counted against the same denominator: the 17 clusters the graph references. The question is whether these clusters are joined to names, phones and family scores. The closeness score is true of 17. The name is true of 1. The phone number is true of 1. Colour marks how far each bar falls short of the denominator and carries no other meaning.':
    '能挂到人脸簇上的每样东西各占一根柱子，都按同一个分母计数：图谱引用的那 17 个簇。要问的是这些簇有没有接上名字、电话号码和亲属分数。亲密度分数 17 个都有。名字 1 个有。电话号码 1 个有。颜色只表示这根柱子离分母还差多远，没有别的含义。',
  'true of every referenced cluster': '每个被引用的簇都成立',
  'true of a minority': '少数成立',
  'true of almost none': '几乎没有成立',
  'a Photos face cluster': '一个照片人脸簇',
  'a kinship / closeness score': '一个亲属／亲密度分数',
  'a name of any kind': '任何一种名字',
  'a Contacts card reference': '一个通讯录卡片引用',
  'a phone or mail handle': '一个电话或邮箱联系方式',
  'face + name + card + handle together': '脸 + 名字 + 卡片 + 联系方式 齐备',
  'what the graph can attach': '图谱能挂上的东西',
  'share of referenced': '占被引用数量比例',
  'Which name predicate, if any, fires': '哪个名字谓词（如果有）会命中',
  'The graph has three predicates that can hold a display name. Across the 17 face-bound people, this is how often each one is present. Inside the photo library itself the picture is the same: 33 of 551 clusters carry a typed-in name, and 14 carry the dictionary that would bridge to a contact card. The naming machinery is built, wired and idle.':
    '图谱有三个谓词可以存放显示名。在 17 个绑定到人脸的实体上，各谓词出现的频率如下图。照片库内部情况也一样：551 个簇里有 33 个带着手输的名字，14 个带着能接到通讯录卡片的字典。这套命名机制已经建好、接上线，但没在用。',
  'first name (PS312)': '名（PS312）',
  'family name (PS441)': '姓（PS441）',
  'face-bound people carrying it': '带该谓词的人脸绑定实体',
  'What it does say about them': '它到底说了它们什么',
  '2 predicates classify the 17 face-bound people; the chart shows the values they hold.':
    '有 2 个谓词给这 17 个绑定到人脸的实体分了类；图里展示它们各自的取值。',
  'person type: Ordinary': '人物类型：普通',
  'person type: Important': '人物类型：重要',
  'photos detection type: human': '照片检出类型：人',
  'stated value': '写明取值',
  'photos detection type': '照片检出类型',
  'The part that is fully populated: who appears with whom': '真正填满的那部分：谁和谁同框',
  'The face co-occurrence graph': '人脸同框图',
  'Two people are linked when they appear in the same photograph. Nothing in this picture came from a contact, a message or a calendar: it is built entirely from 2,119 clustered faces over 149 photographs that hold more than one of them. Node size is the number of faces in that cluster; edge weight is the number of shared photographs. Labels are fragments of each cluster\'s local identifier, because there are no names to show. Clusters the graph itself points at are highlighted; the rest are people the photo library knows about and the graph has never mentioned. Drag to place a node, pinch or ⌘-scroll to zoom; click a node and the cluster opens with its photographs and who it appears with. Each node can wear its own face; that is one photo preview per node read out of the library, so it is off until you ask for it. The table view lists the 60 heaviest edges of 633.':
    '两个人出现在同一张照片里，就连一条线。这张图里的东西没有一样来自通讯录、消息或日历：它完全由 2,119 张归簇的人脸构成，分布在 149 张含一张以上人脸的照片上。节点大小是该簇里的人脸数；边权是共享的照片数。标签是各簇本地标识符的片段，因为根本没有名字可显示。图谱自己指向的簇会高亮；其余的是照片库知道、图谱从没提过的人。拖动可布置节点，双指捏合或 ⌘ 滚轮缩放；点一个节点，该簇就会展开它的照片和同框的人。每个节点还能戴上属于自己的那张脸；那是每个节点一张从照片库读出的预览图，所以默认关闭，你要求时才开。表格视图列出 633 条边里最重的 60 条。',
  'referenced by the graph': '被图谱引用',
  'known only to the photo library': '只有照片库知道',
  'photographs on the nodes — 73 of 73 drawn here have one':
    '节点上的照片——这里画的 73 个全都有',
  'nothing to draw here': '这里没有可画的内容',
  'Pinch or ⌘-scroll to zoom': '双指捏合或 ⌘ 滚轮缩放',
  'shared photographs': '共享照片',
  'The strongest pairs': '最重的那些成对关系',
  'The 24 heaviest edges of 633, by how many photographs the pair share. A heavy edge is a household, a couple, a colleague you are photographed beside — inferred with no name, no handle and no calendar entry. Highlighted where at least one end is a cluster the graph references.':
    '633 条边里最重的 24 条，按两人共享的照片数排。一条重边意味着一个家庭、一对伴侣、一个总和你同框的同事——推出来的依据里没有名字、没有联系方式、也没有日历条目。至少一端是被图谱引用的簇时会高亮。',
  'at least one end referenced by the graph': '至少一端被图谱引用',
  'neither end referenced': '两端都未被引用',
  'Two social networks in the same bundle': '同一个数据包里装着两套社交网络',
  'Both are reconstructed from metadata alone. The messaging store reaches 66 people over 180 messages. The photo library places 256 people in the same frame as somebody else. Different denominators — a handle is an address, a cluster is a face — so the meters are shown against the same axis rather than combined into one chart.':
    '两者都只靠元数据重建。消息库通过 180 条消息触达 66 个人。照片库把 256 个人和别人放进了同一幅画面。分母不同——一个联系方式是一个地址，一个簇是一张脸——所以两个仪表画在同一条轴上，而不是合成一张图。',
  '256 people appear in a photograph with somebody else': '256 个人和别人同框出现在照片里',
  '66 handles exchanged at least one message': '66 个联系方式至少互发过一条消息',
  '17 of those faces are referenced by the graph itself': '其中 17 张脸被图谱自己引用',
  'people reached': '触达的人',
  'photo co-appearance': '照片同框',
  'clustered faces sharing a photograph': '共享照片的归簇人脸',
  'handles with at least one message': '至少一条消息的联系方式',
  'graph face references': '图谱人脸引用',
  'cross-store references in the triple store': '三元组库中的跨存储库引用',
  'How big each face cluster is, and how long it has been watched':
    '每个簇有多大，被观察了多久',
  'The 28 largest clusters': '最大的 28 个簇',
  'Showing the 28 largest of 398 clusters that contain at least one face; the table lists the same capped set. Size is counted from the face rows themselves, never from the cached count the library keeps alongside — that cache can disagree, and the next panel measures by how much. 17 of these clusters are referenced by the graph and are highlighted; the graph does not reference the rest. The largest clusters here span 2026-01-23 to 2026-10-26, so a cluster builds up over time. Click a bar to open the cluster: what Photos calls the person, what the graph binds it to, the photographs it appears in, and who it appears with.':
    '在 398 个至少含一张脸的簇里展示最大的 28 个；表格列的是同一批截断后的集合。大小是从人脸行本身数出来的，绝不用库旁边缓存的那个数字——那个缓存会对不上，下一个面板就量它差多少。这其中有 17 个被图谱引用并高亮；其余图谱没引用。这里最大的几个簇时间跨度从 2026-01-23 到 2026-10-26，说明簇是随时间累积起来的。点一根柱子就能展开该簇：照片怎么称呼这个人、图谱把它绑到了什么、它出现在哪些照片里、又和谁同框。',
  'photo library only': '仅照片库',
  'named in Photos': '照片里已命名',
  'How much of the library the graph actually watches': '图谱其实只盯住了照片库的多少',
  'The graph does not reference clusters at random: it takes the big ones. Its 17 references cover 1,478 of the 2,119 clustered faces — 70% of the face data from 4% of the clusters. 153 of the 551 cluster rows hold no face at all and are excluded from every count on this page.':
    '图谱引用簇不是随机的：它挑大的。它的 17 个引用覆盖了 2,119 张归簇人脸里的 1,478 张——用 4% 的簇拿到了 70% 的人脸数据。551 条簇记录里有 153 条一张脸都没有，本页所有计数都不含它们。',
  '17 of 398 non-empty clusters are referenced': '398 个非空簇里被引用的有 17 个',
  '1,478 of 2,119 clustered faces are inside them': '2,119 张归簇人脸里有 1,478 张在其中',
  '2,119 of 2,174 detected faces reached a cluster at all': '2,174 张检出人脸里有 2,119 张最终归入了簇',
  '2,174 of 2,174 faces carry a stored faceprint (1.8 MB of biometric template)':
    '2,174 张脸全部（2,174）都存有面部特征模板（1.8 MB 生物特征模板）',
  'clusters referenced by the graph': '被图谱引用的簇',
  'faces inside referenced clusters': '被引用簇内的人脸',
  'faces assigned to any cluster': '归入任意簇的人脸',
  'faces with a stored faceprint': '存有面部特征模板的人脸',
  'cluster rows holding no face': '不含人脸的簇记录',
  'Confirmation codes on the clusters the graph references': '被图谱引用的簇上的确认码',
  'Photos keeps a numeric confirmation code on each cluster. No label table for the codes ships in this bundle, and a non-zero code may mean a person confirmed the cluster or that the graph did. Across the 17 clusters the graph references, 2 carry a non-zero code.':
    '照片库在每个簇上存了一个数字确认码。本数据包里没有这些码的标签表，非零码可能表示有人确认过该簇，也可能是图谱自己确认的。图谱引用的 17 个簇里，有 2 个带非零码。',
  'non-zero confirmation code': '非零确认码',
  'confirmation code 0': '确认码 0',
  'confirmation code 2': '确认码 2',
  'confirmation code 1': '确认码 1',
  'confirmation code': '确认码',
  'referenced clusters': '被引用的簇',
  'clusters library-wide': '全库簇数',
  'The cached face count disagrees with the faces, so nothing here uses it':
    '缓存的人脸计数和实际人脸对不上，所以这里一概不用它',
  'The cached count and the real count, where they differ most':
    '缓存计数和真实计数，在差得最厉害的地方',
  'The photo library keeps a face count on each cluster row. It disagrees with the real number of linked faces on 330 of 551 cluster rows, and on 5 of the 17 the graph references. Across the whole library the cache totals 1,088 faces where 2,119 are actually linked — it undercounts by 1,031. Showing the 14 largest disagreements; the bar is the size of the error, not the size of the cluster. Every other number on this page is computed from the join.':
    '照片库在每条簇记录上存了一个人脸计数。它和实际挂上的人脸数对不上：551 条簇记录里有 330 条对不上，图谱引用的 17 个里有 5 个对不上。整个库缓存合计 1,088 张脸，实际挂上是 2,119 张——少算了 1,031 张。这里展示差得最大的 14 条；柱子长度是误差大小，不是簇的大小。本页其他所有数字都是从 join 算出来的。',
  'cached count': '缓存计数',
  'real linked faces': '实际挂上的人脸',
  'How widespread the disagreement is': '这种不一致有多普遍',
  'Reading the cached column instead of counting the join would misstate 60% of the cluster rows in this library: 330 too low and 0 too high.':
    '如果不去数 join 而是直接读缓存列，这个库里 60% 的簇记录都会说错：330 条偏低，0 条偏高。',
  '330 of 551 cluster rows carry a count that differs': '551 条簇记录里有 330 条的计数不一样',
  'cluster rows whose cached count differs': '缓存计数不一致的簇记录',
  'cluster rows in the library': '库里的簇记录',
  'faces the cache claims in total': '缓存声称的人脸总数',
  'faces actually linked in total': '实际挂上的人脸总数',
  'The soft-biometric schema, charted as coverage, never as a profile':
    '软生物特征的表结构，只画覆盖率，绝不画画像',
  'What the face analyser was asked to decide about each face': '人脸分析器被要求判定每张脸的什么',
  'Photos declares 16 soft-biometric attributes on every detected face — apparent age, apparent gender, apparent ethnicity, skin tone, hair, facial hair, glasses, headgear, gaze, expression, pose. The bar is how many of the 2,174 stored faces carry a computed value; zero is this schema\'s "not computed" sentinel, so a bar at zero means the column was never filled in at all. The 13 live columns move together exactly: 1,123 faces carry a value on all of them and 1,051 carry a value on none, which looks like one analysis pass per face. THIS PAGE DOES NOT CHART THE VALUES, and the reason is measurable rather than squeamish: the only label table in this store holds 14 code rows and 0 of them carry a human-readable alias, so every one of these codes is an integer whose meaning is not written down here. A demographic breakdown drawn from them would be this page inventing what the numbers mean. The capability is what is worth seeing, and the capability is the schema.':
    '照片库对每张检出的人脸都声明了 16 个软生物特征属性——表面年龄、表面性别、表面族裔、肤色、发型、胡须、眼镜、头饰、视线、表情、姿态。柱子表示 2,174 张已存人脸里有多少带计算值；这个表结构用 0 作为「未计算」的哨兵值，所以柱子为 0 就意味着这一列从来没被填过。13 个有值的列完全同步变动：1,123 张脸在所有列上都有值，1,051 张在所有列上都没有，看起来每张脸只跑了一遍分析。本页不画这些值，理由是可度量的，而不是拘谨：这个库里唯一的标签表只有 14 行码，其中 0 行带人类可读的别名，所以每个码都只是一个整数，含义在这里没有写下来。拿它们画人口构成，等于这一页凭空替这些数字定义含义。值得看的是能力本身，而能力就是这个表结构。',
  'computed on part of the library': '在部分照片上计算过',
  'never computed on any face': '任何一张脸上都没算过',
  'apparent age': '表面年龄',
  'apparent gender': '表面性别',
  'apparent ethnicity': '表面族裔',
  'eyes open or shut': '睁眼或闭眼',
  'gaze direction': '视线方向',
  'faces with a computed value': '带计算值的人脸',
  'distinct codes stored': '存储的不同码值',
  'How often the per-face values reach the cluster': '逐脸的值有多常常上升到簇这一层',
  'A value on a face is one thing; a value on the cluster, which is the person, is another. Across 551 clusters, the fullest cluster-level column carries a value on 8 of them, from 1,123 analysed faces. Whether the step that fills them has run is not something iKnow can tell from here. The 2 genuine booleans are not part of this and are counted separately: zero means "no", not "unknown".':
    '一张脸上的值是一回事；簇（也就是这个人）上的值又是另一回事。551 个簇里，填得最满的簇级列也只有 8 个簇有值，而这是从 1,123 张已分析人脸来的。填这些值的那一步到底跑没跑过，iKnow 从这里看不出来。那 2 个真正的布尔值不属于这一套，单独计数：0 表示「否」，不是「未知」。',
  'apparent age — 5 of 551 clusters carry a value': '表面年龄——551 个簇里有 5 个带值',
  'apparent gender — 8 of 551 clusters carry a value': '表面性别——551 个簇里有 8 个带值',
  'is smiling — 71 of 2,174 faces (a real boolean, not a sentinel)':
    '是否在微笑——2,174 张脸里有 71 张（真布尔值，不是哨兵值）',
  'wearing a face mask — 284 of 2,174 faces (a real boolean, not a sentinel)':
    '是否戴口罩——2,174 张脸里有 284 张（真布尔值，不是哨兵值）',
  'wearing a face mask': '是否戴口罩',
  'Where the photographs were taken': '照片是在哪里拍的',
  '475 of 2,840 photographs carry a latitude in the valid range': '2,840 张照片里有 475 张带着有效范围内的纬度',
  'Counted as rows whose latitude lies between −90 and 90. iKnow counts them and does not draw them.':
    '按纬度落在 −90 到 90 之间的行计数。iKnow 只数它们，不画它们。',
  'The time zone recorded with each photograph': '每张照片记录的时区',
  '2 distinct zones across 2,550 photographs. A zone is coarse, but it can hint at travel.':
    '2,550 张照片分布在 2 个不同时区。时区很粗，但能提示出行踪。',
  'How much of this the library has been accumulating, and for how long':
    '照片库累积了多少，累积了多久',
  'Photographs and videos per month': '每月照片与视频',
  '2,801 untrashed assets, 91 of them video, across 13 months that hold anything — drawn over the full 43-month span so the empty months read as empty rather than being closed up. The busiest month holds 1,465 assets. Volume and the number of distinct people are different measures on different scales, so they are two charts, not one chart with two axes.':
    '2,801 个未删除素材，其中 91 个是视频，分布在 13 个有内容的月份——整条轴按 43 个月画满，让空月份真的看起来是空的，而不是被挤掉。最忙的一个月有 1,465 个素材。数量和不同人数是两种不同尺度的度量，所以这里是两张图，不是一张双轴图。',
  'assets containing a face': '含人脸的素材',
  'distinct clusters seen': '出现过的不同簇',
  '1+ shared — 256 people, 633 links': '共享 1 张以上 — 256 人，633 条连线',
  '2+ shared — 73 people, 116 links': '共享 2 张以上 — 73 人，116 条连线',
  '3+ shared — 21 people, 25 links': '共享 3 张以上 — 21 人，25 条连线',
  '5+ shared — 3 people, 2 links': '共享 5 张以上 — 3 人，2 条连线',
  'The narratives the device wrote about this life without being asked':
    '设备没被要求就自己写下的、关于这段生活的叙述',
  'Auto-generated Memories by category': '自动生成的「回忆」，按类别',
  '36 Memories, 36 of them carrying a machine-written title. Category codes are numeric because no label table for them ships in this bundle, so the page does not name them. The view counter reads zero on every row, yet 1 of these Memories have a non-zero play count totalling 1, so the view counter does not track viewing here and the page does not chart it.':
    '36 条「回忆」，其中 36 条带着机器写的标题。类别是数字码，因为本数据包里没有它们的标签表，所以这一页不给它们命名。每一行的浏览计数都是 0，可是其中有 1 条「回忆」的播放次数非零、合计 1 次，说明这个浏览计数器在这里并不跟踪观看，本页也就不画它。',
  'What happened to them': '它们后来怎么了',
  'The informative signals are the ones that record a human reacting. 0 of 36 Memories were rejected, 1 were played, 0 shared, and 0 carry a last-viewed date. Between them they curate 310 distinct photographs through 814 links — the same photographs, re-cut into 36 stories.':
    '有信息量的是那些记录「人做了什么反应」的信号。36 条「回忆」里 0 条被否决，1 条被播放，0 条被分享，0 条带最后浏览日期。它们通过 814 条链接挑选了 310 张不同的照片——同一批照片，被重新剪成 36 个故事。',
  '36 of 36 carry a machine-written title': '36 条全部（36 条）带机器写的标题',
  '1 were played at least once (1 plays in total)': '1 条至少播放过一次（共播放 1 次）',
  '0 were rejected': '0 条被否决',
  '0 have a non-zero view count': '0 条浏览计数非零',
  'share of all': '占全部比例',
  'carry a machine-written title': '带机器写的标题',
  'played at least once': '至少播放过一次',
  'carry a last-viewed date': '带最后浏览日期',
  'non-zero view count': '浏览计数非零',
  'The scene classifier needs two hops, and the short path lies':
    '场景分类器要经过两跳，走捷径会给出假答案',
  'The scene classes covering most of the library, at confidence 0.500 and above':
    '覆盖照片库大部分内容的场景类别，置信度 0.500 及以上',
  '120,215 scene classifications sit on this library, mean confidence 0.391 — so an unthresholded chart is noise, and this one is cut at 0.500. The classification table has no direct link to a photograph: it points at an analysis-attributes row, which points at the asset. Taking the short path does not return nothing, which would be obvious — it returns 47,338 rows over 2,527 assets against the correct 0 rows over 0, a plausible-looking answer about the wrong photographs. Showing the top 0 of 0 real scene/type pairs. The codes stay numeric because no scene taxonomy ships in this bundle.':
    '这个照片库上有 120,215 条场景分类，平均置信度 0.391——所以不设阈值画出来就是噪声，这里按 0.500 截断。分类表并不直接连到照片：它指向一条分析属性行，那一行才指向素材。走捷径不会返回空（那太明显了）——它会返回 47,338 行、涉及 2,527 个素材，而正确答案是 0 行、0 个，看起来合理，说的却是别的照片。这里展示 0 个真实场景／类型对的前 0 个。码值保持数字，因为本数据包里没有场景分类表。',
  'scene classes': '场景类别',
  'derived / sentinel codes, kept separate': '派生／哨兵码值，单独列出',
  'classification type': '分类类型',
  'classifications': '分类数',
  'mean confidence': '平均置信度',
  'The hop that has to be taken': '必须走的那一跳',
  'The bridge table is exactly one row per photograph — 2,840 rows over 2,840 assets — which is why the wrong join looks right: the identifiers are dense integers in the same range, so they match, just not with the photograph you meant. 0 of the 0 pairs above the threshold are codes crowding the top of the signed 32-bit range; they reach up to 0 photographs and would own the head of any naive ranking, so they are segregated rather than dropped.':
    '桥表恰好每张照片一行——2,840 行对应 2,840 个素材——所以错的那个 join 看起来是对的：这些标识符是同一区间里的密集整数，于是它们能对上，只是对的不是你想的那张照片。阈值之上的 0 对里有 0 个是挤在有符号 32 位高位的码值；它们能覆盖到 0 张照片，却会占住任何朴素排名的头部，所以被单独隔开而不是直接丢掉。',
  'the correct path': '正确的路径',
  'the short path, answering about other photographs': '捷径：回答的是别的照片',
  'the library itself, for scale': '照片库本身，作为参照',
  'correct two-hop join': '正确的两跳 join',
  '0 photographs': '0 张照片',
  'short path, wrong answer': '捷径，错误答案',
  '2,527 photographs': '2,527 张照片',
  'photographs in the library': '照片库里的照片',
  '2,840 photographs': '2,840 张照片',
  'rows returned': '返回行数',
  'distinct photographs': '不同照片',
  'classification → analysis attributes → asset': '分类 → 分析属性 → 素材',
  'classification → asset directly': '分类 → 直接到素材',
  'analysis-attribute rows in the library': '库里的分析属性行',
};

