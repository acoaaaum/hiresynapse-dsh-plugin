# HireSynapse

**AI 猎头工作台**，运行在 DeepSeek Harness 中的本地插件。连接一个本地招聘资料文件夹，HireSynapse 会把其中的文档识别为人才、职位、客户与流程记录，按规则归档原件，并保留可追溯的文件链接。

HireSynapse is a local-first headhunter workbench plugin for DeepSeek Harness. It turns a folder of recruiting documents into structured talent, job, client and pipeline records, then files the originals by rules while keeping links back to the source.

> 当前为早期公开版本，已在 macOS + DeepSeek Harness `0.4.0-alpha.1` 上完成升级后的基础兼容验证。生产使用前请在测试数据源上完整走一遍连接、扫描、解析、编辑、归档与恢复流程，并做好数据备份。

## 功能

- **数据源连接**：连接任意本地文件夹；工作区数据库存放在 `<数据源>/.hiresynapse/`，不参与扫描。
- **自动扫描解析**：支持 PDF、Word、Excel、CSV、Markdown、纯文本、HTML 等材料，由 AI 生成结构化字段和详情档案。表格会按工作表拆分并分批处理。
- **人才 / 职位 / 客户 / 流程**：列表支持列显示、排序、筛选与拖拽列顺序；详情页统一提供备注、快捷技能与导入入口；记录之间的流程会写入时间线。
- **文件归档**：原件从投递口移动到记录目录并按配置的文件名规则重命名；支持仅主位置或复制分发、重复文件处理与操作撤销。
- **AI 辅助**：可配置模型，解析文件与导入材料；内置手动 AI 打标签、摘要、推荐报告等能力；支持 DSH 全局 Skill；插件内也可定义「快捷技能」。侧边 AI 助手采用简洁的对话布局，上下文与快捷技能显示在输入框上方，菜单中可切换任务模式、工作区和技能；可在面板中用创造模式新建全局 Skill。
- **自定义规则**：字段、档案模板、流程阶段、字典、方向标签、解析/生成提示词、归档目录、扫描范围、去重规则、路径提示和推荐报告模板均可在设置中维护。
- **回收站与归档**：普通删除进入回收站，保留恢复期；归档是独立状态，不是删除。
- **Agent 工具**：向 DSH 对话提供 `hiresynapse_search`、`hiresynapse_get`、`hiresynapse_pipeline`、`hiresynapse_scan`、`hiresynapse_note` 五个工具。

更详细的功能说明见 [docs/DETAIL.md](docs/DETAIL.md)。 内置提示词的用途、变量和新增/下线方法见 [docs/PROMPTS.md](docs/PROMPTS.md)。

## 环境与兼容性

| 项目 | 要求 |
| --- | --- |
| 运行环境 | DeepSeek Harness Desktop |
| 已验证 DSH 版本 | `0.4.0-alpha.1`（加载、数据源连接、Agent 搜索、侧栏插槽） |
| `package.json` 兼容声明 | `engines.dsh: >=0.4.0-alpha.1`（只设已验证的最低版本，不设上限） |
| 构建/测试 Node.js | Node.js >= 22.15（内置 `node:sqlite` 与测试使用的 `module.registerHooks` 需要）；本版本在 22.22.3 上验证 |

DSH 仍处于快速迭代阶段。升级 DSH 前请先查看其 release note，并在测试数据源上验证插件兼容性；不要在不了解影响的情况下自行放宽兼容范围。Excel 之外的部分 Office/PDF 文本抽取依赖本机工具（`pdftotext`、macOS 的 `textutil`、Office 转换能力、Pandoc）；缺失时相关文档会进入待处理/失败提示，而不是静默失败。

### DSH 更新后的快速检查

HireSynapse 的 `engines.dsh` 只设最低兼容版本，不设上限，避免 DSH 发布新版本时仅因版本号不同就拒绝加载整个插件；这不代表新版本的 DSH 接口一定兼容。更新 DSH 后如遇异常，按下面的顺序检查：

1. 先备份数据源和 `$DSH_HOME/data/hiresynapse/`，只连接测试数据源。
2. 阅读当前 DSH 自带的 `docs/upgrade-guide/` 中从上次验证版本到当前版本的条目，重点检查 `workspace`、`session`、`system-prompt`、`slots`、`tools`、`llm`。
3. 在开发目录运行 `npm run check`，然后重载开发插件；用 `plugin_manager` 确认插件行为 `active`，再调用一次 `hiresynapse_search` 确认 Host 工具可用。
4. 手动打开一次插件和侧边 AI，确认列表、记录详情、上下文条和快捷技能仍正常。

当前界面使用 DSH 0.4 的 `workspaces` 服务；Host 端同时读取新版 `context.session.id` 和旧版 `context.agent.session.id`。低于 `0.4.0-alpha.1` 的 DSH 不在支持范围内，因此不承诺旧版客户端的界面回退。新增未知接口时优先补回退，不要让整包仅因版本号不同被拒绝。不得把版本豁免当作修复：豁免只对精确的 DSH 运行时版本有效，升级后不会继承。

## 安装

HireSynapse 目前以 GitHub 源码/发布包形式分发，尚未发布到 npm。

```bash
git clone https://github.com/acoaaaum/hiresynapse-dsh-plugin.git hiresynapse
cd hiresynapse

# 建议切到发布标签，而不是直接使用 main 分支
git checkout v0.4.1
```

在 DeepSeek Harness 的插件管理器中选择「安装本地插件」，选中该目录；或使用当前 DSH 版本提供的 CLI（参数以实际帮助为准）：

```bash
dsh plugin --profile <profile> install <本目录>
```

安装完成后在 DSH 中打开 HireSynapse，选择一个数据源文件夹即可开始。仓库已经包含构建好的 `client.js`，普通安装无需额外构建；只有修改 `client.src/` 或切换分支后才需要重新运行构建。

> **生产使用建议**：开发仓库与生产安装目录分开。只从打过标签的干净副本或发布包安装；升级前备份数据源目录和 `$DSH_HOME/data/hiresynapse/`。

## 数据与隐私

- `<数据源>/.hiresynapse/workspace.db`：工作区数据库（记录、流程、文档索引、备注、字典、文件位置等）。
- `<数据源>/.hiresynapse/workspace.json`：数据源元数据。
- `$DSH_HOME/data/hiresynapse/rules.json`、`settings.json`：跨数据源共享的规则与插件设置。
- **被解析的文档文本、导入的材料以及需要处理的图片会发送到你当前配置的模型服务**，用于生成结构化数据和内容。使用前请确认你的数据合规要求以及模型服务提供方的隐私政策。
- 插件本身不额外提供遥测或云端服务。请勿在 Issue、截图或测试夹具中放真实候选人个人信息；提交前请脱敏。
- HireSynapse 不负责备份你的数据。请自行备份数据源目录及 `$DSH_HOME/data/hiresynapse/`。
- 常规归档不会删除原件；回收站清空、过期自动清理、分发副本清理等明确操作会删除相应文件。首次使用请先在测试副本上确认归档与回收设置。

## 开发

浏览器端以 `client.src/` 分节维护，`client.js` 是生成文件，**不要直接手改**。

```bash
npm run check                            # 构建 + 语法检查 + 全部测试
node scripts/build-client.mjs            # 只重新生成 client.js
node --test test/*.test.mjs              # 只跑测试
node scripts/set-version.mjs 0.4.1       # 同时更新 package.json 与 Host VERSION，并重新构建
```

Host 端只使用 Node 内置能力与 DSH 提供的服务，测试和构建不依赖第三方 npm 包。测试会使用系统临时目录，不会写入真实数据源。

提交改动前请至少运行一次 `npm run check`。涉及数据迁移、扫描、合并、回收、文件写入或设置的改动，请补充回归测试，并在说明里明确数据安全影响。

## 目录结构

```text
index.js            Host 入口：Config、服务、HTTP 桥、Agent 工具、伴读上下文
lib/                Host 实现：扫描、抽取、AI、字典、实体、流程、归档、回收、规则
client.src/         浏览器端源码（文案/样式/组件）
client.js           由 client.src 生成的浏览器 bundle
scripts/            build-client.mjs、set-version.mjs
test/               node --test 测试与夹具
docs/DETAIL.md      功能细节、数据源结构与限制
locale/             插件显示名和描述
```

## 贡献与安全

- 贡献流程见 [CONTRIBUTING.md](CONTRIBUTING.md)。
- 安全问题请按 [SECURITY.md](SECURITY.md) 私下报告，不要在公开 Issue 中贴真实候选人数据、token 或可被利用的细节。
- 版本变更见 [CHANGELOG.md](CHANGELOG.md)。
- 第三方致谢见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

## License

HireSynapse 以 [MIT License](LICENSE) 开源。
