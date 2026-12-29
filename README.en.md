# Juzi MCP Bridge for VS Code

[简体中文](README.md) · [24-second video](https://shenbushou.github.io/juzi_bridge/watch-en.html) · [Interactive demo](https://shenbushou.github.io/juzi_bridge/?lang=en) · [Download v1.4.1](https://github.com/shenbushou/juzi_bridge/releases/download/v1.4.1/juzi-bridge-pay-1.4.1.vsix) · [All builds](dist/) · [Report an issue](https://github.com/shenbushou/juzi_bridge/issues)

**Give a compatible AI client access to the project you have open in VS Code.** Juzi runs a Streamable HTTP MCP server in the editor. Your assistant can find references, inspect diagnostics, apply a patch and run the same tests you use locally.

Juzi is a **paid VS Code extension** with a Chinese interface. The repository distributes packaged builds and documentation. The interactive example and its two JavaScript files are free to use without a Juzi account.

[Explore the features](https://shenbushou.github.io/juzi_bridge/features-en.html) · [Download the sample skill and test project](https://shenbushou.github.io/juzi_bridge/juzi-regression.zip) · [Read SKILL.md](skills/juzi-regression/SKILL.md)

Ask a web AI client to load a project skill before editing local files. For example, a regression skill can require the assistant to test a second page size. With a separate Hindsight service, the assistant can save that finding for a later chat. An optional Chrome companion can start an Arena conversation, select Agent mode and send a preset prompt.

## [Try the interactive exercise →](https://shenbushou.github.io/juzi_bridge/?lang=en)

A list has ten rows and shows four per page. Page two stops at row seven. How do you check that a fix restores row eight without breaking the last page?

[![Two failing pagination tests in the browser exercise. Click to try the fix.](docs/preview-en.png)](https://shenbushou.github.io/juzi_bridge/?lang=en)

[Download the two example files](https://shenbushou.github.io/juzi_bridge/example.zip) and extract them into one folder. With Node.js installed, run `node test.mjs`. Two tests should fail. You can fix the example by hand or ask your connected assistant to do it.

> Run node test.mjs and explain why the first two pages are short. Change only paginate.mjs, leave the tests intact, rerun them and show the diff and the results.

Look for the two missing rows, a one-line change to the slice boundary and three passing tests. You can use the same approach to check changes in your own project.

## Set up the extension

1. Open a trusted folder in VS Code 1.80 or newer. On Windows, install Git for Windows for Git Bash support.
2. Pick the newest `.vsix` in [dist](dist/). The current version is listed in [latest.json](dist/latest.json). Compare the download with [SHA256SUMS](dist/SHA256SUMS).
3. In the Extensions menu, select **Install from VSIX…**. Open Juzi Bridge Pay from the status bar or command palette.
4. Sign in to a Juzi account and activate Bridge access. For a client on the same machine, select **不开隧道** (local only). For a remote client, follow the tunnel setup prompts.
5. Select **启动桥接** (Start Bridge) and copy the complete MCP URL into a client that supports Streamable HTTP. Ask it to list the project directory before allowing edits.

Keep the URL private. It contains an access key. File tools operate on the workspace, but shell commands run with your operating system permissions. Tool results can include code, images and terminal output sent to the connected client. Rotate a leaked URL with **更换地址** and stop Bridge when finished.

## What you can connect

| Task | Tools and requirements |
| --- | --- |
| Understand a codebase | Search and batch-read files, inspect images, look up symbols, definitions and references. Language features depend on the installed VS Code extensions. |
| Change and verify code | Apply patches with optional file-version checks, inspect diffs, run commands, follow output and cancel jobs. |
| Track work | Review plans, progress and tool activity in VS Code. Idle terminals are recycled after two minutes. |
| Reuse project knowledge | Load skills from `SKILL.md` and define JSON command tools. Optional Hindsight memory requires a separate local or cloud service. |
| Reach a remote client | Use the default Cloudflare Quick Tunnel, a named Cloudflare tunnel or ngrok. An optional Hong Kong fallback requires account permission and a locally installed `frpc`. |

A web chat needs its own MCP support or an environment that can execute the connection code and reach your endpoint. The extension does not include a model subscription. You do not need a separate browser extension or an Arena account for standard MCP access.

## Access and pricing

The current promotional pass costs **2 桔子 (Juzi credits) for 30 days**. Email orders are sold separately at **0.25 credits per order** and include 48 hours of Bridge access from payment. When both are active, the later expiry applies. Funding the account alone does not activate access. Renewals are manual.

Confirm current prices and terms in the extension or on the [account site](https://golook.cc.cd/). When reporting a problem, include the extension version, operating system and connection type. Redact URLs, keys and account details from logs.
