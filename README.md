<p align="center">
  <img src="public/logo.svg" width="88" alt="">
</p>

<h1 align="center">iKnow</h1>

<p align="center">See what your Mac knows about you.</p>

> **中文界面分支 / Chinese UI branch.** 这是 [8rank/iKnow](https://github.com/8rank/iKnow) 的非官方分支，在原版之上加了一层中英文界面切换：页面逻辑与英文原文一行未改，翻译作用在渲染后的 DOM 上。详见[中文界面](#中文界面--chinese-interface)。
>
> This is an unofficial branch of [8rank/iKnow](https://github.com/8rank/iKnow)
> that adds a Chinese interface layer on top of the original. No page logic and
> no English copy was changed — the translation is applied to the rendered DOM,
> so English is still the source of truth. See
> [Chinese interface](#中文界面--chinese-interface).

<p align="center">
  <img src="docs/zh-cn-ui.png" width="920" alt="中文界面：置信度页面，侧边栏、标题、图注与图例全部为中文">
</p>

<p align="center"><sub>截图取自开发者的机器，侧边栏底部的「分享时脱敏」已打开；其中的计数是那台机器的真实数字，不是示例数据。</sub></p>

macOS builds a knowledge graph about the person who uses it: who you know, how
it decided those people are related to you, who you write to and how often,
whose faces recur in your photos, where you might be next. Check out the [write up](https://8rank.ai/game/apple-intelligence-personal-knowledge-graph).

Apple documents very little of this. The daemon that builds the graph gets a
one-line man page, and there is no user-facing account of what it stores or
what it infers. iKnow is a look under the hood: a small web app that opens the
graph on your own Mac and shows you what is in it, what was recorded, what was
inferred, and which other parts of the system read it.

<p align="center">
  <img src="docs/landing.png" alt="The iKnow landing page: the graph of people, employers and group chats around the owner of the Mac, coloured by what the store says each one is to them, with the key and the reading notes beside it">
</p>
<p align="center"><sub>The first screen, rendered from made-up data. No name, number or count in it is real.</sub></p>

## How it works

Everything stays on your machine.

- **One process, no dependencies.** `server.py` is a Python standard-library
  server. No Flask, no npm, no build step, nothing to install beyond Python 3.
- **Loopback only.** It binds `127.0.0.1`, and there is no flag to change that.
  The page fetches from that process and nowhere else; a Content-Security-Policy
  blocks anything off-machine.
- **A token at the door.** Each start prints a link carrying a random token, and
  the page and every endpoint refuse a request without it. Loopback keeps other
  machines out; the token keeps out other programs and other accounts on this
  Mac, and web pages open in your browser, all of which can reach `127.0.0.1`.
  It is not a sandbox: a program running as you, with access to your terminal
  or your browser history, could still find it.
- **Read-only.** Every database handle is opened `mode=ro`. Nothing on your Mac
  is changed.
- **Nothing written, nothing logged.** Values travel from the stores, over
  loopback, into your browser tab, and are never persisted.
- **The source carries no data.** Every name and number on screen is queried
  from your stores when the page loads. The code carries the queries; your Mac
  carries the answers.

It reads the live stores where macOS keeps them: the graph in
`~/Library/IntelligencePlatform`, the ontology inside the system's
IntelligencePlatformCore framework, and the four sources the graph resolves
against, which are Messages, Photos, Calendar and Contacts. Nothing is
extracted or copied first.

## Install and run

iKnow has only been tested on these macOS releases:

- macOS 26.6.2
- macOS 26.7.1
- macOS 27.0.1

Apple changes these stores between macOS releases, so on another version some
pages may come out incomplete. On macOS 27 and later, not every page may work
fully yet. When a page cannot read something, it says so under its title.

```sh
git clone https://github.com/8rank/iKnow.git
cd iKnow
python3 server.py
```

Then open the link it prints. `ctrl-c` stops it.

```text
  open this link to read the store:

  http://127.0.0.1:8765/?token=…
```

The token is new each time the server starts, and it is stored nowhere. Open
the link once: the browser swaps the token for a cookie, drops it from the
address bar, and reloads and new tabs work from then on, until the server
stops. If the page says **Open the link from the terminal**, it was reached
without the token, or the server has been restarted since the tab was opened.
Take the current link from the terminal.

### Giving it permission

The stores are protected by macOS privacy controls, so the terminal you start
the server from needs **Full Disk Access**:

1. Open **System Settings → Privacy & Security → Full Disk Access**.
2. Add the app you run the command from: Terminal, iTerm, or your editor.
3. Quit that app completely and open it again. The permission is picked up at
   launch, not while it is running.

On startup the server checks each store and prints `ok` or `DENY` beside it,
followed by these instructions, so a missing permission is obvious rather than
a bare SQLite error.

Full Disk Access is what lets the terminal read the files. It gives iKnow no
way to change them; every handle is read-only.

When you are done, switch it off again. The permission covers everything you
run from that app, not only iKnow. Go back to **System Settings → Privacy &
Security → Full Disk Access** and turn the app off; turn it back on the next
time you run iKnow. The server reminds you when you stop it.

### Reading a copy instead

```sh
python3 server.py --port 9000                    # another port
python3 server.py --bundle /path/to/extracted    # an extracted copy, not this Mac
```

## Asking an agent

[MANUAL_FOR_YOUR_AGENT.md](MANUAL_FOR_YOUR_AGENT.md) is written for an AI agent
with a shell on your Mac, such as Claude Code or Codex. It covers where each
store is, how to open it read-only, what the tables and codes mean, how to join
out to Contacts, Photos, Calendar and Messages, and which columns mislead. Give
the agent the file and ask in plain language:

```text
Read MANUAL_FOR_YOUR_AGENT.md, then tell me who my Mac thinks my family is, and why.
```

The agent needs the same Full Disk Access as the server. Unlike the server, it
sends what it reads to wherever its model runs. So the manual makes it ask you,
before it reads anything, whether you trust that provider with your graph, and
then read only what each question needs.

## 中文界面 / Chinese interface

This branch adds a Chinese interface layer on top of upstream iKnow. Nothing in
the page logic or the English copy has been changed: the translation runs over
the rendered DOM, so English stays the single source of truth and switching
back is exact.

**怎么切** — 侧边栏底部有一行「语言 · 中文 / English」。首次打开跟随浏览器语言：浏览器偏好里有中文就是中文，其余一律留英文原版。手动选过之后以选的为准，记在 `localStorage` 的 `iknow.lang` 里。点 `English` 就完全回到原版的样子。

**是怎么做的** — 不改任何页面，渲染完在 DOM 上做一次文案替换。

| 文件 | 作用 |
| --- | --- |
| `public/js/i18n-core.js` | 词条编译与查表：把「英文原文 → 中文」编成精确键，含 `§` 的键编成带变量的模板，再按词边界匹配。纯逻辑，不碰 DOM，可在 Node 里离线验证覆盖率 |
| `public/js/i18n.js` | 渲染后替换文本节点与 `title` / `aria-label` / `placeholder` / `alt`；`MutationObserver` 兜住路由切换、异步区块和图表重绘，新节点也会被翻译；英文原文存在 `WeakMap` 里，随时切回 |
| `public/js/i18n/dict-*.js` | 16 个词条文件，覆盖 12 个页面，约 2000 条 |
| `public/js/app.js` | 两处：`import` 开关，`boot()` 里挂进侧边栏 |
| `public/css/app.css` | 末尾追加语言开关的样式 |
| `public/index.html` | `<html lang="zh-CN">` |

**怎么加词条** — 在对应页面的 `dict-*.js` 里加一条 `'英文原文': '中文'`。键必须是页面上那个文本节点逐字的样子，数字也照抄；句子中间有变量（数字、名字、id）时，用 `§` 占位，译文里同样写 `§`，捕获到的原文会被填回去。

**口径** — the store→存储库、entity→实体、predicate→谓词、confidence→置信度、facet→分面、face cluster→人脸簇、handle→联系方式、ingest→采集、Full Disk Access→完全磁盘访问权限；`iKnow`、`Eighth Rank` 保留原名。

**刻意不翻** — `nm_*` 本体列名、`PS102` / `SB104` 这类谓词与类编号、bundle id、`lsBundleRecord:` / `ekEvent` 这类命名空间 id、令牌串、人名与公司名、应用名。这些是数据本身，翻了反而读不懂，所以表格里仍会看到 `cnContact`、`isCurrentUser` 这类英文。

**没覆盖的口子** — 不带 token 打开时那张「Open the link from the terminal」提示页，以及 `server.py` 的终端输出，仍是英文。它们不在页面 UI 之内，接不进这个开关。

**想回滚** — 改动都在 `zh-cn-ui` 分支的提交里，`git revert` 即可；只想临时看英文，点侧边栏的 `English`，或清掉 `localStorage` 的 `iknow.lang`。

## License

Apache 2.0. See [LICENSE](LICENSE). 相对上游的修改已在上文说明，原作者版权与许可证未作任何改动。

---

<p align="center"><sub>iKnow is fully LLM-generated and may not be 100% accurate. If something should be updated, <a href="https://github.com/8rank/iKnow/issues">open an issue</a>.</sub></p>

<p align="center"><sub>From <a href="https://8rank.ai">the Eighth Rank</a>.</sub></p>
