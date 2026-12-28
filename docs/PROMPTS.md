# 提示词与快捷技能

HireSynapse 有两类不同的 AI 配置，不要混在一起：

- **内置提示词**：固定系统处理能力使用，只有 `parse`（文件解析）、`import`（导入解析）、`tagging`（方向标签）。入口是「设置 → 高级设置 → 内置提示词」。
- **快捷技能**：用户可增删改的 AI 生成能力，入口是「设置 → 生成与输出 → 快捷技能」。按 `category` 决定出现在哪些详情页：`common`（通用）、`talent`（人才）、`job`（职位）、`client`（公司）、`pipeline`（流程）。
- **人才档案排版**：单独的「设置 → 生成与输出 → 人才档案排版」入口，提示词 ID 是 `profile_talent`，用于人才档案的重新排版。它不是通用快捷技能，也不是系统处理提示词。

## 内置提示词

| ID | 名称 | 触发入口 | 可用变量 |
| --- | --- | --- | --- |
| `parse` | 文件解析 | 扫描新文件、重新解析文件 | `document` `file_name` `path_hint` `today` `dictionaries` `taxonomy` |
| `import` | 导入解析 | 记录详情 → 导入 | `target_type` `target_json` `existing_profile` `schema` `dictionaries` `taxonomy` `material` `source_url` `company_wiki` `talent_sections` `job_archive` `today` |
| `tagging` | 主领域与方向标签 | 人才/职位详情 → AI 打标签 | `taxonomy` `type` `entity_json` `source_text` `today` |

## 快捷技能（默认项）

默认的 `recommendation`、`strengths` 是通用快捷技能，在人才、职位、公司详情页的「快捷技能」标签中使用。

原来的四个流程生成提示词已迁移为流程类快捷技能，仍使用原来的 ID，以兼容已有生成结果：

| ID | 名称 | 使用入口 | 可用变量 |
| --- | --- | --- | --- |
| `match` | 匹配分析 | 流程详情 → 快捷技能；职位寻访列表 → 寻访匹配 | `entity_json`（人才） `job_json` `notes` `today` |
| `recommend` | 推荐语 | 流程详情 → 快捷技能 | `entity_json`（人才） `job_json` `notes` `today` |
| `outreach` | 沟通话术 | 流程详情 → 快捷技能 | `entity_json`（人才） `job_json` `today` |
| `interview` | 面试问题 | 流程详情 → 快捷技能 | `entity_json`（人才） `job_json` `notes` `today` |

这些变量与实体快捷技能使用的通用变量不同；流程类技能由流程详情的「快捷技能」面板渲染 `entity_json`（人选）、`job_json`（职位）、`notes` 等上下文，并继续把结果写入 `ai_outputs`。在「设置 → 快捷技能」里把分类改为「流程」即可让一个技能出现在流程详情页。

职位详情的「寻访列表」每行还有「寻访匹配」入口：它使用 `match` 技能，直接以该人才 + 当前职位构造上下文，不要求先创建流程，生成结果单独保存在 `ai_outputs` 的 `sourcing` scope 下；`notes` 会带寻访状态、寻访沟通备注，以及已有流程的备注（如有）。

## 人才档案排版

`profile_talent` 使用「设置 → 生成与输出 → 人才档案排版」编辑，章节结构来自「档案内容模板 → 人才」。它在人才详情重新排版时使用，也会在解析/导入后写入初始 `profile_talent` 输出，因此保留为系统能力而不混入通用快捷技能。变量：`talent_sections`、`entity_json`、`source_text`、`today`。

## 已删除的旧提示词

- `summary_job`（职位概况）：旧 AI 面板已移除，没有生成入口，也没有界面展示其输出。
- `summary_client`（公司概况）：旧公司详情的 AI 生成入口已移除；`defaultProfileCards` 仍会只读展示历史 `summary_client` 输出，但不再允许生成。历史 outputs 不删除。

## 新增或下线

新增用户可见的生成能力，优先用「快捷技能」：在设置里描述需求，让 AI 生成草稿后微调。不需要改代码；选择对应分类即可显示在目标详情页。需要用到新变量时，先给 `generateSkill` 补上数据，否则模板里没有可用值。

快捷技能的变量契约集中定义在 `lib/defaults.js` 的 `SKILL_VARS`：`common`、`talent`、`job`、`client` 使用 `entity_json`、`notes`、`source_text`、`pipelines`、`files`、`today`；`pipeline` 使用 `entity_json`（人才资料）、`job_json`（职位资料）、`notes`、`today`。AI 草稿、设置页变量提示、保存校验和运行时取值都遵循这份契约；模板占位符允许花括号内有空白，保存时会规范化为 `{{变量名}}`。

新增一个**系统处理**内置提示词时，不只是加设置项：

1. 在 `lib/defaults.js` 的 `DEFAULT_PROMPTS` 加 `{ title, kind, text }`，在 `PROMPT_VARS` 声明变量，在 `PROMPT_USAGE` 写用途；`SYSTEM_PROMPT_IDS` 决定它是否出现在内置提示词设置中。
2. 在调用该提示词的服务方法里用 `renderPrompt` 或 `renderTemplate` 注入对应变量。
3. 如果要走 `ai/generate` 的 `AiPanel`，为快捷技能选择适用的 `category`；流程类技能会读取 `buildGenerationRequest` 的流程上下文。新增专属 scope 时要同步扩展 `buildGenerationRequest` 和对应详情面板。
4. 补测试，然后重载插件验证设置页渲染和实际生成。

下线时：从默认定义和元数据里移除，删除调用点和 UI 入口；在 `lib/rules.js` 的 `mergeRules` 中加迁移删除旧键并提升 `RULES_VERSION`；不要删除历史输出数据。

## 迁移说明（schema 7）

旧 `rules.json`（schema 5/6）加载时会把 `match`、`recommend`、`outreach`、`interview` 的提示词从 `prompts` 移入 `skills`，保留原来的 `title` 和用户修改过的 `text`，并把它们标为 `category: 'pipeline'`。旧配置没有 `skills` 时，旧提示词会替换新补入的同 id 默认技能；如果用户已有同 id 的自建技能，旧提示词会迁移为唯一的新 pipeline 技能 id（例如 `match_legacy` 或 `match_legacy_2`），不会静默丢失。原有 `ai_outputs.kind` 不变，因此历史输出仍可显示。`prompts` 只留下 `parse`、`import`、`tagging` 和 `profile_talent`。

## 迁移说明（schema 8）

旧版 `parse` 默认提示词中的两行输出体积限制（字段 value 不超过 400 字、summary 不超过 80 字、同一文档最多 6 个实体）在 schema 8 加载时替换为新的解析约束：不机械压缩或截断；核心字段与详细档案分工；按相关性控制实体并保留关键职责、成果、数字和日期；优先保证 JSON 完整闭合。迁移只匹配并替换这两行旧默认文本，提示词中的其他自定义内容会保留；`simplify/retry` 的截断恢复指令也改为相同的优先级，不再使用固定字数或实体数上限。
