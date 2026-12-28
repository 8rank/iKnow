/* dict-kinship.js — 亲属关系记分卡（kinship.js）。 */

export default {
  'Kinship scorecard': '亲属关系记分卡',
  'What it concluded': '它得出了什么',
  'Inferred relationships': '推断出的关系',
  'Your Mac scores the people it knows on how likely each one is to be family, and writes the scores down':
    '你的 Mac 会按「成为家人的可能性」给认识的人打分，而且把分数写了下来',
  'One table on this machine holds a score per relationship column for each person the device chose to score. By the model’s shipped feature list, its inputs include things you declared (a relation or a shared address on a Contacts card, a favourite, an emergency contact, Family Sharing) and how often you message, call and appear in photos with each person. Nobody typed the scores themselves.':
    '这台机器上有一张表，为设备选中打分的每个人，在每个「关系列」上都存了一个分数。按模型随附的特征清单，它的输入包括你声明过的信息（通讯录卡片上的亲属关系或共用地址、星标联系人、紧急联系人、家人共享），以及你和每个人发消息、通话、同框出现的频率。这些分数没有一个是人手动填的。',
  ' † marks what the live graph no longer holds, a name or a check: it is read from the withdrawn rows in expired_stable_graph, under the same entity id the scorecard scores, for people with no live row left.':
    ' † 表示活图谱已不再持有这项内容（一个名字，或一项检查）：它读自 expired_stable_graph 里被撤回的行，用的是记分卡打分时那同一个实体 id，对应那些一行都不剩的人。',
  'No row carries all of them.': '没有任何一行全中。',
  'One row carries all of them.': '有一行全中了。',
  '§ rows carry all of them.': '有 § 行全中了。',
  'people carry a relationship score in this one table': '人在这同一张表里带着关系分数',
  '§ score columns each · § of them ranked on this page, with the device owner’s own row excluded from every ordering':
    '各有 § 个分数列 · 本页对其中 § 个排序，所有排序都排除了设备主人自己那一行',
  'at or above iKnow’s 0.5 cut on §': '在 § 上达到或超过 iKnow 的 0.5 阈值',
  '§ of § ranked people': '§ / § 位被排序的人',
  'columns that never fired': '从未触发的列',
  ' — zero on every row': ' — 每一行都是零',
  'specific relationship claims': '指名亲属关系的断言',
  'over § people, in § named columns': '涉及 § 人，分布在 § 个具名列上',
  'distinct values in the whole table': '整张表里的不同取值',
  'never used — zero on all § rows': '从未使用 —— 全部 § 行都是零',
  'people scored above zero, of §': '分数大于零的人，共 §',
  'highest score in this column': '这一列的最高分',
  'at or above iKnow’s 0.5 cut': '达到或超过 iKnow 的 0.5 阈值',
  'Every person, every column': '每个人，每一列',
  'Sorted by §, the broadest head. Showing the top § of § ranked people — the table view lists all of them. Axis labels are abbreviated: §. § of the § columns (§) run flat grey from top to bottom because they are zero on every row of the table — nobody was scored low there, the columns were never used at all. § of § people resolve to a name in the live graph and § more to a name only the retraction archive holds; the rest are scored anonymously and still ranked.':
    '按 § 排序，那是覆盖面最广的总列。显示 § / § 位被排序的人 —— 表格视图会全部列出。坐标轴标签做了缩写：§。§ 个列中有 § 个（§）从上到下都是灰的，因为它们在每一行都是零 —— 不是有人被打低分，而是这些列根本没用过。§ / § 人能在活图谱里解析到名字，另有 § 人只能解析到撤回归档里的名字；其余的则是匿名打分，但照样参与排序。',
  '§ — § of § people reach 0.5 (highest score on this column: §)':
    '§ — § / § 人达到 0.5（这一列的最高分：§）',
  'None of the § columns that name a specific relationship reaches 0.5 here.':
    '§ 个指名亲属关系的列，没有一个在这里达到 0.5。',
  '§ of the § columns that name a specific relationship reach 0.5 here.':
    '§ 个指名亲属关系的列中，有 § 个在这里达到 0.5。',
  'People at or above iKnow’s 0.5 cut on §': '在 § 上达到或超过 iKnow 0.5 阈值的人',
  'The bands the scored people fall into. The 0.5 cut is iKnow’s; the store applies no cut of its own. Bands at or above it are highlighted, the rest greyed. The ranking excludes you.':
    '被打分的人落在哪些区间。0.5 这条线是 iKnow 画的，存储库本身不划线。达到或超过它的区间会高亮，其余置灰。排序不含你自己。',
  'share of ranked': '占被排序者的比例',
  'Where iKnow’s 0.5 cut falls on every column that ever fired':
    'iKnow 的 0.5 阈值在每一个曾触发过的列上落在哪里',
  'One meter per live column, all against the same denominator: the § ranked people. §':
    '每个仍在用的列一条量表，分母统一：§ 位被排序的人。§',
  'people above zero': '分数大于零的人',
  'people at or above 0.5': '达到或超过 0.5 的人',
  'Relationship columns that score a person above zero': '把某人打到零分以上的关系列',
  'Every non-zero cell in a column that names a specific relationship: § claims over § people. The bar is not a confidence — it is how many relationship columns score that person above zero. § of the § have more than one.':
    '每个指名亲属关系的列里所有非零单元格：§ 条断言，涉及 § 人。柱子不是置信度 —— 而是有多少个关系列把这个人打到了零以上。§ / § 个这样的人不止一个列。',
  '§ equal§ the sum of other columns on every row here. That is arithmetic measured on this Mac, not a statement about how the store computes them: with few people scored and few distinct score values, a sum can hold by coincidence. § flagged in the table and never dropped.':
    '§ 在这里的每一行上都等于其它列的和。这是在这台 Mac 上量出来的算术关系，并不代表存储库就是这么算的：被打分的人少、取值种类也少，一个和完全可能凑巧成立。§ 在表里加了标记，但没有被丢掉。',
  'The owner’s own row is excluded.§': '主人自己那一行已排除。§',
  'relationship columns above zero for this person': '这个人在多少个关系列上大于零',
  'exact sum of other columns': '恰好等于其它列之和',
  'identical column(s)': '取值完全相同的列',
  'reachable handle': '可用的联系方式',
  'photo face cluster': '照片人脸簇',
  'Its values are identical, row for row, to the § column§ across all § rows.':
    '它的取值逐行与 § 列完全相同，覆盖全部 § 行。',
  'The § column, next to iKnow’s checks': '§ 列，与 iKnow 的检查并排',
  'The specific columns, next to iKnow’s checks': '那几个具体列，与 iKnow 的检查并排',
  'The § column tops out at §, with § people at that one value. §':
    '§ 列的最高分是 §，有 § 人停在那同一个值上。§',
  'iKnow’s checks are a separate test. Each bar counts how many of the § checks that person passes: §. The group the store holds as an entity has § members, the Family-Sharing circle is § shared token§, and the contact ranking is drawn from the § people whose handles resolve into the communication log. §§':
    'iKnow 的检查是另一套测试。每根柱子数的是这个人通过了几项（共 § 项）：§。存储库当作实体持有的那个群组有 § 位成员，家人共享圈是 § 个共享 token§，联系人排序则取自 § 个联系方式能解析进通信日志的人。§§',
  'of § iKnow checks': '共 § 项 iKnow 检查',
  ', § of them only in the retraction archive': '，其中 § 只存在于撤回归档',
  '§ score': '§ 分',
  'claim score': '断言分数',

  /* ---------- 结构检验 ---------- */
  'Are the broad heads sums of the columns beside them?': '那些总列，是旁边这些列的和吗？',
  'If the wide heads were rollups of the specific columns, each would equal a sum of them. Each decomposition is tested against every row; the meters show how often it fails. On some rows the head comes out lower than the parts it would contain, which no sum can do. Where a decomposition fails, adding a head to its parts double-counts. Exact sums that do hold were found by searching every combination of up to three live columns; they are listed in the next panel.':
    '如果那些宽口径的总列是具体列的汇总，它就该等于某几列之和。每一种拆法都逐行验算过，量表显示它有多常不成立。有些行上总列比它该包含的那些部分还小 —— 任何求和都做不到这一点。拆法一旦不成立，把总列和它的组成部分相加就会重复计数。真正成立的和，是把所有「最多三项」的列组合都搜过一遍之后找到的，列在下一个面板里。',
  '§ = § — fails on § of § rows, and on § of them the head comes out BELOW its own parts':
    '§ = § —— 在 § / § 行上不成立，其中 § 行总列比自己该包含的部分还低',
  'tested decomposition': '检验过的拆法',
  'rows tested': '检验的行数',
  'rows where it fails': '不成立的行数',
  'rows where the head is below the sum': '总列低于其和的行数',

  /* ---------- 每列分布 ---------- */
  'What each column actually holds': '每个列里到底装了什么',
  'Population per column over all § rows. § draw no bar: no one on this Mac has a score there; the columns exist in the schema. § The columns whose value vectors are identical row for row: §.':
    '全部 § 行里每列的人口分布。§ 不画柱子：这台 Mac 上没有人在那里有分数，这些列只存在于 schema 里。§ 取值向量逐行完全相同的列：§。',
  'never used on this device': '这台设备上从未使用',
  'never used': '从未使用',
  'identical to': '与……完全相同',
  'exact sum of': '恰好等于……之和',

  /* ---------- 取值分布 ---------- */
  'The scores take § distinct non-zero values': '这些分数只取了 § 个不同的非零值',
  'Every non-zero cell in the table, grouped by its exact value. The top § values account for § of the § non-zero cells (§); the whole table uses only § distinct non-zero values across § cells. A tall bar is one value repeated across many people, possibly what the classifier gives when it has little to go on. A value here should not be read as a percentage chance, and a low one not as a denial. Showing the top §; the table lists every value.':
    '表里所有非零单元格，按其精确取值分组。最高的 § 个取值占用了 § / § 个非零单元格（§）；整张表在 § 个单元格里只用到 § 个不同的非零值。柱子高，说明这个值被很多人重复拿到，这很可能是分类器在没什么可依据时给出的结果。这里的数值不能当成概率百分比来读，低分也不代表否定。显示前 § 个，表格会列出全部取值。',
  'cells at this value': '取这个值的单元格',
  'share of non-zero cells': '占非零单元格的比例',

  /* ---------- 证据 ---------- */
  'Which observed facts the tagger actually looked at': '打标签的模型实际看过哪些观察到的事实',
  'The feature store keeps one row per person per question the tagger asked, and the answer is a binary property-list blob, decoded here at request time. A row means the question was ASKED about that person — nothing more. § of the § scored people went through this pass at all, and the entire question set is § items long: §. The shipped model takes other inputs too, so this list is not the whole basis for a score.':
    '特征库里，每个人每个被问过的问题存一行，答案是一个二进制的 plist blob，这里在请求时解码。有这一行，只说明这个问题被问过 —— 仅此而已。§ / § 个被打分的人走过了这一趟，整个问题集一共 § 项：§。随附的模型还有别的输入，所以这份清单并不是打分的全部依据。',
  'people the question was asked about': '被问过这个问题的人',
  'observed fact': '观察到的事实',
  'people evaluated': '被评估的人',
  'came back true': '结果为真',
  'came back false': '结果为假',
  'answer values': '答案取值',
  'How many of the answers were yes': '有多少答案是「是」',
  'The same ledger counting only the answers that came back true. § the widest gap is §, asked about § people and true for §. Counting rows instead of answers would count § times as many facts.':
    '同一份账，只统计结果为真的答案。§ 差距最大的是 §，问过 § 人，其中为真的 § 人。如果按行而不是按答案来数，会把事实多算 § 倍。',
  'None of the answers came back true.': '没有一个答案为真。',
  'people the fact is true for': '该事实为真的人',
  'true share': '为真比例',
  'Facts whose answer is a category rather than a yes/no carry an opaque knowledge-base identifier; they count as answered here and their values are in the table above.':
    '答案是一个类别而不是「是/否」的事实，会带一个不透明的知识库标识符；在这里它们算作已回答，具体取值见上面的表。',
  'The feature store holds nothing on this device, so the evidence behind the scores cannot be reconstructed here. The scores themselves remain, unexplained.':
    '这台设备上的特征库是空的，所以分数背后的证据无法在这里重建。分数还在，但无从解释。',
  'no evidence rows captured in this snapshot': '这份快照里没有抓到任何证据行',

  /* ---------- 建模深度 ---------- */
  'How deep the modelling actually goes': '这套建模到底做到多深',
  'Three populations out of the same machinery. Everyone gets a score. A subset gets the discrete-fact pass. A smaller group gets the full behavioural profile — § features per person. § of the scored rows point at entities that no longer exist in the live graph: the score is still there, the entity is not.':
    '同一套机器产出三群人。所有人都拿到一个分数；其中一部分走过了离散事实这一趟；更小的一群拿到了完整的行为画像 —— 每人 § 个特征。被打分的行里有 § 指向的实体已经不在活图谱里：分数还在，实体没了。',
  'carry a relationship score': '带关系分数',
  'resolve to a live graph entity': '能解析到活图谱实体',
  'resolve to a name in the live graph': '能在活图谱里解析到名字',
  'named only in the retraction archive': '只在撤回归档里有名字',
  'went through the fact pass': '走过了事实这一趟',
  'went through the discrete-fact pass': '走过了离散事实这一趟',
  'have the full behavioural profile': '拥有完整行为画像',
  'have all § behavioural features': '拥有全部 § 个行为特征',
  'exist only among retracted facts': '只存在于已撤回的事实里',
  'share of scored': '占被打分者的比例',
  'population': '人群',
};
