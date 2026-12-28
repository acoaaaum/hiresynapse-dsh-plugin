/**
 * @local/hiresynapse — generated browser bundle (do not edit by hand).
 * Build with: node scripts/build-client.mjs
 */

window.__ModuleLoader__.load({
  id: '@local/hiresynapse',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const { useCallback, useEffect, useMemo, useRef, useState } = React

    // ---------------------------------------------------------------- 00-core.js
/**
 * HireSynapse client — shared core: strings, styles, api, icons, primitives.
 *
 * This file is one section of the browser bundle. The bundle factory scope is
 * shared across the sections (see scripts/build-client.mjs), so these
 * declarations are visible to every later section.
 */

const PANEL_ID = 'hiresynapse'
const NS = 'hiresynapse.ui'
const CHANNEL = '/api'
const ENDPOINT = 'hiresynapse/invoke'

const STRINGS = {
  'panel.title': { zh: 'HireSynapse', en: 'HireSynapse' },
  'app.title': { zh: 'HireSynapse', en: 'HireSynapse' },
  'app.tagline': {
    zh: '连接一个本地文件夹，让简历、公司资料和职位信息自动变成可检索的工作台。',
    en: 'Connect a local folder and let resumes, client profiles and job notes become a searchable workbench.',
  },
  'app.loading': { zh: '正在加载工作台…', en: 'Loading the workbench…' },
  'app.error': { zh: '无法连接 HireSynapse 服务', en: 'Cannot reach the HireSynapse service' },
  'app.retry': { zh: '重试', en: 'Retry' },
  'setup.title': { zh: '连接你的数据源', en: 'Connect your data source' },
  'setup.body': {
    zh: '选择存放简历、职位和公司资料的本地文件夹。HireSynapse 只会在其中维护自己的 .hiresynapse 状态目录，并把识别成功的文件整理到 收件箱 / 人才 / 职位 / 客户 目录。',
    en: 'Pick the local folder that holds your resumes, jobs and client documents. HireSynapse keeps its own .hiresynapse state folder and files recognised documents into 收件箱 / 人才 / 职位 / 客户.',
  },
  'setup.choose': { zh: '选择数据源文件夹', en: 'Choose data source folder' },
  'setup.recent': { zh: '最近的数据源', en: 'Recent data sources' },
  'setup.noPicker': { zh: '当前环境没有可用的文件夹选择器，请输入绝对路径。', en: 'No folder picker is available; enter an absolute path instead.' },
  'setup.pathPlaceholder': { zh: '/Users/you/Documents/招聘数据', en: '/Users/you/Documents/recruiting' },
  'setup.connect': { zh: '连接', en: 'Connect' },
  'setup.connecting': { zh: '正在连接并扫描…', en: 'Connecting and scanning…' },
  'nav.dashboard': { zh: '仪表盘', en: 'Dashboard' },
  'nav.talent': { zh: '人才', en: 'Talent' },
  'nav.job': { zh: '职位', en: 'Jobs' },
  'nav.client': { zh: '公司', en: 'Companies' },
  'nav.pipeline': { zh: '流程', en: 'Pipelines' },
  'nav.tags': { zh: '标签', en: 'Tags' },
  'nav.logs': { zh: '日志', en: 'Activity' },
  'nav.groupWorkbench': { zh: '工作台', en: 'Workspace' },
  'nav.groupLibrary': { zh: '资料', en: 'Library' },
  'nav.groupSystem': { zh: '系统', en: 'System' },
  'nav.archive': { zh: '归档', en: 'Archive' },
  'nav.recycle': { zh: '回收站', en: 'Recycle bin' },
  'company.customer': { zh: '客户', en: 'Customer' },
  'company.notCustomer': { zh: '非客户', en: 'Not a customer' },
  'company.wiki': { zh: '公司档案', en: 'Company profile' },
  'company.overview': { zh: '公司概览', en: 'Overview' },
  'company.collapseToc': { zh: '收起目录', en: 'Collapse contents' },
  'company.expandToc': { zh: '展开目录', en: 'Expand contents' },
  'company.addSection': { zh: '新增章节', en: 'Add section' },
  'company.editSection': { zh: '编辑章节', en: 'Edit section' },
  'company.sectionTitle': { zh: '章节标题', en: 'Section title' },
  'company.sectionContent': { zh: '章节内容（Markdown）', en: 'Section content (Markdown)' },
  'company.wikiEmpty': { zh: '还没有档案内容。', en: 'No profile content yet.' },
  'company.intel': { zh: '动态情报', en: 'Intelligence' },
  'company.cooperation': { zh: '合作信息', en: 'Cooperation' },
  'company.addIntel': { zh: '新增情报', en: 'Add intelligence' },
  'company.editIntel': { zh: '编辑情报', en: 'Edit intelligence' },
  'company.deleteIntel': { zh: '删除情报', en: 'Delete intelligence' },
  'company.intelDate': { zh: '日期', en: 'Date' },
  'company.intelTitle': { zh: '标题', en: 'Title' },
  'company.intelContent': { zh: '内容', en: 'Details' },
  'company.intelEmpty': { zh: '暂无动态情报', en: 'No intelligence yet' },
  'company.confirmDeleteIntel': { zh: '确认删除这条动态情报？', en: 'Delete this intelligence entry?' },
  'company.cooperationEmpty': { zh: '暂无合作信息，点击编辑记录合作条款。', en: 'No cooperation details yet.' },
  'company.editCooperation': { zh: '编辑合作信息', en: 'Edit cooperation' },
  'company.cooperationHint': { zh: '记录合作条款、费率、付款方式、合同期限、对接流程等。', en: 'Terms, fees, payment, contract period, process...' },
  'company.openJobs': { zh: '在招职位', en: 'Open jobs' },
  'company.import': { zh: '导入', en: 'Import' },
  'company.importHint': { zh: '导入文件、文本、网页或截图，让 AI 整理进档案。', en: 'Import a file, text, web page, or screenshot for AI to file.' },
  'import.title': { zh: '导入材料', en: 'Import material' },
  'import.text': { zh: '文本', en: 'Text' },
  'import.url': { zh: '网页', en: 'Web page' },
  'import.file': { zh: '文件', en: 'File' },
  'import.image': { zh: '截图/图片', en: 'Screenshot/image' },
  'import.textPlaceholder': { zh: '粘贴网页正文、公司动态、LinkedIn 内容或其他文字…', en: 'Paste page text, company updates, LinkedIn content, or notes…' },
  'import.urlPlaceholder': { zh: 'https://…', en: 'https://…' },
  'import.pickFile': { zh: '选择文件', en: 'Choose file' },
  'import.pickImage': { zh: '选择图片', en: 'Choose image' },
  'import.analyze': { zh: 'AI 分析', en: 'Analyze with AI' },
  'import.analyzing': { zh: '分析中…', en: 'Analyzing…' },
  'import.apply': { zh: '应用到当前记录', en: 'Apply to current record' },
  'import.createNew': { zh: '新建记录', en: 'Create a new record' },
  'import.asNew': { zh: '改为新建记录', en: 'Create instead of updating' },
  'import.summary': { zh: '分析结果', en: 'Analysis' },
  'import.wiki': { zh: '将更新的档案章节', en: 'Profile sections to update' },
  'import.noFile': { zh: '这份材料没有附件，信息会保存到系统中。', en: 'This material has no attachment; its content will be stored in the system.' },
  'import.applied': { zh: '已归档', en: 'Filed' },
  'import.target': { zh: '目标', en: 'Target' },
  'company.aiSection': { zh: 'AI 建议', en: 'AI suggestion' },
  'company.savedToWiki': { zh: '已保存到公司档案', en: 'Saved to company profile' },
  'company.deleteSection': { zh: '删除章节', en: 'Delete section' },
  'company.confirmDeleteSection': { zh: '删除这个章节？', en: 'Delete this section?' },
  'company.restoreRevision': { zh: '恢复此版本', en: 'Restore version' },
  'logs.empty': { zh: '还没有活动记录', en: 'No activity yet' },
  'logs.search': { zh: '搜索日志…', en: 'Search activity…' },
  'logs.allLevels': { zh: '全部级别', en: 'All levels' },
  'logs.allKinds': { zh: '全部类型', en: 'All types' },
  'logs.info': { zh: '信息', en: 'Info' },
  'logs.warn': { zh: '警告', en: 'Warning' },
  'logs.error': { zh: '错误', en: 'Error' },
  'logs.kind.scan': { zh: '扫描', en: 'Scan' },
  'logs.kind.parse': { zh: '解析', en: 'Parse' },
  'logs.kind.analyze': { zh: '解析完成', en: 'Analyzed' },
  'logs.kind.organize': { zh: '归档', en: 'Filing' },
  'logs.kind.ai': { zh: 'AI', en: 'AI' },
  'logs.kind.queue': { zh: '待处理', en: 'Inbox' },
  'logs.kind.system': { zh: '系统', en: 'System' },
  'logs.kind.archive': { zh: '归档', en: 'Archive' },
  'logs.kind.company': { zh: '公司档案', en: 'Company profile' },
  'logs.kind.cooperation': { zh: '合作信息', en: 'Cooperation' },
  'logs.kind.dict': { zh: '字典', en: 'Dictionary' },
  'logs.kind.duplicate': { zh: '重复文件', en: 'Duplicates' },
  'logs.kind.import': { zh: '导入', en: 'Import' },
  'logs.kind.intel': { zh: '公司情报', en: 'Company intelligence' },
  'logs.kind.pipeline': { zh: '流程', en: 'Pipeline' },
  'logs.kind.recycle': { zh: '回收站', en: 'Recycle bin' },
  'logs.kind.report': { zh: '推荐报告', en: 'Report' },
  'logs.scanning': { zh: '正在扫描数据源', en: 'Scanning the source' },
  'logs.processing': { zh: '正在处理', en: 'Processing' },
  'logs.idle': { zh: '空闲', en: 'Idle' },
  'logs.current': { zh: '当前', en: 'Current' },
  'logs.lastScan': { zh: '上次扫描', en: 'Last scan' },
  'logs.autoScan': { zh: '自动扫描', en: 'Auto scan' },
  'logs.queueOpen': { zh: '待处理 {n}', en: '{n} in inbox' },
  'logs.progress': { zh: '{done}/{total}', en: '{done}/{total}' },
  'logs.pause': { zh: '暂停', en: 'Pause' },
  'logs.resume': { zh: '继续', en: 'Resume' },
  'logs.refresh': { zh: '刷新', en: 'Refresh' },
  'logs.paused': { zh: '自动刷新已暂停', en: 'Auto-refresh paused' },
  'logs.loadMore': { zh: '加载更早', en: 'Load older' },
  'logs.noMore': { zh: '没有更多了', en: 'No more' },
  'logs.today': { zh: '今天', en: 'Today' },
  'logs.yesterday': { zh: '昨天', en: 'Yesterday' },
  'nav.pipelinesTable': { zh: '流程列表', en: 'Pipeline list' },
  'pipelines.table': { zh: '表格', en: 'Table' },
  'pipelines.archive': { zh: '已归档', en: 'Archived' },
  'pipelines.noArchive': { zh: '暂无已归档流程', en: 'No archived pipelines' },
  'pipelines.negotiation': { zh: '谈判底牌', en: 'Negotiation' },
  'pipelines.report': { zh: '推荐报告', en: 'Recommendation report' },
  'pipelines.parallel': { zh: '并行流程', en: 'Parallel pipelines' },
  'pipelines.archiveReason': { zh: '关闭原因', en: 'Close reason' },
  'pipelines.archiveDate': { zh: '归档日期', en: 'Archive date' },
  'pipelines.board': { zh: '看板', en: 'Board' },
  'pipelines.list': { zh: '列表', en: 'List' },
  'board.allStages': { zh: '全部阶段', en: 'All stages' },
  'nav.files': { zh: '文件', en: 'Files' },
  'nav.queue': { zh: '待处理', en: 'Inbox' },
  'nav.settings': { zh: '设置', en: 'Settings' },
  'nav.collapse': { zh: '收起导航', en: 'Collapse navigation' },
  'nav.expand': { zh: '展开导航', en: 'Expand navigation' },
  'top.search': { zh: '搜索', en: 'Search' },
  'top.scanNow': { zh: '立即扫描', en: 'Scan now' },
  'top.scanning': { zh: '扫描中…', en: 'Scanning…' },
  'top.processing': { zh: '解析中 {done}/{total}', en: 'Analysing {done}/{total}' },
  'top.idle': { zh: '空闲', en: 'Idle' },
  'top.duplicates': { zh: '重复文件 {n}', en: '{n} duplicate files' },
  'queue.duplicateHint': { zh: '重复文件未参与解析，原记录已存在。', en: 'The duplicate was not parsed; the original record already exists.' },
  'queue.openExisting': { zh: '查看原记录', en: 'Open original record' },
  'top.ai': { zh: 'HireSynapse Agent', en: 'HireSynapse Agent' },
  'top.aiClose': { zh: '关闭 HireSynapse Agent', en: 'Close HireSynapse Agent' },
  'top.aiNew': { zh: '新任务', en: 'New task' },
  'top.aiPowered': { zh: '由 DeepSeek Harness 驱动', en: 'Powered by DeepSeek Harness' },
  'top.aiSkills': { zh: '快捷技能', en: 'Quick skills' },
  'top.aiSkillsPick': { zh: '选择技能', en: 'Choose skills' },
  'top.aiSkillsManage': { zh: '管理', en: 'Manage' },
  'top.aiSkillsAdd': { zh: '添加技能', en: 'Add skills' },
  'top.aiSkillsBrowse': { zh: '浏览全部 {n} 个', en: 'Browse all {n}' },
  'top.aiSkillsConfiguredEmpty': { zh: '还没有快捷技能。挑几个常用项，放到手边。', en: 'No quick skills yet. Pin a few favorites here.' },
  'top.aiSkillsEmptyTitle': { zh: '把常用 Skill 放到手边', en: 'Keep your go-to skills close' },
  'top.aiSkillsEmptyHint': { zh: '从已安装的 {n} 个 DSH 技能里挑几个，点一下就能带着当前页面资料开工。', en: 'Pick a few from {n} installed DSH skills for one-click tasks with this page attached.' },
  'top.aiSkillsFooter': { zh: 'DSH 技能库 · 共 {n} 个可用', en: 'DSH skill library · {n} available' },
  'top.aiSkillsRefresh': { zh: '刷新技能', en: 'Refresh skills' },
  'top.aiSkillsSearch': { zh: '搜索技能…', en: 'Search skills…' },
  'top.aiSkillsPin': { zh: '设为快捷技能', en: 'Pin as quick skill' },
  'top.aiSkillsUnpin': { zh: '取消快捷技能', en: 'Unpin quick skill' },
  'top.aiSkillsPinnedCount': { zh: '已固定 {n} / {total}', en: '{n} of {total} pinned' },
  'top.aiSkillsPickerHint': { zh: '固定只是设置 HireSynapse 内的快捷入口；技能由 DeepSeek Harness 安装和管理。', en: 'Pins only set shortcuts inside HireSynapse. DeepSeek Harness installs and manages the skills.' },
  'top.aiSkillsSearchEmpty': { zh: '没有匹配的技能', en: 'No matching skills' },
  'top.aiSkillsLoading': { zh: '正在读取技能…', en: 'Loading skills…' },
  'top.aiSkillsError': { zh: '无法读取技能', en: 'Could not load skills' },
  'top.aiSkillsEmpty': { zh: '还没有可用的 DSH 技能', en: 'No DSH skills are available yet' },
  'top.aiSkillsHint': { zh: '技能仍由 DeepSeek Harness 安装和管理', en: 'Skills remain installed and managed in DeepSeek Harness' },
  'top.aiAllSkills': { zh: '查看全部 {n} 个', en: 'View all {n}' },
  'top.aiCollapseSkills': { zh: '收起技能', en: 'Collapse skills' },
  'top.aiHistory': { zh: '最近任务', en: 'Recent tasks' },
  'top.aiNoHistory': { zh: '暂无最近任务', en: 'No recent tasks' },
  'top.aiMenu': { zh: '更多操作', en: 'More actions' },
  'top.aiMenuBack': { zh: '返回', en: 'Back' },
  'top.aiMenuSkills': { zh: '技能', en: 'Skills' },
  'top.aiMenuMode': { zh: '任务模式', en: 'Task mode' },
  'top.aiMenuWorkspace': { zh: '工作区', en: 'Workspace' },
  'top.aiMenuWorkspaceNote': { zh: '切换工作区会开始一个新任务', en: 'Switching workspace starts a new task' },
  'top.aiMenuWorkspaceEmpty': { zh: '暂无可选工作区', en: 'No workspaces available' },
  'top.aiMode': { zh: '模式', en: 'Mode' },
  'top.aiModeStandard': { zh: '标准模式', en: 'Standard' },
  'top.aiModeCreator': { zh: '创造模式', en: 'Creator' },
  'top.aiModeStandardHint': { zh: '日常对话与资料分析', en: 'Everyday chat and analysis' },
  'top.aiModeCreatorHint': { zh: '可创建插件、Skill 与配置', en: 'Build DSH plugins, Skills and configs' },
  'top.aiSkillsCreateGlobal': { zh: '新建全局 Skill', en: 'New global Skill' },
  'top.aiCreateGlobalSkill': { zh: '用 AI 创建全局 Skill', en: 'Create a global Skill with AI' },
  'top.aiCreateGlobalSkillHint': { zh: '会以 DSH 创造模式打开新任务。告诉 AI 你希望这个 Skill 做什么，它会把 SKILL.md 写到 DSH 的用户级全局 Skill 目录。', en: 'Opens a new task in DSH Creator mode. Describe what the Skill should do, and the AI will write its SKILL.md to your user-level DSH skill directory.' },
  'top.aiCreateGlobalSkillLabel': { zh: '这个 Skill 要做什么？', en: 'What should the Skill do?' },
  'top.aiCreateGlobalSkillPlaceholder': { zh: '例如：把候选人沟通记录整理成结构化的跟进清单…', en: 'e.g. Turn candidate notes into a structured follow-up checklist…' },
  'top.aiCreateGlobalSkillSubmit': { zh: '交给创造模式', en: 'Start in Creator mode' },
  'top.aiCreateGlobalSkillStarted': { zh: '已用创造模式启动创建全局 Skill 的任务', en: 'Started a global Skill task in Creator mode' },
  'top.aiCreateGlobalSkillDirectory': { zh: 'DSH 用户级 Skill 目录：$DSH_HOME/skills/<name>/SKILL.md（未设置 DSH_HOME 时使用 ~/.dsh/skills）', en: 'User-level DSH skill path: $DSH_HOME/skills/<name>/SKILL.md (or ~/.dsh/skills when DSH_HOME is unset)' },
  'top.aiCreateGlobalSkillPrompt': {
    zh: '请用 DSH 创造模式帮我创建一个全局 Skill（用户级，不是 HireSynapse 的快捷技能）。\n\n我的需求：{request}\n\n要求：\n1. 写入 DSH 用户级 Skill 目录 `$DSH_HOME/skills/<name>/SKILL.md`（若 `DSH_HOME` 未设置则用 `~/.dsh/skills/`）。name 必须是 kebab-case（小写字母、数字和连字符）。\n2. `SKILL.md` 开头必须有 YAML frontmatter，至少包含 `name` 和 `description`，写明用途与触发场景；正文给出清晰、可执行的流程，并说明输入与输出。\n3. 如需脚本或参考资料，放到同一个 Skill 目录中，并用相对路径引用。\n4. 不要修改或删除已有 Skill，不要写入任何真实敏感数据。需要更多信息时先问我。完成后告诉我创建了哪些文件，以及如何用 /<name> 调用。',
    en: 'Use DSH Creator mode to create a global user-level Skill (not a HireSynapse shortcut skill).\n\nRequest: {request}\n\nRequirements:\n1. Write it to `$DSH_HOME/skills/<name>/SKILL.md` (or `~/.dsh/skills/` when `DSH_HOME` is unset). Use kebab-case for name.\n2. Start `SKILL.md` with YAML frontmatter containing at least `name` and `description`, explaining when to use it. Make the body clear and actionable, with inputs and outputs.\n3. Put any scripts or references inside the same Skill directory and refer to them with relative paths.\n4. Do not modify or delete existing skills, and do not write real sensitive data. Ask me first if you need more information. When finished, tell me which files you created and how to invoke it with /<name>.',
  },
  'top.aiSkillRun': { zh: '开始任务', en: 'Start task' },
  'top.aiSkillContext': { zh: '带入当前页面上下文', en: 'Include current page context' },
  'top.aiResearchCompany': { zh: '公司名称', en: 'Company name' },
  'top.aiResearchWebsite': { zh: '公司官网', en: 'Website' },
  'top.aiResearchCity': { zh: '所在城市', en: 'City' },
  'top.aiResearchFocus': { zh: '关注方向', en: 'Focus areas' },
  'top.aiResearchNotes': { zh: '补充说明', en: 'Notes' },
  'top.aiSkillTask': { zh: '任务要求', en: 'Task' },
  'top.aiSkillWriteNote': { zh: '涉及写入数据时，AI 会先展示将要创建或修改的内容，确认后才执行。', en: 'Before writing data, the AI will show the proposed changes for confirmation.' },
  'top.aiTaskSent': { zh: '已在新会话中启动任务', en: 'Task started in a new conversation' },
  'top.aiHint': { zh: '对话会自动带上当前页面资料', en: 'The current page is attached automatically' },
  'top.aiNoContext': { zh: '当前页面未能附加', en: 'This page could not be attached' },
  'top.aiUnsupported': { zh: '当前 Harness 版本不支持内嵌对话', en: 'This Harness version does not support embedded conversations' },
  'top.aiWorkspaceMissing': { zh: '请先在 Harness 里打开一个工作区', en: 'Open a workspace in Harness first' },
  'top.aiLoading': { zh: '正在准备对话…', en: 'Preparing the conversation…' },
  'top.aiContextView': { zh: '查看带入内容', en: 'View attached context' },
  'top.aiContextDetailsTitle': { zh: '本次对话带入的页面资料', en: 'Page context attached to this chat' },
  'top.aiContextDetailsHint': { zh: '以下摘要对应当前页面实际提供给 AI 的上下文；字段只列已填写的非空项。', en: 'This summarizes the page context actually given to the AI; only non-empty fields are listed.' },
  'top.aiContextFields': { zh: '结构化字段', en: 'Structured fields' },
  'top.aiContextTalentFields': { zh: '人选关键信息', en: 'Talent highlights' },
  'top.aiContextJobFields': { zh: '职位关键信息', en: 'Job highlights' },
  'top.aiContextPipelines': { zh: '关联流程', en: 'Related pipelines' },
  'top.aiContextNotes': { zh: '最近沟通备注', en: 'Recent notes' },
  'top.aiContextFiles': { zh: '附件与文件', en: 'Attachments and files' },
  'top.aiContextBasicOnly': { zh: '仅带入当前页面基础信息', en: 'Only the current page basics are attached' },
  'top.aiNoPageContext': { zh: '当前页面不带入记录资料', en: 'No record context is attached on this page' },
  'top.aiContextLoading': { zh: '正在准备当前页面资料…', en: 'Preparing page context…' },
  'top.aiContextChars': { zh: '约 {n} 字', en: 'about {n} characters' },
  'top.aiContextTruncated': { zh: '内容超过字数上限，末尾已截断；末尾的字段或文件可能未带入。', en: 'The content exceeded the character limit and was truncated; later fields or files may be missing.' },
  'top.aiContextTruncatedShort': { zh: '已截断', en: 'truncated' },
  'top.aiContextShowRaw': { zh: '查看完整上下文文本', en: 'View full context text' },
  'list.search': { zh: '搜索…', en: 'Search…' },
  'list.defaultView': { zh: '默认视图', en: 'Default view' },
  'list.resizeHint': { zh: '拖动调整列宽，双击恢复默认', en: 'Drag to resize, double-click to reset' },
  'list.filter': { zh: '筛选', en: 'Filter' },
  'list.clearFilters': { zh: '清除筛选', en: 'Clear filters' },
  'list.clearSort': { zh: '清除排序', en: 'Clear sort' },
  'list.columns': { zh: '字段', en: 'Fields' },
  'list.sort': { zh: '排序', en: 'Sort' },
  'list.reset': { zh: '重置', en: 'Reset' },
  'list.save': { zh: '保存视图', en: 'Save view' },
  'list.add': { zh: '新建', en: 'New' },
  'list.createTitle': { zh: '新建{type}', en: 'New {type}' },
  'list.createHint': { zh: '可直接填写完整信息；创建后仍可在详情页继续编辑。', en: 'Fill in the details now; you can keep editing on the detail page after creating.' },
  'list.createSave': { zh: '创建', en: 'Create' },
  'list.requiredMissing': { zh: '请填写必填字段：{fields}', en: 'Please fill in required fields: {fields}' },
  'list.empty': { zh: '还没有记录', en: 'No records yet' },
  'list.emptyHint': {
    zh: '把简历或职位文件放进数据源的「收件箱」，工作台会自动解析；也可以手动新建。',
    en: 'Drop resumes or job files into the 收件箱 folder and the workbench will parse them; you can also create records manually.',
  },
  'list.loading': { zh: '加载中…', en: 'Loading…' },
  'list.more': { zh: '加载更多', en: 'Load more' },
  'list.total': { zh: '共 {n} 条', en: '{n} records' },
  'list.foot': { zh: '共 {total} 条 · 已显示 {shown} 条', en: '{shown} of {total} records' },
  'list.shownAll': { zh: '已显示全部', en: 'All shown' },
  'list.any': { zh: '任意', en: 'Any' },
  'list.true': { zh: '是', en: 'Yes' },
  'list.false': { zh: '否', en: 'No' },
  'list.contains': { zh: '包含', en: 'contains' },
  'list.is': { zh: '等于', en: 'is' },
  'list.isNot': { zh: '不等于', en: 'is not' },
  'list.emptyOp': { zh: '为空', en: 'is empty' },
  'list.notEmpty': { zh: '不为空', en: 'is not empty' },
  'list.gt': { zh: '大于', en: '>' },
  'list.lt': { zh: '小于', en: '<' },
  'list.between': { zh: '介于', en: 'between' },
  'list.anyOf': { zh: '包含任一', en: 'any of' },
  'list.addFilter': { zh: '添加筛选', en: 'Add filter' },
  'list.allColumns': { zh: '显示字段', en: 'Visible fields' },
  'list.namePlaceholder': { zh: '名称', en: 'Name' },
  'list.viewName': { zh: '视图名称', en: 'View name' },
  'list.sortUpdated': { zh: '最近更新', en: 'Recently updated' },
  'list.sortCreated': { zh: '创建时间', en: 'Created' },
  'list.sortTitle': { zh: '标题', en: 'Title' },
  'list.asc': { zh: '升序', en: 'Ascending' },
  'list.desc': { zh: '降序', en: 'Descending' },
  'list.selected': { zh: '已选择 {n}', en: '{n} selected' },
  'list.none': { zh: '无', en: 'None' },
  'detail.back': { zh: '返回', en: 'Back' },
  'detail.edit': { zh: '编辑', en: 'Edit' },
  'detail.moreActions': { zh: '更多', en: 'More' },
  'detail.saving': { zh: '保存中…', en: 'Saving…' },
  'detail.save': { zh: '保存', en: 'Save' },
  'detail.saved': { zh: '已保存', en: 'Saved' },
  'detail.cancel': { zh: '取消', en: 'Cancel' },
  'detail.delete': { zh: '删除', en: 'Delete' },
  'detail.deleting': { zh: '删除中…', en: 'Deleting…' },
  'detail.merge': { zh: '合并到…', en: 'Merge into…' },
  'detail.ai': { zh: 'AI 生成', en: 'AI content' },
  'detail.notes': { zh: '纪录', en: 'Records' },
  'detail.files': { zh: '附件与文件位置', en: 'Attachments and locations' },
  'detail.fields': { zh: '结构化字段', en: 'Fields' },
  'detail.emptyFields': { zh: '还没有结构化字段', en: 'No structured fields yet' },
  'detail.noNotes': { zh: '还没有纪录', en: 'No records yet' },
  'detail.noOutput': { zh: '还没有生成内容', en: 'Nothing generated yet' },
  'detail.generate': { zh: '生成', en: 'Generate' },
  'detail.regenerate': { zh: '重新生成', en: 'Regenerate' },
  'detail.copy': { zh: '复制', en: 'Copy' },
  'detail.copied': { zh: '已复制', en: 'Copied' },
  'detail.generating': { zh: '生成中…', en: 'Generating…' },
  'detail.stopGeneration': { zh: '停止生成', en: 'Stop generating' },
  'detail.resummarize': { zh: '重新总结', en: 'Summarize again' },
  'detail.addNote': { zh: '添加纪录', en: 'Add record' },
  'detail.notePlaceholder': { zh: '记录一次沟通、判断、其他信息…', en: 'Log a conversation, an assessment or other information…' },
  'detail.noteKind.communication': { zh: '沟通备注', en: 'Conversation' },
  'detail.noteKind.other': { zh: '其他信息', en: 'Other information' },
  'detail.aiSummary': { zh: 'AI总结', en: 'AI summary' },
  'detail.attachments': { zh: '附件', en: 'Attachments' },
  'detail.record': { zh: '纪录', en: 'Records' },
  'detail.log': { zh: '日志', en: 'Log' },
  'detail.records': { zh: '记录', en: 'Records' },
  'detail.notesTab': { zh: '备注', en: 'Notes' },
  'detail.skill': { zh: '快捷技能', en: 'Quick skills' },
  'detail.skillHint': { zh: '选择快捷技能，基于当前记录的全部资料生成内容。', en: 'Choose a skill to generate from this record\'s full context.' },
  'detail.skillGenerate': { zh: '生成', en: 'Generate' },
  'detail.skillRefine': { zh: 'AI微调', en: 'Refine' },
  'detail.skillRefinePlaceholder': { zh: '告诉 AI 需要怎么调整…', en: 'Tell AI how to adjust…' },
  'detail.skillSave': { zh: '保存到记录', en: 'Save to records' },
  'detail.skillSaved': { zh: '已保存到记录', en: 'Saved to records' },
  'detail.skillEmpty': { zh: '还没有生成内容。', en: 'No generated content yet.' },
  'detail.skillNoSkills': { zh: '后台还没有配置快捷技能。', en: 'No quick skills configured.' },
  'detail.skillPreview': { zh: '预览', en: 'Preview' },
  'detail.skillEdit': { zh: '编辑', en: 'Edit' },
  'detail.skillResult': { zh: '生成结果', en: 'Result' },
  'detail.skillRecordsEmpty': { zh: '还没有保存的 Skill 记录。', en: 'No saved skill records.' },
  'detail.skillRecordsEdit': { zh: '编辑记录', en: 'Edit record' },
  'detail.fileLog': { zh: '文件变更', en: 'File changes' },
  'detail.logEmpty': { zh: '还没有文件变更记录。', en: 'No file changes yet.' },
  'detail.logCreated': { zh: '新建记录', en: 'Created record' },
  'detail.logMerged': { zh: '合并到现有记录', en: 'Merged into existing record' },
  'detail.logFields': { zh: '写入字段', en: 'Fields' },
  'detail.logChanged': { zh: '字段变化', en: 'Changes' },
  'detail.activityEmpty': { zh: '还没有活动记录。', en: 'No activity yet.' },
  'detail.source.file': { zh: '文件', en: 'File' },
  'detail.source.manual': { zh: '人工', en: 'Manual' },
  'detail.source.ai': { zh: 'AI', en: 'AI' },
  'detail.source.note': { zh: '备注', en: 'Note' },
  'detail.source.merge': { zh: '合并', en: 'Merge' },
  'detail.source.system': { zh: '系统', en: 'System' },
  'detail.source.pipeline': { zh: '流程', en: 'Pipeline' },
  'detail.source.import': { zh: '导入', en: 'Import' },
  'detail.source.wiki': { zh: '档案', en: 'Profile' },
  'detail.action.entity.ai.create': { zh: '文件新建记录', en: 'Created from file' },
  'detail.action.entity.ai.merge': { zh: '文件合并到现有记录', en: 'Merged from file' },
  'detail.action.entity.update': { zh: '修改记录字段', en: 'Updated fields' },
  'detail.action.note.add': { zh: '添加备注', en: 'Added note' },
  'detail.action.note.update': { zh: '修改备注', en: 'Edited note' },
  'detail.action.note.delete': { zh: '删除备注', en: 'Deleted note' },
  'detail.action.entity.merge': { zh: '合并记录', en: 'Merged records' },
  'detail.action.document.analyzed': { zh: '解析文件', en: 'Parsed file' },
  'detail.action.document.organize': { zh: '归档文件', en: 'Filed document' },
  'detail.action.pipeline.event': { zh: '流程变更', en: 'Pipeline change' },
  'detail.action.entity.import': { zh: '导入材料', en: 'Imported material' },
  'detail.action.company.wiki.update': { zh: '更新公司档案', en: 'Updated company profile' },
  'detail.action.company.intel': { zh: '更新公司动态情报', en: 'Updated company intelligence' },
  'detail.action.company.cooperation': { zh: '更新合作信息', en: 'Updated cooperation' },
  'detail.switchPreview': { zh: '切换预览内容', en: 'Switch preview' },
  'detail.activityDocument': { zh: '文件：{name}', en: 'File: {name}' },
  'detail.activityDeleted': { zh: '已删除的备注', en: 'Deleted note' },
  'profile.archive': { zh: '档案', en: 'Profile' },
  'profile.basic': { zh: '基本信息', en: 'Basic info' },
  'profile.education': { zh: '教育背景', en: 'Education' },
  'profile.work': { zh: '工作经历', en: 'Experience' },
  'profile.projects': { zh: '项目经历', en: 'Projects' },
  'profile.self': { zh: '自我评价', en: 'Summary' },
  'profile.other': { zh: '其他信息', en: 'Other' },
  'profile.overview': { zh: '概述', en: 'Overview' },
  'profile.jobInfo': { zh: '职位信息', en: 'Job details' },
  'profile.publishInfo': { zh: '发布信息', en: 'Posting' },
  'profile.responsibilities': { zh: '岗位职责', en: 'Responsibilities' },
  'profile.requirements': { zh: '任职要求', en: 'Requirements' },
  'profile.clientInfo': { zh: '公司信息', en: 'Company' },
  'profile.contacts': { zh: '对接联系人', en: 'Contacts' },
  'profile.note': { zh: '备注', en: 'Notes' },
  'profile.ai': { zh: 'AI', en: 'AI' },
  'profile.manual': { zh: '手动', en: 'Manual' },
  'profile.addCard': { zh: '添加卡片', en: 'Add card' },
  'profile.addContent': { zh: '新增内容', en: 'Add content' },
  'profile.editCard': { zh: '编辑卡片', en: 'Edit card' },
  'profile.cardTitle': { zh: '卡片标题', en: 'Card title' },
  'profile.cardContent': { zh: '卡片内容', en: 'Card content' },
  'profile.preview': { zh: '预览', en: 'Preview' },
  'profile.emptyCard': { zh: '暂无内容，点击编辑', en: 'Empty — edit to add content' },
  'profile.deleteCard': { zh: '删除卡片', en: 'Delete card' },
  'profile.confirmDeleteCard': { zh: '删除这张卡片？', en: 'Delete this card?' },
  'profile.dragHint': { zh: '拖动排序', en: 'Drag to reorder' },
  'detail.collapseAside': { zh: '收起纪录', en: 'Collapse records' },
  'detail.groupContact': { zh: '联系方式', en: 'Contact' },
  'detail.groupCareer': { zh: '职业信息', en: 'Career' },
  'detail.groupEducation': { zh: '教育背景', en: 'Education' },
  'detail.groupCompensation': { zh: '薪资期望', en: 'Compensation' },
  'detail.groupPersonal': { zh: '个人信息', en: 'Personal' },
  'detail.groupOther': { zh: '其他信息', en: 'Other' },
  'detail.titleFields': { zh: '标题显示', en: 'Title fields' },
  'detail.titleFieldsHint': { zh: '选择在人才详情标题下展示的结构化字段。', en: 'Choose which structured fields appear under the talent title.' },
  'detail.profile': { zh: '简历排版', en: 'Formatted resume' },
  'detail.profileEmpty': { zh: '还没有排版后的简历。解析新简历会自动生成，也可以现在生成。', en: 'No formatted resume yet. It is generated for new resumes, or generate it now.' },
  'detail.generateProfile': { zh: '生成排版', en: 'Format resume' },
  'detail.generateContent': { zh: '生成内容', en: 'Generate content' },
  'detail.regenerateProfile': { zh: '重新排版', en: 'Re-format' },
  'detail.resizeAside': { zh: '拖动调整右栏宽度', en: 'Drag to resize' },
  'detail.created': { zh: '创建于 {value}', en: 'Created {value}' },
  'detail.updated': { zh: '更新于 {value}', en: 'Updated {value}' },
  'detail.expandAside': { zh: '展开纪录', en: 'Expand records' },
  'detail.setDefaultResume': { zh: '设为默认简历', en: 'Set as default resume' },
  'detail.defaultResume': { zh: '默认', en: 'Default' },
  'detail.noteKind.note': { zh: '备注', en: 'Note' },
  'detail.noteKind.call': { zh: '电话', en: 'Call' },
  'detail.noteKind.wechat': { zh: '微信', en: 'WeChat' },
  'detail.noteKind.email': { zh: '邮件', en: 'Email' },
  'detail.noteKind.meeting': { zh: '面谈', en: 'Meeting' },
  'detail.noFiles': { zh: '还没有附件', en: 'No attachments yet' },
  'detail.preview': { zh: '预览', en: 'Preview' },
  'detail.reveal': { zh: '在 Finder 中显示', en: 'Reveal in Finder' },
  'detail.open': { zh: '打开', en: 'Open' },
  'detail.copyPath': { zh: '复制路径', en: 'Copy path' },
  'detail.undoOrganize': { zh: '撤销整理', en: 'Undo filing' },
  'detail.organize': { zh: '整理文件', en: 'File documents' },
  'detail.reprocess': { zh: '重新解析', en: 'Re-process' },
  'detail.previewLoading': { zh: '正在准备预览…', en: 'Preparing preview…' },
  'detail.previewUnavailable': { zh: '无法预览这个文件', en: 'This file cannot be previewed' },
  'detail.textView': { zh: '文本', en: 'Text' },
  'detail.originalView': { zh: '原文', en: 'Original' },
  'detail.fullscreen': { zh: '全屏', en: 'Fullscreen' },
  'detail.exitFullscreen': { zh: '退出全屏', en: 'Exit fullscreen' },
  'detail.download': { zh: '下载', en: 'Download' },
  'detail.noText': { zh: '没有可用的文本', en: 'No text available' },
  'detail.locations': { zh: '位置', en: 'Locations' },
  'detail.primary': { zh: '主位置', en: 'Primary' },
  'detail.distributed': { zh: '分发副本', en: 'Distributed copy' },
  'detail.ownLocation': { zh: '本记录位置', en: 'This record location' },
  'detail.relatedLocation': { zh: '关联位置', en: 'Related location' },
  'detail.summary': { zh: '基本情况', en: 'Overview' },
  'detail.summaryEmpty': { zh: '还没有 AI 总结', en: 'No AI overview yet' },
  'detail.aside': { zh: '备注', en: 'Notes' },
  'detail.deleteNoteConfirm': { zh: '删除这条沟通备注？', en: 'Delete this note?' },
  'detail.deleteOutputConfirm': { zh: '删除这条 AI 生成内容？', en: 'Delete this generated content?' },
  'settings.newField': { zh: '新字段', en: 'New field' },
  'settings.dictUsage': { zh: '{n} 次引用', en: '{n} uses' },
  'detail.responsibilities': { zh: '岗位职责', en: 'Responsibilities' },
  'detail.requirements': { zh: '任职要求', en: 'Requirements' },
  'common.separatorHint': { zh: '用、分隔', en: 'Separate with commas' },
  'common.namePlaceholder': { zh: '姓名', en: 'Name' },
  'common.companyPlaceholder': { zh: '公司名称', en: 'Company' },
  'common.jobTitlePlaceholder': { zh: '职位名称', en: 'Job title' },
  'common.moveUp': { zh: '上移', en: 'Move up' },
  'common.moveDown': { zh: '下移', en: 'Move down' },
  'settings.identityRemove': { zh: '删除身份组', en: 'Remove identity group' },
  'settings.optionsHint': { zh: '选项/用/斜杠', en: 'Options/use/slashes' },
  'detail.workHistory': { zh: '工作经历', en: 'Experience' },
  'detail.education': { zh: '教育经历', en: 'Education' },
  'detail.projects': { zh: '项目经历', en: 'Projects' },
  'detail.skills': { zh: '技能', en: 'Skills' },
  'detail.processes': { zh: '流程记录', en: 'Pipelines' },
  'detail.related': { zh: '关联信息', en: 'Related' },
  'detail.contact': { zh: '联系方式', en: 'Contact' },
  'detail.jobClient': { zh: '公司信息', en: 'Company' },
  'detail.openJobs': { zh: '在招职位', en: 'Open jobs' },
  'detail.matchTitle': { zh: '匹配分析', en: 'Match analysis' },
  'detail.recommendTitle': { zh: '推荐语', en: 'Recommendation' },
  'detail.outreachTitle': { zh: '沟通话术', en: 'Outreach message' },
  'detail.interviewTitle': { zh: '面试问题', en: 'Interview questions' },
  'detail.aiTag': { zh: 'AI 打标签', en: 'AI tag' },
  'detail.tagging': { zh: '正在打标签…', en: 'Tagging…' },
  'detail.tagDone': { zh: '已打 {n} 个方向标签', en: 'Tagged {n} directions' },
  'detail.noTags': { zh: '暂无方向标签', en: 'No direction tags' },
  'tags.title': { zh: '标签体系', en: 'Tag taxonomy' },
  'tags.hint': { zh: '每个记录以一个领域为主，方向标签最多 3 个（可跨领域），人才与职位共用。', en: 'One primary domain, up to three tags (cross-domain allowed), shared by talents and jobs.' },
  'tags.addDomain': { zh: '新建领域', en: 'New domain' },
  'tags.addNode': { zh: '新建方向', en: 'New direction' },
  'tags.editDomain': { zh: '编辑领域', en: 'Edit domain' },
  'tags.editNode': { zh: '编辑方向', en: 'Edit direction' },
  'tags.label': { zh: '名称', en: 'Label' },
  'tags.id': { zh: 'ID', en: 'ID' },
  'tags.summary': { zh: '一句话摘要', en: 'One-line summary' },
  'tags.definition': { zh: '完整定义（Markdown）', en: 'Full definition (Markdown)' },
  'tags.aliases': { zh: '别名（逗号分隔）', en: 'Aliases (comma separated)' },
  'tags.color': { zh: '颜色', en: 'Color' },
  'tags.archive': { zh: '归档', en: 'Archive' },
  'tags.archived': { zh: '已归档', en: 'Archived' },
  'tags.talentCount': { zh: '人才 {n}', en: 'Talents {n}' },
  'tags.jobCount': { zh: '职位 {n}', en: 'Jobs {n}' },
  'tags.nodeCount': { zh: '{n} 个方向', en: '{n} directions' },
  'tags.export': { zh: '导出 JSON', en: 'Export JSON' },
  'tags.import': { zh: '导入 JSON', en: 'Import JSON' },
  'tags.importHint': { zh: '粘贴或上传标签体系 JSON，保存后替换现有体系（导出的格式即可）。', en: 'Paste or upload taxonomy JSON; saving replaces the current taxonomy.' },
  'tags.importApply': { zh: '导入并保存', en: 'Import and save' },
  'tags.backfill': { zh: '补全缺失标签', en: 'Fill missing tags' },
  'tags.backfillDone': { zh: '已处理 {processed} 条，补上 {tagged} 条，剩余 {remaining} 条', en: 'Processed {processed}, tagged {tagged}, remaining {remaining}' },
  'tags.all': { zh: '全部', en: 'All' },
  'tags.usedOnly': { zh: '仅显示有使用', en: 'Used only' },
  'tags.sort': { zh: '排序', en: 'Sort' },
  'tags.sortOrder': { zh: '默认顺序', en: 'Default order' },
  'tags.sortUsage': { zh: '使用量', en: 'Usage' },
  'tags.direction': { zh: '方向', en: 'Direction' },
  'tags.talentCol': { zh: '人才', en: 'Talents' },
  'tags.jobCol': { zh: '职位', en: 'Jobs' },
  'tags.emptyFiltered': { zh: '没有匹配的方向', en: 'No matching directions' },
  'tags.usage': { zh: '人才 {talent} · 职位 {job}', en: '{talent} talents · {job} jobs' },
  'tags.noDomains': { zh: '还没有领域，先新建一个。', en: 'No domains yet.' },
  'tags.promptHint': { zh: '打标签提示词在「设置 → 提示词 → 方向标签」中可改。', en: 'Edit the tagging prompt in Settings → Prompts → Direction tags.' },
  'tags.listView': { zh: '列表', en: 'List' },
  'tags.boardView': { zh: '看板', en: 'Board' },
  'tags.relatedTalent': { zh: '相关人才', en: 'Talents' },
  'tags.relatedJob': { zh: '相关职位', en: 'Jobs' },
  'tags.relatedEmpty': { zh: '还没有记录使用这个标签', en: 'No records use this tag yet' },
  'tags.relatedTalentEmpty': { zh: '还没有人才使用这个标签', en: 'No talents use this tag yet' },
  'tags.relatedJobEmpty': { zh: '还没有职位使用这个标签', en: 'No jobs use this tag yet' },
  'tags.relatedEdit': { zh: '编辑标签', en: 'Edit tag' },
  'tags.about': { zh: '简介', en: 'Overview' },
  'tags.ownerDomain': { zh: '所属领域', en: 'Domain' },
  'detail.summaryTalent': { zh: '人才基本情况', en: 'Talent overview' },
  'detail.basicInfo': { zh: '基本信息', en: 'Overview' },
  'detail.originalResume': { zh: '原始简历', en: 'Original resume' },
  'detail.pipelinesTab': { zh: '流程', en: 'Pipelines' },
  'detail.pipelineTab': { zh: 'Pipeline', en: 'Pipeline' },
  'detail.structured': { zh: '结构化信息', en: 'Structured details' },
  'detail.editPrompt': { zh: '编辑提示词', en: 'Edit prompt' },
  'detail.generateSummary': { zh: '生成AI总结', en: 'Generate AI summary' },
  'detail.regenerateSummary': { zh: '重新生成AI总结', en: 'Regenerate AI summary' },
  'detail.summaryHint': { zh: '提示词可在「设置 → 提示词 → 人才基本情况」中自定义。', en: 'Customize the prompt under Settings → Prompts → Talent overview.' },
  'detail.resumeHint': { zh: '直接预览已关联的原始简历；有多份时可在顶部切换。', en: 'Preview the linked original resume; switch attachments above when there are several.' },
  'detail.resumeCount': { zh: '共 {n} 份', en: '{n} files' },
  'detail.addToPipeline': { zh: '推荐到职位', en: 'Add to pipeline' },
  'detail.addTalent': { zh: '添加人选到流程', en: 'Add candidate' },
  'detail.editFields': { zh: '编辑字段', en: 'Edit fields' },
  'detail.emptyValue': { zh: '未填写', en: 'Empty' },
  'detail.deleteConfirm': { zh: '确定删除「{name}」？', en: 'Delete "{name}"?' },
  'detail.deleteRecycleHint': { zh: '删除后会进入回收站，默认保留 30 天，可恢复或手动清空。', en: 'Deleted items go to the recycle bin for 30 days and can be restored.' },
  'detail.deleteCounts': { zh: '将一并移入回收站：{entities} 条记录、{jobs} 个职位、{pipelines} 个流程、{documents} 份文档、{notes} 条备注、{files} 个文件。', en: 'Will move to recycle: {entities} records, {jobs} jobs, {pipelines} pipelines, {documents} documents, {notes} notes, {files} files.' },
  'detail.deleteCascade': { zh: '同时删除该公司下的 {n} 个职位及其流程', en: 'Also delete {n} jobs and their pipelines' },
  'detail.deleteBlocked': { zh: '该公司下还有职位。请勾选“同时删除职位”后再确认。', en: 'This company still has jobs. Check the cascade option to continue.' },
  'recycle.title': { zh: '回收站', en: 'Recycle bin' },
  'recycle.hint': { zh: '删除的内容默认保留 30 天，到期自动彻底删除。', en: 'Deleted items are kept for 30 days, then permanently removed.' },
  'recycle.empty': { zh: '回收站是空的。', en: 'The recycle bin is empty.' },
  'recycle.deletedAt': { zh: '删除时间', en: 'Deleted' },
  'recycle.purgeAt': { zh: '彻底删除时间', en: 'Purge after' },
  'recycle.restore': { zh: '恢复', en: 'Restore' },
  'recycle.purge': { zh: '彻底删除', en: 'Delete permanently' },
  'recycle.emptyAll': { zh: '清空回收站', en: 'Empty recycle bin' },
  'recycle.emptyConfirm': { zh: '清空回收站会永久删除其中所有记录和文件，且无法恢复。', en: 'Emptying the recycle bin permanently deletes all records and files.' },
  'recycle.restoreConfirm': { zh: '恢复到原位置？', en: 'Restore to the original location?' },
  'recycle.restored': { zh: '已恢复', en: 'Restored' },
  'recycle.purged': { zh: '已彻底删除', en: 'Permanently deleted' },
  'recycle.purgeConfirm': { zh: '彻底删除后无法恢复，记录和文件都会被删除。', en: 'This permanently removes the record and its files.' },
  'recycle.entities': { zh: '记录', en: 'Records' },
  'recycle.jobs': { zh: '职位', en: 'Jobs' },
  'recycle.pipelines': { zh: '流程', en: 'Pipelines' },
  'recycle.documents': { zh: '文档', en: 'Documents' },
  'recycle.notes': { zh: '备注', en: 'Notes' },
  'recycle.files': { zh: '文件', en: 'Files' },
  'recycle.remaining': { zh: '剩余 {n} 天', en: '{n} days left' },
  'detail.deleteHint': { zh: '删除后仍会保留源文件与解析历史。', en: 'Source files and analysis history are kept.' },
  'detail.mergeHint': { zh: '目标记录：', en: 'Target record:' },
  'detail.mergeEmpty': { zh: '没有同类型的其他记录可合并', en: 'No other records of this type to merge into' },
  'detail.relatedClient': { zh: '所属公司', en: 'Company' },
  'detail.stage': { zh: '阶段', en: 'Stage' },
  'detail.stageEvents': { zh: '阶段记录', en: 'Stage history' },
  'detail.nextAction': { zh: '下次跟进', en: 'Next follow-up' },
  'detail.talent': { zh: '人选', en: 'Talent' },
  'detail.job': { zh: '职位', en: 'Job' },
  'detail.client': { zh: '公司', en: 'Company' },
  'files.title': { zh: '文件', en: 'Files' },
  'files.name': { zh: '文件', en: 'File' },
  'files.status': { zh: '状态', en: 'Status' },
  'files.entities': { zh: '关联记录', en: 'Records' },
  'files.location': { zh: '主位置', en: 'Primary location' },
  'files.organized': { zh: '已整理', en: 'Filed' },
  'files.unorganized': { zh: '未整理', en: 'Not filed' },
  'files.reprocess': { zh: '重新解析', en: 'Re-process' },
  'files.organize': { zh: '整理', en: 'File' },
  'files.undo': { zh: '撤销整理', en: 'Undo filing' },
  'files.empty': { zh: '还没有文件', en: 'No files yet' },
  'files.status.new': { zh: '新文件', en: 'New' },
  'files.status.pending': { zh: '待解析', en: 'Pending' },
  'files.status.extracting': { zh: '抽取中', en: 'Extracting' },
  'files.status.analyzing': { zh: '解析中', en: 'Analysing' },
  'files.status.ready': { zh: '已完成', en: 'Ready' },
  'files.status.failed': { zh: '失败', en: 'Failed' },
  'files.status.unsupported': { zh: '不支持', en: 'Unsupported' },
  'files.status.skipped': { zh: '已跳过', en: 'Skipped' },
  'files.status.unparsed': { zh: '未解析', en: 'Not parsed' },
  'files.status.missing': { zh: '已丢失', en: 'Missing' },
  'queue.title': { zh: '待处理', en: 'Inbox' },
  'queue.empty': { zh: '没有需要处理的项', en: 'Nothing needs attention' },
  'queue.kind.extract_failed': { zh: '抽取失败', en: 'Extraction failed' },
  'queue.kind.unknown_type': { zh: '无法判断类型', en: 'Unknown type' },
  'queue.kind.low_confidence': { zh: '低置信度', en: 'Low confidence' },
  'queue.kind.duplicate': { zh: '疑似重复', en: 'Possible duplicate' },
  'queue.kind.dict_proposed': { zh: '字典待确认', en: 'Dictionary entries' },
  'queue.kind.dict_pending': { zh: '字典待确认', en: 'Dictionary to confirm' },
  'queue.kind.content_review': { zh: 'AI 档案建议', en: 'AI archive suggestions' },
  'queue.kind.wiki_review': { zh: 'AI 公司档案建议', en: 'AI company archive suggestions' },
  'queue.kind.missing_file': { zh: '文件丢失', en: 'Missing file' },
  'queue.kind.organize_failed': { zh: '归档失败', en: 'Filing failed' },
  'queue.kind.review': { zh: '需要核对', en: 'Review' },
  'queue.dictPendingHint': { zh: 'AI 解析到了字典里没有的地点、公司、学校或学历。请选择标准词条并把它设为别名；确认后才能继续建档。', en: 'AI found a dictionary value that does not exist. Map it to a standard entry as an alias before continuing.' },
  'queue.dictStandardPlaceholder': { zh: '输入标准名称，例如：杭州', en: 'Standard name, e.g. Hangzhou' },
  'queue.dictConfirmAlias': { zh: '确认并设为别名', en: 'Confirm as alias' },
  'queue.dictIgnoreField': { zh: '忽略此字段', en: 'Ignore field' },
  'queue.dictResolved': { zh: '已确认', en: 'Confirmed' },
  'queue.dictOpenSettings': { zh: '打开字典设置', en: 'Open dictionary settings' },
  'queue.resolve': { zh: '处理', en: 'Resolve' },
  'queue.retry': { zh: '重试', en: 'Retry' },
  'queue.ignore': { zh: '忽略', en: 'Ignore' },
  'dashboard.title': { zh: '仪表盘', en: 'Dashboard' },
  'dashboard.talent': { zh: '人才', en: 'Talent' },
  'dashboard.job': { zh: '职位', en: 'Jobs' },
  'dashboard.client': { zh: '公司', en: 'Companies' },
  'dashboard.pipeline': { zh: '进行中流程', en: 'Active pipelines' },
  'dashboard.queue': { zh: '待处理', en: 'Needs attention' },
  'dashboard.stages': { zh: '流程分布', en: 'Pipeline stages' },
  'dashboard.recent': { zh: '最近更新', en: 'Recently updated' },
  'dashboard.source': { zh: '数据源', en: 'Data source' },
  'dashboard.lastScan': { zh: '上次扫描', en: 'Last scan' },
  'dashboard.documents': { zh: '文档', en: 'Documents' },
  'dashboard.ready': { zh: '已完成', en: 'Ready' },
  'dashboard.failed': { zh: '失败', en: 'Failed' },
  'dashboard.refresh': { zh: '刷新', en: 'Refresh' },
  'dashboard.newThisWeek': { zh: '本周新增', en: 'New this week' },
  'dashboard.activePipelines': { zh: '进行中流程', en: 'Active pipelines' },
  'dashboard.activity': { zh: '近 14 天新增', en: 'Added in the last 14 days' },
  'dashboard.activityHint': { zh: '人才 · 职位 · 公司', en: 'Talent · jobs · companies' },
  'dashboard.funnel': { zh: '流程分布', en: 'Pipeline stages' },
  'dashboard.upcoming': { zh: '即将跟进', en: 'Upcoming follow-ups' },
  'dashboard.upcomingHint': { zh: '未来 7 天与已逾期', en: 'Next 7 days and overdue' },
  'dashboard.upcomingEmpty': { zh: '没有需要跟进的流程', en: 'No follow-ups due' },
  'dashboard.stale': { zh: '停滞流程', en: 'Stalled pipelines' },
  'dashboard.staleHint': { zh: '超过 14 天没有更新', en: 'No updates for 14+ days' },
  'dashboard.staleEmpty': { zh: '没有停滞的流程', en: 'No stalled pipelines' },
  'dashboard.overdue': { zh: '已逾期', en: 'Overdue' },
  'dashboard.daysAgo': { zh: '{n} 天未更新', en: '{n} days without updates' },
  'dashboard.health': { zh: '数据源状态', en: 'Data source health' },
  'dashboard.scanNow': { zh: '立即扫描', en: 'Scan now' },
  'dashboard.goQueue': { zh: '去待处理', en: 'Open inbox' },
  'dashboard.goFiles': { zh: '查看文件', en: 'View files' },
  'dashboard.readyDocs': { zh: '已解析', en: 'Ready' },
  'dashboard.failedDocs': { zh: '失败', en: 'Failed' },
  'dashboard.pendingDocs': { zh: '处理中', en: 'In progress' },
  'dashboard.totalWeek': { zh: '本周 +{n}', en: '+{n} this week' },
  'dashboard.stageCount': { zh: '{n} 人', en: '{n}' },
  'dashboard.won': { zh: '已成功', en: 'won' },
  'dashboard.lost': { zh: '已失败', en: 'lost' },
  'dashboard.lastScanValue': { zh: '上次扫描 {when}', en: 'Last scan {when}' },
  'dashboard.openPipeline': { zh: '打开流程', en: 'Open pipeline' },
  'queue.openRecord': { zh: '查看记录', en: 'Open record' },
  'queue.openSettings': { zh: '去字典设置', en: 'Open dictionaries' },
  'queue.confirmEntry': { zh: '确认', en: 'Confirm' },
  'queue.confirmed': { zh: '已确认', en: 'Confirmed' },
  'queue.retryAnalyze': { zh: '重新解析', en: 'Re-analyse' },
  'queue.retryOrganize': { zh: '重试整理', en: 'Retry filing' },
  'queue.rescan': { zh: '重新扫描', en: 'Rescan' },
  'queue.reveal': { zh: '在 Finder 中显示', en: 'Reveal in Finder' },
  'queue.markDone': { zh: '标记已处理', en: 'Mark done' },
  'queue.viewRaw': { zh: '查看模型原始输出', en: 'Show raw model output' },
  'queue.hideRaw': { zh: '收起原始输出', en: 'Hide raw output' },
  'queue.entriesHint': { zh: '以下词条来自最近一次解析；确认后会归入字典：', en: 'These entries came from the last analysis; confirm to add them to the dictionary:' },
  'queue.dictDone': { zh: '完成', en: 'Done' },
  'queue.assist': { zh: '人工修正', en: 'Correct with AI' },
  'queue.assistHint': { zh: '用自然语言告诉 AI 怎么处理这条待处理项，AI 会直接执行并说明结果。', en: 'Tell the AI in plain language how to handle this item; it will act and explain the result.' },
  'queue.assistPlaceholder': { zh: '例如：把感知算法工程师的薪资下限改成 5 万；或者：这份文件其实是职位描述，请重新解析', en: 'e.g. set the salary floor of this job to 50k, or this file is actually a job description — re-analyse it' },
  'queue.assistRun': { zh: '交给 AI 处理', en: 'Let the AI handle it' },
  'queue.assistExample1': { zh: '把薪资改成月薪 5.8 万', en: 'Set the salary to 58k/month' },
  'queue.assistExample2': { zh: '这份文件其实是职位描述，请重新解析', en: 'This file is a job description — re-analyse it' },
  'queue.assistExample3': { zh: '确认这些词条', en: 'Confirm these dictionary entries' },
  'queue.assistExample4': { zh: '把这份简历关联到张三', en: 'Link this resume to Zhang San' },
  'queue.assistResolved': { zh: '已处理', en: 'Resolved' },
  'queue.assistNoChange': { zh: '未修改数据', en: 'No changes' },
  'queue.assistAction': { zh: '动作：{action}', en: 'Action: {action}' },
  'queue.reprocessQueued': { zh: '已重新加入解析队列', en: 'Queued for re-analysis' },
  'queue.missingHint': { zh: '文件已不在数据源中；重新扫描会尝试重新定位。', en: 'The file is no longer in the source folder; a rescan will try to locate it again.' },
  'board.title': { zh: '流程看板', en: 'Pipeline board' },
  'board.empty': { zh: '这个阶段还没有人选', en: 'No candidates at this stage' },
  'board.filter': { zh: '筛选', en: 'Filters' },
  'board.allJobs': { zh: '全部职位', en: 'All jobs' },
  'board.allClients': { zh: '全部公司', en: 'All companies' },
  'board.add': { zh: '新建流程', en: 'New pipeline' },
  'board.pickTalent': { zh: '选择人选', en: 'Pick a talent' },
  'board.pickJob': { zh: '选择职位', en: 'Pick a job' },
  'board.stage': { zh: '阶段', en: 'Stage' },
  'board.days': { zh: '停留 {n} 天', en: '{n} days' },
  'board.move': { zh: '推进阶段', en: 'Move stage' },
  'board.created': { zh: '创建成功', en: 'Created' },
  'settings.title': { zh: '设置', en: 'Settings' },
  'settings.groupSource': { zh: '数据源', en: 'Data source' },
  'settings.groupAI': { zh: 'AI', en: 'AI' },
  'settings.groupData': { zh: '数据结构', en: 'Data model' },
  'settings.groupPlugin': { zh: '插件', en: 'Plugin' },
  'settings.display': { zh: '显示', en: 'Display' },
  'settings.showRecordTimes': { zh: '显示创建与更新时间', en: 'Show created and updated times' },
  'settings.showRecordTimesHint': { zh: '控制人才、职位、公司、流程详情页标题下方是否显示系统时间。', en: 'Show system created/updated times under detail page titles.' },
  'settings.sidebar': { zh: '侧边栏计数', en: 'Sidebar counts' },
  'settings.sidebarHint': { zh: '控制左侧导航栏是否显示各模块的数量。', en: 'Control whether the sidebar shows counts for each module.' },
  'settings.showCount': { zh: '显示数量', en: 'Show count' },
  'settings.showAll': { zh: '全部显示', en: 'Show all' },
  'settings.hideAll': { zh: '全部隐藏', en: 'Hide all' },
  'settings.source': { zh: '当前数据源', en: 'Data source' },
  'settings.sourcePath': { zh: '路径', en: 'Path' },
  'settings.sourceChange': { zh: '更换数据源', en: 'Change source' },
  'settings.rescan': { zh: '重新扫描', en: 'Rescan' },
  'settings.rebuild': { zh: '重建索引', en: 'Rebuild index' },
  'settings.rebuildConfirm': {
    zh: '重建索引会把所有文档标记为待解析，并再次调用模型解析。确定继续？',
    en: 'Rebuilding marks every document for analysis again and calls the model. Continue?',
  },
  'settings.rebuildDone': { zh: '已标记 {n} 个文件，后台开始处理', en: '{n} files marked for analysis' },
  'settings.disconnect': { zh: '断开数据源', en: 'Disconnect' },
  'settings.globalRules': { zh: '全局规则（跨数据源共享）', en: 'Shared rules (all data sources)' },
  'settings.scan': { zh: '扫描与处理', en: 'Scanning' },
  'settings.scanMinutes': { zh: '自动扫描间隔（分钟，0 关闭）', en: 'Auto scan interval (minutes, 0 off)' },
  'settings.maxPerRun': { zh: '每轮最多解析文件数', en: 'Max files per run' },
  'settings.organize': { zh: '归档与分发', en: 'Filing and distribution' },
  'settings.organizeEnabled': { zh: '自动归档', en: 'Auto-file documents' },
  'settings.inbox': { zh: '投递口目录', en: 'Inbox folder' },
  'settings.watchRoot': { zh: '数据源根目录的文件也参与自动归档', en: 'Also file documents dropped at the source root' },
  'settings.roots': { zh: '分类目录', en: 'Category folders' },
  'settings.templates': { zh: '目录模板', en: 'Folder templates' },
  'settings.templatesHint': {
    zh: '可用变量：{name} 姓名、{company} 当前公司、{domain} 领域、{tags} 标签、{city} 城市、{school} 学校、{current_title} 当前职位、{title} 记录标题、{client} 职位公司、{shortId} 短编号。空值自动省略，重名时自动追加短编号。',
    en: 'Tokens: {name}, {company}, {domain}, {tags}, {city}, {school}, {current_title}, {title}, {client}, {shortId}. Empty values collapse; collisions append a short ID.',
  },
  'settings.templatePreview': { zh: '目录预览', en: 'Folder preview' },
  'settings.templateExisting': { zh: '只影响之后新建的目录；已有目录不会自动改名。', en: 'Applies to new folders only; existing folders are not renamed.' },
  'settings.templatePlaceholderTalent': { zh: '{name}-{company}-{domain}', en: '{name}-{company}-{domain}' },
  'settings.templatePlaceholderJob': { zh: '{client}/{title}', en: '{client}/{title}' },
  'settings.templatePlaceholderClient': { zh: '{title}', en: '{title}' },
  'settings.fileNames': { zh: '文件命名', en: 'File naming' },
  'settings.fileNamesHint': { zh: '归档前按模板重命名；可用 {name}、{company}、{domain}、{tags}、{original}。', en: 'Rename files before filing. Use {name}, {company}, {domain}, {tags}, {original}.' },
  'settings.duplicateFolder': { zh: '重复文件夹', en: 'Duplicate folder' },
  'settings.duplicateFolderHint': { zh: '根目录下自动创建；SHA-256 相同的文件直接移入，不进入待处理。', en: 'Auto-created at the source root. Files with identical SHA-256 are moved here without a review task.' },
  'settings.fileNameTalent': { zh: '简历文件', en: 'Resume file' },
  'settings.fileNameJob': { zh: '职位文件', en: 'Job file' },
  'settings.fileNameClient': { zh: '公司文件', en: 'Company file' },
  'settings.distribute': { zh: '多记录文件的分发方式', en: 'Distribution for multi-record files' },
  'settings.distribute.copy': { zh: '复制到每个关联目录', en: 'Copy into every related folder' },
  'settings.distribute.primary': { zh: '只移动主位置，其他记录只记链接', en: 'Primary location only' },
  'settings.ai': { zh: 'AI 模型', en: 'AI model' },
  'settings.aiFollow': { zh: '跟随 Harness 默认模型', en: 'Follow the Harness default model' },
  'settings.aiProvider': { zh: 'Provider', en: 'Provider' },
  'settings.aiModel': { zh: '模型', en: 'Model' },
  'settings.aiCurrent': { zh: '当前使用：{model}', en: 'In use: {model}' },
  'settings.rules': { zh: '规则', en: 'Rules' },
  'settings.prompts': { zh: '提示词', en: 'Prompts' },
  'settings.skills': { zh: 'Skill', en: 'Skills' },
  'settings.skillsHint': { zh: '快捷技能是面向人才、职位、公司详情页和流程详情的 AI 处理能力，与内置提示词分开配置。', en: 'Quick skills are AI actions for talent, job, client and pipeline details, configured separately from built-in prompts.' },
  'settings.addSkill': { zh: '新增 Skill', en: 'Add skill' },
  'settings.skillId': { zh: 'ID', en: 'ID' },
  'settings.skillTitle': { zh: '名称', en: 'Title' },
  'settings.skillDescription': { zh: '说明', en: 'Description' },
  'settings.skillPrompt': { zh: '提示词', en: 'Prompt' },
  'settings.skillVars': { zh: '可用变量：', en: 'Variables: ' },
  'settings.promptVars': { zh: '可用变量', en: 'Variables' },
  'settings.resetSection': { zh: '恢复默认', en: 'Reset to defaults' },
  'settings.resetSectionConfirm': { zh: '确定恢复这个分区的默认值？', en: 'Reset this section to defaults?' },
  'settings.fields': { zh: '字段', en: 'Fields' },
  'settings.reports': { zh: '推荐报告', en: 'Recommendation reports' },
  'settings.contentTemplates': { zh: '内容模板', en: 'Content templates' },
  'settings.contentTemplatesHint': { zh: '人才基本信息、职位档案、公司档案的章节结构。修改职位档案请选择对应字段；解析和展示都会使用这里的模板。', en: 'Sections for talent profiles, job archives and company archives. Templates drive parsing and display.' },
  'settings.templateSectionTitle': { zh: '章节名称', en: 'Section title' },
  'settings.templateInstruction': { zh: '解析说明（可选）', en: 'Parsing instruction (optional)' },
  'settings.templateNoField': { zh: '自定义内容', en: 'Custom content' },
  'settings.addTemplateSection': { zh: '新增章节', en: 'Add section' },
  'settings.newTemplateSection': { zh: '新增章节', en: 'New section' },
  'settings.companyWikiHint': { zh: '公司档案的固定章节名称和顺序。修改会同步到所有公司；已有内容按章节保留。', en: 'Fixed company archive sections and order. Changes apply to all companies; content is preserved by section.' },
  'settings.moveUp': { zh: '上移', en: 'Move up' },
  'settings.moveDown': { zh: '下移', en: 'Move down' },
  'settings.identity': { zh: '身份与去重', en: 'Identity and dedupe' },
  'settings.identityHint': {
    zh: '每一行是一组身份键；组内字段全部相同就视为同一条记录。',
    en: 'Each row is an identity group; when every field in a group matches, it is the same record.',
  },
  'settings.paths': { zh: '路径提示', en: 'Path hints' },
  'settings.scanRules': { zh: '扫描规则', en: 'Scan rules' },
  'settings.scanInclude': { zh: '包含的扩展名（空格分隔）', en: 'Included extensions (space separated)' },
  'settings.scanExclude': { zh: '排除路径（每行一条，支持 glob）', en: 'Excluded paths (one glob per line)' },
  'settings.pathsHint': {
    zh: '按路径或文件名给 AI 一个类型提示；未命中的文件由 AI 判断。',
    en: 'Give the model a type hint from the path or file name; unmatched files are classified by the model.',
  },
  'settings.stages': { zh: '流程阶段', en: 'Pipeline stages' },
  'settings.stageId': { zh: '标识', en: 'Id' },
  'settings.stageLabel': { zh: '名称', en: 'Label' },
  'settings.stageKind': { zh: '结果', en: 'Outcome' },
  'settings.failReasons': { zh: '失败原因', en: 'Failure reasons' },
  'settings.dicts': { zh: '字典', en: 'Dictionaries' },
  'settings.dictEntries': { zh: '词条', en: 'Entries' },
  'settings.dictAliases': { zh: '别名', en: 'Aliases' },
  'settings.dictProposed': { zh: '待确认', en: 'Proposed' },
  'settings.dictVerified': { zh: '已确认', en: 'Verified' },
  'settings.dictVerify': { zh: '确认', en: 'Verify' },
  'settings.dictAddEntry': { zh: '新增词条', en: 'Add entry' },
  'settings.dictAddAlias': { zh: '新增别名', en: 'Add alias' },
  'settings.dictMerge': { zh: '合并到', en: 'Merge into' },
  'settings.dictSearch': { zh: '搜索词条…', en: 'Search entries…' },
  'settings.dictEmpty': { zh: '暂无词条', en: 'No entries' },
  'settings.dictCount': { zh: '{n} 个词条 · {p} 个待确认', en: '{n} entries · {p} proposed' },
  'settings.about': { zh: '关于', en: 'About' },
  'settings.version': { zh: '版本', en: 'Version' },
  'settings.pluginData': { zh: '插件数据目录', en: 'Plugin data folder' },
  'settings.workspace': { zh: '数据源状态目录', en: 'Data source state folder' },
  'settings.privacy': {
    zh: '只把被解析文档的文本发送给当前配置的模型服务；结构化数据、备注与索引只保存在本机。',
    en: 'Only the text of documents being analysed is sent to the configured model service; structured data, notes and indexes stay on this machine.',
  },
  'settings.saved': { zh: '已保存', en: 'Saved' },
  'settings.rulesSaved': { zh: '规则已保存', en: 'Rules saved' },
  'settings.errors': { zh: '保存失败', en: 'Save failed' },
  'settings.addField': { zh: '添加字段', en: 'Add field' },
  'settings.fieldId': { zh: 'id', en: 'id' },
  'settings.fieldLabel': { zh: '名称', en: 'Label' },
  'settings.fieldType': { zh: '类型', en: 'Type' },
  'settings.fieldDict': { zh: '字典', en: 'Dictionary' },
  'settings.fieldList': { zh: '入列表', en: 'In list' },
  'settings.fieldRemove': { zh: '移除', en: 'Remove' },
  'settings.addStage': { zh: '添加阶段', en: 'Add stage' },
  'settings.addReason': { zh: '添加原因', en: 'Add reason' },
  'settings.identityAdd': { zh: '添加身份组', en: 'Add identity group' },
  'settings.hintAdd': { zh: '添加提示', en: 'Add hint' },
  'common.close': { zh: '关闭', en: 'Close' },
  'common.cancel': { zh: '取消', en: 'Cancel' },
  'common.confirm': { zh: '确定', en: 'Confirm' },
  'common.delete': { zh: '删除', en: 'Delete' },
  'common.save': { zh: '保存', en: 'Save' },
  'common.add': { zh: '添加', en: 'Add' },
  'common.search': { zh: '搜索', en: 'Search' },
  'common.create': { zh: '新建', en: 'Create' },
  'common.loading': { zh: '加载中…', en: 'Loading…' },
  'common.error': { zh: '出错了', en: 'Something went wrong' },
  'common.none': { zh: '未填写', en: 'Empty' },
  'common.unknown': { zh: '未知', en: 'Unknown' },
  'common.today': { zh: '今天', en: 'Today' },
  'common.justNow': { zh: '刚刚', en: 'Just now' },
  'common.minutesAgo': { zh: '{n} 分钟前', en: '{n} min ago' },
  'common.hoursAgo': { zh: '{n} 小时前', en: '{n} h ago' },
  'common.daysAgo': { zh: '{n} 天前', en: '{n} d ago' },
  'common.select': { zh: '请选择', en: 'Select' },
  'common.new': { zh: '新建', en: 'New' },
  'common.rename': { zh: '重命名', en: 'Rename' },
}

const TEXT = { zh: {}, en: {} }
for (const [key, value] of Object.entries(STRINGS)) {
  TEXT.zh[key] = value.zh
  TEXT.en[key] = value.en
}

function makeTranslator(bound) {
  return function translate(key, vars) {
    let value = ''
    if (typeof bound === 'function') {
      try {
        value = bound(key)
      } catch {
        value = ''
      }
    }
    if (!value || value === key) value = TEXT.zh[key] || key
    if (vars) {
      for (const name of Object.keys(vars)) value = value.split(`{${name}}`).join(String(vars[name]))
    }
    return value
  }
}

const UI = {
  accent: '#1D9BF0',
  accentHover: '#1A8CD8',
  noteKinds: ['communication', 'other'],
  aiLabels: {
    match: 'detail.matchTitle',
    recommend: 'detail.recommendTitle',
    outreach: 'detail.outreachTitle',
    interview: 'detail.interviewTitle',
  },
  typeLabels: {
    talent: 'nav.talent',
    job: 'nav.job',
    client: 'nav.client',
    pipeline: 'nav.pipeline',
  },
  fieldTypes: ['text', 'longtext', 'number', 'range', 'date', 'select', 'multiselect', 'tags', 'taxonomy', 'taxonomy_domain', 'ref', 'entity', 'json', 'bool', 'phone', 'email', 'url'],
}

function taxDomains(taxonomy) {
  return taxonomy && Array.isArray(taxonomy.domains) ? taxonomy.domains : []
}

function taxNodeMap(taxonomy) {
  const map = new Map()
  for (const domain of taxDomains(taxonomy)) {
    for (const node of Array.isArray(domain.children) ? domain.children : []) map.set(node.id, { domain, node })
  }
  return map
}

function taxPath(taxonomy, id) {
  const found = taxNodeMap(taxonomy).get(id)
  return found ? `${found.domain.label} › ${found.node.label}` : String(id || '')
}

function taxColor(taxonomy, id) {
  const found = taxNodeMap(taxonomy).get(id)
  return found ? found.domain.color || '' : ''
}

function DomainPill({ taxonomy, value }) {
  const domain = taxDomains(taxonomy).find((entry) => entry.id === value)
  if (!domain) return null
  const color = domain.color || 'var(--hs-accent)'
  return h(
    'span',
    {
      className: 'hs-domain-pill',
      title: `领域：${domain.label}`,
      'aria-label': `领域：${domain.label}`,
      style: { '--hs-domain-color': color },
    },
    h('span', { className: 'hs-domain-pill-dot' }),
    h('strong', { className: 'hs-domain-pill-name' }, domain.label),
  )
}

function TaxonomyPills({ taxonomy, value, max = 3, showDomain = false, primaryDomain = '' }) {
  const map = taxNodeMap(taxonomy)
  const items = (Array.isArray(value) ? value : []).map((item) => (typeof item === 'string' ? { id: item, label: item } : item)).filter(Boolean)
  if (!items.length) return null
  return h(
    'span',
    { className: 'hs-taxonomy' },
    items.slice(0, max).map((item) => {
      const found = map.get(item.id)
      const label = found ? found.node.label : item.label || item.id
      const domainLabel = found ? found.domain.label : ''
      const otherDomain = Boolean(found && primaryDomain && found.domain.id !== primaryDomain)
      return h(
        'span',
        {
          key: item.id,
          className: cls('hs-taxonomy-pill', otherDomain && 'is-other-domain'),
          title: found ? `${domainLabel} › ${label}` : label,
        },
        found && showDomain ? h('span', { className: 'domain' }, domainLabel) : null,
        found && otherDomain ? h('span', { className: 'hs-taxonomy-dot', style: found.domain.color ? { background: found.domain.color } : undefined }) : null,
        h('span', null, label),
      )
    }),
    items.length > max ? h('span', { className: 'hs-taxonomy-pill' }, `+${items.length - max}`) : null,
  )
}

const CSS = `
.hs-root{--hs-accent:#1D9BF0;--hs-accent-hover:#1A8CD8;height:100%;min-height:0;display:flex;flex-direction:column;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:400 15px/1.45 var(--dsh-font-family-text,-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif);overflow:hidden;}
.hs-root *{box-sizing:border-box;}
.hs-root button{font-family:inherit;}
.hs-root button:focus-visible,.hs-root a:focus-visible,.hs-root [role="switch"]:focus-visible{outline:2px solid var(--hs-accent);outline-offset:2px;}
.hs-topbar{flex:0 0 auto;display:flex;align-items:center;gap:10px;padding:10px 16px;border-bottom:1px solid var(--dsw-alias-border-l1);min-height:52px;-webkit-app-region:drag;user-select:none;}
.hs-topbar button,.hs-topbar a,.hs-topbar input,.hs-topbar select,.hs-topbar [role="button"]{-webkit-app-region:no-drag;}
.hs-topbar.is-inset{padding-left:94px;}
.hs-topbar-gutter{flex:0 0 150px;height:1px;-webkit-app-region:no-drag;}
.hs-gen-indicator{display:flex;align-items:center;gap:5px;height:26px;padding:0 3px 0 8px;border-radius:999px;background:color-mix(in srgb,var(--hs-accent) 10%,transparent);color:var(--hs-accent);font-size:12px;font-weight:600;white-space:nowrap;max-width:260px;}
.hs-gen-indicator .hs-gen-label{overflow:hidden;text-overflow:ellipsis;min-width:0;}
.hs-gen-indicator .hs-iconbtn{width:23px;height:23px;color:inherit;}
.hs-topbar .hs-brand{display:flex;align-items:center;gap:8px;font-weight:700;font-size:16px;letter-spacing:-.01em;min-width:0;}
.hs-topbar .hs-brand span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.hs-body{flex:1;min-height:0;display:flex;}
.hs-nav{flex:0 0 188px;border-right:1px solid var(--dsw-alias-border-l1);padding:8px 8px 10px;display:flex;flex-direction:column;gap:2px;overflow:auto;}
.hs-nav-head{display:flex;align-items:center;gap:8px;padding:4px 4px 10px;-webkit-app-region:drag;}
.hs-nav-head button{-webkit-app-region:no-drag;}
.hs-nav-brand{font-weight:700;font-size:15px;letter-spacing:-.01em;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.hs-nav-toggle{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;padding:0;border-radius:8px;border:0;background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer;flex:0 0 auto;}
.hs-nav-toggle:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-hover);}
.hs-nav-item{display:flex;align-items:center;gap:10px;border:0;background:transparent;color:var(--dsw-alias-label-primary);border-radius:10px;padding:9px 12px;font-size:14px;font-weight:500;cursor:pointer;text-align:left;width:100%;}
.hs-nav-item:hover{background:color-mix(in srgb, var(--dsw-alias-label-primary) 5%, transparent);}
.hs-nav-item.is-active{background:color-mix(in srgb, var(--hs-accent) 12%, transparent);color:var(--hs-accent);font-weight:600;}
.hs-nav-item .hs-count{margin-left:auto;font-size:12px;color:var(--dsw-alias-label-secondary);font-weight:500;}
.hs-nav-sep{height:1px;background:var(--dsw-alias-border-l1);margin:8px 6px;}
.hs-nav.is-collapsed{flex-basis:60px;padding:8px 6px;}
.hs-nav.is-collapsed .hs-nav-head{flex-direction:column;gap:8px;padding:6px 0 10px;}
.hs-nav.is-collapsed .hs-nav-brand{display:none;}
.hs-nav.is-collapsed .hs-nav-toggle{width:32px;height:32px;padding:0;justify-content:center;}
.hs-nav.is-collapsed .hs-nav-toggle span{display:none;}
.hs-nav.is-collapsed .hs-nav-item{justify-content:center;padding:9px 0;}
.hs-nav.is-collapsed .hs-nav-item span.label,.hs-nav.is-collapsed .hs-nav-item .hs-count,.hs-nav.is-collapsed .hs-nav-footer{display:none;}
.hs-nav-footer{margin-top:auto;padding:8px 6px;font-size:12px;line-height:1.5;color:var(--dsw-alias-label-secondary);}
.hs-main{flex:1;min-width:0;min-height:0;display:flex;flex-direction:column;position:relative;}
.hs-content{flex:1;min-height:0;overflow:auto;}
.hs-aside{position:relative;flex:0 0 var(--hs-aside-width,430px);max-width:70%;min-width:300px;border-left:1px solid var(--dsw-alias-border-l1);display:flex;flex-direction:column;min-height:0;background:var(--dsw-alias-bg-base);}
.hs-aside-head{display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid var(--dsw-alias-border-l1);font-size:13px;font-weight:600;}
.hs-aside-head .hs-spacer{flex:1;}
.hs-aside-context{padding:8px 12px;font-size:12px;color:var(--dsw-alias-label-secondary);border-bottom:1px solid var(--dsw-alias-border-l1);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.hs-aside-body{flex:1;min-height:0;display:flex;flex-direction:column;}
.hs-aside-slot{flex:1;min-height:0;display:flex;flex-direction:column;}
.hs-resize{position:absolute;left:-3px;top:0;bottom:0;width:6px;cursor:col-resize;z-index:5;}
.hs-page{padding:20px 24px 48px;width:100%;max-width:min(100%,1720px);margin:0 auto;}
.hs-page.narrow{padding:20px 16px 40px;}
.hs-page-head{display:flex;align-items:flex-start;gap:12px;margin-bottom:16px;}
.hs-page-head h2{margin:0;font-size:20px;font-weight:700;letter-spacing:-.01em;}
.hs-page-head .hs-sub{color:var(--dsw-alias-label-secondary);font-size:13px;margin-top:2px;}
.hs-page-head .hs-spacer{flex:1;}
.hs-card{background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);border-radius:16px;padding:16px;}
.hs-card + .hs-card{margin-top:12px;}
.hs-card h3{margin:0 0 10px;font-size:15px;font-weight:700;}
.hs-muted{color:var(--dsw-alias-label-secondary);}
.hs-faint{color:var(--dsw-alias-label-secondary);opacity:.75;}
.hs-small{font-size:13px;}
.hs-tiny{font-size:12px;}
.hs-row{display:flex;align-items:center;gap:8px;}
.hs-col{display:flex;flex-direction:column;gap:8px;}
.hs-wrap{flex-wrap:wrap;}
.hs-spacer{flex:1;}
.hs-pill{height:32px;padding:0 14px;border-radius:999px;border:1px solid var(--dsw-alias-border-l2);background:transparent;color:var(--dsw-alias-label-primary);font-size:14px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:6px;white-space:nowrap;}
.hs-pill:hover{background:color-mix(in srgb, var(--dsw-alias-label-primary) 5%, transparent);}
.hs-pill:disabled{opacity:.5;cursor:default;}
.hs-pill.is-primary{background:var(--hs-accent);border-color:var(--hs-accent);color:#fff;}
.hs-pill.is-primary:hover{background:var(--hs-accent-hover);border-color:var(--hs-accent-hover);}
.hs-pill.is-danger{color:var(--dsw-alias-state-error-primary);border-color:color-mix(in srgb, var(--dsw-alias-state-error-primary) 40%, var(--dsw-alias-border-l2));}
.hs-pill.is-small{height:28px;padding:0 11px;font-size:13px;}
.hs-pill.is-ghost{border-color:transparent;}
.hs-iconbtn{width:30px;height:30px;border-radius:999px;border:0;background:transparent;color:var(--dsw-alias-label-secondary);display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex:0 0 auto;position:relative;}
.hs-iconbtn.hs-tip::after{content:attr(data-tip);position:absolute;top:calc(100% + 7px);right:0;z-index:80;padding:4px 8px;border-radius:8px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font-size:11px;font-weight:500;line-height:1.4;white-space:nowrap;box-shadow:0 6px 20px rgba(0,0,0,.16);opacity:0;visibility:hidden;transform:translateY(-3px);transition:opacity .12s ease,transform .12s ease,visibility .12s;pointer-events:none;}
.hs-iconbtn.hs-tip:hover::after,.hs-iconbtn.hs-tip:focus-visible::after{opacity:1;visibility:visible;transform:none;}
.hs-iconbtn:hover{background:color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent);color:var(--dsw-alias-label-primary);}
.hs-iconbtn.is-active{color:var(--hs-accent);background:color-mix(in srgb, var(--hs-accent) 12%, transparent);}
.hs-input,.hs-textarea,.hs-select{width:100%;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);border-radius:10px;padding:8px 11px;font-size:14px;font-family:inherit;outline:none;}
.hs-input:focus,.hs-textarea:focus,.hs-select:focus{border-color:var(--hs-accent);box-shadow:0 0 0 3px color-mix(in srgb, var(--hs-accent) 18%, transparent);}
.hs-textarea{resize:vertical;min-height:76px;line-height:1.5;}
.hs-input.is-small,.hs-select.is-small{padding:6px 9px;font-size:13px;border-radius:8px;}
.hs-search{position:relative;flex:0 1 260px;}
.hs-search .hs-input{padding-left:32px;height:34px;border-radius:999px;background:color-mix(in srgb, var(--dsw-alias-label-primary) 4%, transparent);border-color:transparent;}
.hs-search .hs-search-icon{position:absolute;left:10px;top:50%;transform:translateY(-50%);color:var(--dsw-alias-label-secondary);}
.hs-chip{display:inline-flex;align-items:center;gap:4px;height:24px;padding:0 10px;border-radius:999px;background:color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent);color:var(--dsw-alias-label-secondary);font-size:12px;font-weight:500;white-space:nowrap;max-width:100%;}
.hs-chip.is-accent{background:color-mix(in srgb, var(--hs-accent) 14%, transparent);color:var(--hs-accent);}
.hs-chip.is-good{background:color-mix(in srgb, var(--dsw-alias-state-success-primary) 14%, transparent);color:var(--dsw-alias-state-success-primary);}
.hs-chip.is-warn{background:color-mix(in srgb, var(--dsw-alias-state-warn-primary) 16%, transparent);color:var(--dsw-alias-state-warn-primary);}
.hs-chip.is-bad{background:color-mix(in srgb, var(--dsw-alias-state-error-primary) 14%, transparent);color:var(--dsw-alias-state-error-primary);}
.hs-chip button{border:0;background:transparent;color:inherit;cursor:pointer;padding:0;display:inline-flex;}
.hs-archive-row{display:flex;align-items:center;gap:10px;padding:9px 12px;cursor:pointer;}
.hs-archive-row:hover{border-color:color-mix(in srgb,var(--hs-accent) 45%,var(--dsw-alias-border-l1));}
.hs-archive-main{min-width:0;flex:1;}
.hs-archive-title{font-size:13.5px;font-weight:650;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.hs-archive-row .hs-small{white-space:nowrap;}
.hs-table{width:100%;table-layout:fixed;border-collapse:separate;border-spacing:0;font-size:14px;}
.hs-table th{position:sticky;top:0;z-index:2;background:var(--dsw-alias-bg-base);text-align:left;font-size:12px;font-weight:600;color:var(--dsw-alias-label-secondary);height:38px;padding:0 10px;border-bottom:1px solid var(--dsw-alias-border-l1);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.hs-table td{height:44px;padding:0 10px;border-bottom:1px solid var(--dsw-alias-border-l1);vertical-align:middle;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.hs-table tbody tr{cursor:pointer;}
.hs-table tbody tr:hover td{background:color-mix(in srgb, var(--dsw-alias-label-primary) 3%, transparent);}
.hs-table .hs-cell-title{font-weight:600;}
.hs-table .hs-cell-title .hs-ellipsis{display:block;max-width:100%;}
.hs-th-label{display:block;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding-right:8px;}
.hs-table th::after{content:'';position:absolute;right:0;top:8px;bottom:8px;width:1px;background:var(--dsw-alias-border-l1);}
.hs-table th:last-child::after{display:none;}
.hs-col-resize{position:absolute;top:0;right:0;width:7px;height:100%;cursor:col-resize;z-index:3;}
.hs-col-resize:hover{background:color-mix(in srgb,var(--hs-accent) 35%,transparent);}
.hs-table td .hs-cell-line{display:block;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.hs-table .hs-cell-empty{color:var(--dsw-alias-label-secondary);opacity:.5;}
.hs-cell-ref{display:inline-flex;align-items:center;height:22px;max-width:100%;padding:0 8px;border-radius:999px;color:var(--dsw-alias-label-primary);font-size:13px;line-height:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;vertical-align:middle;}
.hs-cell-tags{display:flex;flex-wrap:nowrap;gap:4px;align-items:center;max-width:100%;overflow:hidden;}
.hs-cell-tags .hs-cell-ref{height:20px;font-size:12px;padding:0 6px;flex:0 1 auto;}
.hs-table td .hs-cell-ref:first-child{margin-left:-8px;}
.hs-table td .hs-cell-tags .hs-cell-ref:first-child{margin-left:0;}
.hs-table td .hs-cell-ref + .hs-cell-ref{margin-left:0;}
.hs-log-status{border:1px solid var(--dsw-alias-border-l1);border-radius:14px;background:var(--dsw-alias-bg-layer-1);padding:12px 14px;margin-bottom:12px;}
.hs-log-status-head{display:flex;align-items:center;gap:8px;}
.hs-log-status-dot{width:8px;height:8px;border-radius:999px;flex:0 0 auto;background:var(--dsw-alias-label-secondary);}
.hs-log-status-dot.is-live{background:var(--hs-accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--hs-accent) 18%,transparent);}
.hs-log-status-title{font-weight:600;font-size:14px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.hs-log-status-sub{font-size:12px;color:var(--dsw-alias-label-secondary);margin-top:3px;}
.hs-log-progress{height:6px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 8%,transparent);overflow:hidden;margin-top:8px;}
.hs-log-progress-bar{height:100%;border-radius:999px;background:var(--hs-accent);transition:width .3s ease;}
.hs-log-list{border:1px solid var(--dsw-alias-border-l1);border-radius:14px;background:var(--dsw-alias-bg-layer-1);overflow:hidden;}
.hs-log-day{padding:7px 12px;font-size:11px;font-weight:600;letter-spacing:.03em;color:var(--dsw-alias-label-secondary);background:color-mix(in srgb,var(--dsw-alias-label-primary) 3%,transparent);border-top:1px solid var(--dsw-alias-border-l1);}
.hs-log-day:first-child{border-top:0;}
.hs-log-item{display:flex;align-items:flex-start;gap:9px;padding:9px 12px;border-top:1px solid var(--dsw-alias-border-l1);}
.hs-log-item:first-child{border-top:0;}
.hs-log-item.is-warn{background:color-mix(in srgb, #FF7A00 4%, transparent);}
.hs-log-item.is-error{background:color-mix(in srgb, #F91880 5%, transparent);}
.hs-log-time{font:11px/1.5 ui-monospace,Menlo,monospace;color:var(--dsw-alias-label-secondary);white-space:nowrap;flex:0 0 auto;padding-top:1px;}
.hs-log-dot{width:7px;height:7px;border-radius:999px;background:var(--hs-accent);flex:0 0 auto;margin-top:5px;}
.hs-log-dot.is-warn{background:#FF7A00;}
.hs-log-dot.is-error{background:#F91880;}
.hs-log-body{min-width:0;flex:1;}
.hs-log-line{display:flex;align-items:center;gap:6px;flex-wrap:wrap;}
.hs-log-kind{font-size:10.5px;padding:1px 6px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent);color:var(--dsw-alias-label-secondary);}
.hs-log-message{font-size:13px;line-height:1.5;min-width:0;overflow-wrap:anywhere;}
.hs-log-detail{font-size:11.5px;color:var(--dsw-alias-label-secondary);margin-top:2px;overflow-wrap:anywhere;}
.hs-log-empty{padding:18px;text-align:center;color:var(--dsw-alias-label-secondary);font-size:13px;}
.hs-log-more{display:flex;justify-content:center;padding:10px;}
.hs-tag-side-dot{width:8px;height:8px;border-radius:999px;flex:0 0 auto;}
.hs-tag-main{min-width:0;}
.hs-tag-table{border:1px solid var(--dsw-alias-border-l1);border-radius:14px;background:var(--dsw-alias-bg-layer-1);overflow:hidden;}
.hs-tag-table-head,.hs-tag-row{display:grid;grid-template-columns:minmax(140px,1.1fr) minmax(220px,2.2fr) 64px 64px 36px;gap:10px;align-items:center;padding:8px 12px;}
.hs-tag-table-head{font-size:11px;font-weight:600;letter-spacing:.03em;color:var(--dsw-alias-label-secondary);border-bottom:1px solid var(--dsw-alias-border-l1);background:color-mix(in srgb,var(--dsw-alias-label-primary) 2%,transparent);}
.hs-tag-row{border-top:1px solid var(--dsw-alias-border-l1);cursor:pointer;}
.hs-tag-row:first-of-type{border-top:0;}
.hs-tag-row:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 3%,transparent);}
.hs-tag-row-name{font-weight:600;font-size:13.5px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.hs-tag-row-summary{font-size:12.5px;color:var(--dsw-alias-label-secondary);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.hs-tag-row-num{font-size:12px;color:var(--dsw-alias-label-secondary);text-align:right;}
.hs-tag-row-op{display:flex;justify-content:flex-end;color:var(--dsw-alias-label-secondary);}
.hs-tag-group-head{display:flex;align-items:center;gap:7px;padding:9px 12px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 3%,transparent);border-top:1px solid var(--dsw-alias-border-l1);}
.hs-tag-group-head:first-child{border-top:0;}
.hs-tag-group-title{font-weight:700;font-size:13.5px;}
.hs-tag-group-meta{font-size:11px;color:var(--dsw-alias-label-secondary);}
.hs-tag-empty{padding:16px;text-align:center;color:var(--dsw-alias-label-secondary);font-size:13px;}
@media (max-width: 980px){.hs-tag-table-head,.hs-tag-row{grid-template-columns:minmax(110px,1fr) 56px 56px 32px;}.hs-tag-table-head span:nth-child(2),.hs-tag-table-head span:last-child,.hs-tag-row-summary{display:none;}}
.hs-tag-board{display:flex;gap:12px;align-items:flex-start;overflow-x:auto;padding:2px 2px 12px;}
.hs-tag-domain{flex:0 0 260px;border:1px solid var(--dsw-alias-border-l1);border-radius:14px;background:var(--dsw-alias-bg-layer-1);padding:10px;}
.hs-tag-domain-head{display:flex;align-items:center;gap:7px;margin-bottom:8px;}
.hs-tag-domain-dot{width:8px;height:8px;border-radius:999px;flex:0 0 auto;}
.hs-tag-domain-title{font-weight:700;font-size:14px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.hs-tag-domain-count{font-size:11px;color:var(--dsw-alias-label-secondary);background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent);border-radius:999px;padding:1px 7px;}
.hs-tag-node{display:block;width:100%;text-align:left;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-base);padding:8px 10px;margin-bottom:8px;cursor:pointer;}
.hs-tag-node:hover{border-color:var(--dsw-alias-border-l2);background:color-mix(in srgb,var(--dsw-alias-label-primary) 3%,transparent);}
.hs-tag-node-name{font-size:13.5px;font-weight:600;}
.hs-tag-node-summary{font-size:12px;color:var(--dsw-alias-label-secondary);margin-top:2px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;}
.hs-tag-node-counts{font-size:11px;color:var(--dsw-alias-label-secondary);margin-top:6px;}
.hs-tag-view-toggle{display:flex;align-items:center;gap:4px;}
.hs-tag-detail-title{display:flex;align-items:center;gap:10px;min-width:0;margin-top:6px;}
.hs-tag-detail-title h2{font-size:24px;min-width:0;}
.hs-tag-detail-dot{width:12px;height:12px;border-radius:999px;flex:0 0 auto;}
.hs-tag-related-wrap{max-height:calc(100vh - 320px);min-height:220px;}
.hs-tag-related-empty{display:flex;flex-direction:column;align-items:center;gap:6px;padding:48px 20px;border:1px dashed var(--dsw-alias-border-l1);border-radius:14px;background:var(--dsw-alias-bg-layer-1);}
.hs-tag-about-head{display:flex;align-items:center;gap:9px;}
.hs-tag-about-summary{margin:12px 0 0;font-size:14px;line-height:1.65;color:var(--dsw-alias-label-primary);}
.hs-taxonomy{display:inline-flex;flex-wrap:wrap;gap:4px;align-items:center;}
.hs-domain-pill{display:inline-flex;align-items:center;gap:5px;max-width:100%;overflow:hidden;padding:2px 9px 2px 7px;border:1px solid color-mix(in srgb,var(--hs-domain-color) 38%,var(--dsw-alias-border-l1));border-radius:999px;background:color-mix(in srgb,var(--hs-domain-color) 12%,var(--dsw-alias-bg-base));font-size:12.5px;line-height:1.5;color:var(--dsw-alias-label-primary);white-space:nowrap;vertical-align:middle;}
.hs-domain-pill-dot{width:7px;height:7px;border-radius:50%;background:var(--hs-domain-color);flex:0 0 auto;}
.hs-domain-pill strong{font-weight:750;min-width:0;overflow:hidden;text-overflow:ellipsis;}
.hs-taxonomy-pill{display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:999px;font-size:12px;line-height:1.5;color:var(--dsw-alias-label-primary);background:color-mix(in srgb,var(--dsw-alias-label-primary) 5%,transparent);white-space:nowrap;}
.hs-taxonomy-pill.is-other-domain{background:color-mix(in srgb,var(--dsw-alias-label-primary) 2%,transparent);}
.hs-taxonomy-dot{display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--dsw-alias-label-secondary);flex:0 0 auto;}
.hs-taxonomy-pill .domain{color:var(--dsw-alias-label-secondary);font-size:11px;}
.hs-taxonomy-picker{display:flex;flex-direction:column;gap:8px;max-height:320px;overflow:auto;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;padding:8px;}
.hs-taxonomy-picker .domain-title{font-size:11px;font-weight:700;letter-spacing:.03em;color:var(--dsw-alias-label-secondary);padding:4px 2px;display:flex;align-items:center;gap:6px;}
.hs-taxonomy-picker .dot{width:7px;height:7px;border-radius:999px;background:currentColor;}
.hs-taxonomy-option{display:flex;align-items:center;gap:6px;font-size:13px;padding:3px 4px;border-radius:6px;cursor:pointer;}
.hs-taxonomy-option:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 5%,transparent);}
.hs-cell-status{display:inline-flex;align-items:center;gap:6px;font-size:14px;line-height:1.4;white-space:nowrap;}
.hs-cell-status .dot{width:6px;height:6px;border-radius:999px;background:currentColor;flex:0 0 auto;opacity:.85;}
.hs-cell-status.is-good{color:var(--dsw-alias-state-success-primary);}
.hs-cell-status.is-warn{color:var(--dsw-alias-state-warn-primary);}
.hs-cell-status.is-bad{color:var(--dsw-alias-state-error-primary);}
.hs-table-wrap{border:1px solid var(--dsw-alias-border-l1);border-radius:14px;overflow:auto;max-height:calc(100vh - 230px);}
.hs-avatar{width:36px;height:36px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;font-weight:700;font-size:14px;color:#fff;flex:0 0 auto;letter-spacing:.02em;}
.hs-avatar.is-small{width:26px;height:26px;font-size:11px;}
.hs-avatar.is-large{width:64px;height:64px;font-size:24px;}
.hs-toolbar{display:flex;align-items:center;gap:8px;margin-bottom:12px;flex-wrap:wrap;}
.hs-popover{position:fixed;z-index:60;background:var(--dsw-alias-bg-base);border:1px solid var(--dsw-alias-border-l2);border-radius:14px;box-shadow:0 12px 40px rgba(0,0,0,.18);padding:10px;max-height:min(70vh,560px);overflow:auto;min-width:200px;}
.hs-popover h4{margin:0 0 8px;font-size:13px;font-weight:600;color:var(--dsw-alias-label-secondary);}
.hs-menu-item{display:flex;align-items:center;gap:8px;width:100%;border:0;background:transparent;color:var(--dsw-alias-label-primary);border-radius:8px;padding:8px 10px;font-size:14px;cursor:pointer;text-align:left;}
.hs-menu-item:hover{background:color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent);}
.hs-menu-item.is-danger{color:var(--dsw-alias-state-error-primary);}
.hs-modal-backdrop{position:fixed;inset:0;background:rgba(0,0,0,.35);z-index:70;display:flex;align-items:flex-start;justify-content:center;padding:8vh 16px 16px;overflow:auto;}
.hs-modal{width:min(560px,100%);background:var(--dsw-alias-bg-base);border:1px solid var(--dsw-alias-border-l2);border-radius:18px;box-shadow:0 24px 70px rgba(0,0,0,.3);overflow:hidden;}
.hs-settings-modal{width:min(1060px,94vw);max-width:1060px;height:min(780px,86vh);display:flex;flex-direction:column;}
.hs-settings-modal .hs-settings-body{display:flex;flex:1;min-height:0;padding:0;max-height:none;overflow:hidden;}
.hs-settings-side{flex:0 0 210px;min-width:0;border-right:1px solid var(--dsw-alias-border-l1);padding:10px 8px;overflow:auto;background:color-mix(in srgb,var(--dsw-alias-label-primary) 2%,transparent);}
.hs-settings-group{margin-bottom:12px;}
.hs-settings-group-title{font-size:11px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:var(--dsw-alias-label-secondary);padding:6px 10px;}
.hs-settings-item{display:block;width:100%;text-align:left;border:0;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:13.5px;padding:7px 10px;border-radius:8px;cursor:pointer;}
.hs-settings-item:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 5%,transparent);}
.hs-settings-item.is-active{background:color-mix(in srgb,var(--hs-accent) 12%,transparent);color:var(--hs-accent);font-weight:600;}
.hs-settings-content{flex:1;min-width:0;overflow:auto;padding:16px 20px 24px;}
.hs-modal-head{display:flex;align-items:center;gap:8px;padding:14px 16px;border-bottom:1px solid var(--dsw-alias-border-l1);font-weight:700;font-size:15px;}
.hs-modal-body{padding:16px;max-height:64vh;overflow:auto;}
.hs-modal-foot{display:flex;justify-content:flex-end;gap:8px;padding:12px 16px;border-top:1px solid var(--dsw-alias-border-l1);}
.hs-switch{position:relative;width:40px;height:23px;border-radius:999px;border:0;background:color-mix(in srgb, var(--dsw-alias-label-primary) 18%, transparent);cursor:pointer;flex:0 0 auto;transition:background .15s;}
.hs-switch::after{content:'';position:absolute;left:2px;top:2px;width:19px;height:19px;border-radius:999px;background:#fff;transition:transform .15s;}
.hs-switch[aria-checked="true"]{background:var(--hs-accent);}
.hs-switch[aria-checked="true"]::after{transform:translateX(17px);}
.hs-field{display:flex;flex-direction:column;gap:5px;margin-bottom:12px;}
.hs-field > label{font-size:12px;font-weight:600;color:var(--dsw-alias-label-secondary);}
.hs-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:10px 14px;}
.hs-kv{display:flex;flex-direction:column;gap:2px;min-width:0;}
.hs-kv .k{font-size:12px;color:var(--dsw-alias-label-secondary);}
.hs-kv .v{font-size:14px;word-break:break-word;}
.hs-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center;padding:44px 20px;color:var(--dsw-alias-label-secondary);}
.hs-empty h3{margin:0;font-size:15px;color:var(--dsw-alias-label-primary);}
.hs-spin{animation:hs-spin 1s linear infinite;}
@keyframes hs-spin{to{transform:rotate(360deg)}}
.hs-toasts{position:fixed;bottom:20px;left:50%;transform:translateX(-50%);z-index:90;display:flex;flex-direction:column;gap:8px;align-items:center;pointer-events:none;}
.hs-toast{background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);border:1px solid var(--dsw-alias-border-l2);border-radius:12px;padding:10px 16px;font-size:13px;box-shadow:0 8px 30px rgba(0,0,0,.18);max-width:min(560px,90vw);}
.hs-toast.is-error{border-color:color-mix(in srgb, var(--dsw-alias-state-error-primary) 50%, var(--dsw-alias-border-l2));color:var(--dsw-alias-state-error-primary);}
.hs-tabs{display:flex;gap:2px;border-bottom:1px solid var(--dsw-alias-border-l1);margin-bottom:14px;}
.hs-tab{border:0;background:transparent;color:var(--dsw-alias-label-secondary);font-size:14px;font-weight:600;padding:9px 12px;border-bottom:2px solid transparent;cursor:pointer;}
.hs-tab:hover{color:var(--dsw-alias-label-primary);}
.hs-tab.is-active{color:var(--dsw-alias-label-primary);border-bottom-color:var(--hs-accent);}
.hs-crumb{display:flex;align-items:center;gap:7px;min-width:0;font-size:12.5px;color:var(--dsw-alias-label-secondary);}
.hs-crumb-back{border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);font:inherit;font-weight:600;display:inline-flex;align-items:center;gap:5px;padding:3px 9px 3px 7px;cursor:pointer;border-radius:999px;transition:background .15s ease,border-color .15s ease,color .15s ease;}
.hs-crumb-back:hover{background:color-mix(in srgb,var(--hs-accent) 9%,transparent);border-color:var(--hs-accent);color:var(--hs-accent);}
.hs-crumb-sep{color:var(--dsw-alias-label-secondary);opacity:.55;}
.hs-crumb-current{margin:0;font-size:20px;line-height:1.25;font-weight:700;color:var(--dsw-alias-label-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.hs-pipe-kpi-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;}
.hs-pipe-kpi{border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);border-radius:10px;padding:9px 11px;}
.hs-pipe-kpi-k{font-size:11px;color:var(--dsw-alias-label-secondary);}
.hs-pipe-kpi-v{font-size:14px;font-weight:650;margin-top:3px;line-height:1.35;}
.hs-pipe-kpi-v.is-danger{color:#dc2626;}
.hs-pipe-kpi-v.is-accent{color:var(--hs-accent);}
.hs-pipe-kpi-s{font-size:11px;color:var(--dsw-alias-label-secondary);margin-top:2px;}
.hs-pipe-alert{display:flex;align-items:center;justify-content:space-between;gap:10px;border:1px solid var(--dsw-alias-border-l1);border-left:3px solid var(--hs-accent);border-radius:9px;padding:8px 11px;font-size:12px;background:var(--dsw-alias-bg-layer-1);}
.hs-pipe-alert.is-warn{border-left-color:#d97706;background:color-mix(in srgb,#d97706 5%,var(--dsw-alias-bg-layer-1));}
.hs-pipe-alert.is-danger{border-left-color:#dc2626;background:color-mix(in srgb,#dc2626 4%,var(--dsw-alias-bg-layer-1));}
.hs-pipe-alert-meta{font-size:11px;color:var(--dsw-alias-label-secondary);white-space:nowrap;}
.hs-pipe-two{display:grid;grid-template-columns:1fr 1fr;gap:10px;}
.hs-pipe-sec-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:7px;}
.hs-pipe-sec-head h3{margin:0;font-size:13px;font-weight:700;}
.hs-pipe-conclusion{border-left:2px solid var(--dsw-alias-border-l2);padding-left:8px;margin-top:7px;}
@media(max-width:900px){.hs-pipe-kpi-grid{grid-template-columns:1fr 1fr;}.hs-pipe-two{grid-template-columns:1fr;}}
.hs-pipe-top{background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);border-radius:14px;padding:12px 16px;margin-top:2px;box-shadow:0 1px 2px rgba(15,23,42,.03);}
.hs-pipe-topbar{display:flex;align-items:center;justify-content:space-between;gap:10px;padding-bottom:8px;border-bottom:1px solid var(--dsw-alias-border-l1);}
.hs-pipe-crumb{display:flex;align-items:center;gap:7px;min-width:0;}
.hs-pipe-crumb-sep{color:var(--dsw-alias-label-secondary);font-size:12px;}
.hs-pipe-person-row{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;padding-top:10px;}
.hs-pipe-divider{height:1px;background:var(--dsw-alias-border-l1);margin:12px 0;}
.hs-pipe-flow-row{display:flex;align-items:flex-start;gap:20px;}
.hs-pipe-flow-row .hs-pipe-stagebox{flex:1;min-width:0;}
.hs-pipe-flow-row .hs-pipe-controls{flex:0 0 auto;}
.hs-substage-pill{appearance:none;border:1px solid var(--dsw-alias-border-l1);background:transparent;border-radius:999px;height:23px;padding:0 9px;font-size:11px;color:var(--dsw-alias-label-secondary);cursor:pointer;}
.hs-substage-pill.is-active{border-color:var(--hs-accent);color:var(--hs-accent);background:color-mix(in srgb,var(--hs-accent) 8%,transparent);font-weight:600;}
.hs-pipe-hero{display:grid;grid-template-columns:minmax(220px,1.1fr) minmax(280px,1.35fr) minmax(240px,1fr);gap:18px;align-items:center;padding-top:12px;}
.hs-pipe-name-row{display:flex;align-items:center;gap:5px;flex-wrap:wrap;}
.hs-pipe-name{font-size:22px;font-weight:750;letter-spacing:-.02em;margin:0;}
.hs-pipe-sub{font-size:12.5px;color:var(--dsw-alias-label-secondary);margin-top:3px;}
.hs-pipe-stagebox{min-width:0;}
.hs-pipe-stage-track{display:flex;gap:4px;align-items:center;}
.hs-pipe-stage-pill{flex:1;min-width:0;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);border-radius:999px;height:24px;padding:0 7px;font-size:11px;color:var(--dsw-alias-label-secondary);cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.hs-pipe-stage-pill.is-done{border-color:color-mix(in srgb,var(--hs-accent) 35%,var(--dsw-alias-border-l1));color:var(--hs-accent);background:color-mix(in srgb,var(--hs-accent) 7%,transparent);}
.hs-pipe-stage-pill.is-current{border-color:var(--hs-accent);color:#fff;background:var(--hs-accent);font-weight:600;}
.hs-pipe-controls{display:flex;flex-direction:column;align-items:flex-end;}
.hs-ball-seg{display:inline-flex;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;padding:2px;gap:2px;background:var(--dsw-alias-bg-layer-1);}
.hs-ball-btn{appearance:none;border:0;background:transparent;border-radius:6px;height:24px;padding:0 8px;font-size:11px;font-weight:600;color:var(--dsw-alias-label-secondary);cursor:pointer;white-space:nowrap;}
.hs-ball-btn.is-me{color:#dc2626;background:#fef2f2;}
.hs-ball-btn.is-client{color:#d97706;background:#fffbeb;}
.hs-ball-btn.is-candidate{color:#2563eb;background:#eff6ff;}
.hs-ball-btn.is-me.is-active{color:#fff;background:#dc2626;}
.hs-ball-btn.is-client.is-active{color:#fff;background:#d97706;}
.hs-ball-btn.is-candidate.is-active{color:#fff;background:#2563eb;}
@media (max-width: 980px){.hs-pipe-hero{grid-template-columns:1fr;gap:10px;}.hs-pipe-controls{align-items:flex-start;}}
.hs-pipeline-topbar{display:flex;align-items:flex-start;gap:8px;flex-wrap:nowrap;}
.hs-pipeline-topbar-main{display:flex;align-items:center;gap:8px;flex:1;min-width:0;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;}
.hs-pipeline-topbar-main::-webkit-scrollbar{display:none;}
.hs-pipeline-topbar-main>*{flex-shrink:0;}
.hs-pipeline-topbar-main .hs-search{flex:1 1 180px;min-width:120px;}
.hs-pipeline-topbar-action{flex:0 0 auto;}
.hs-pipeline-list-group{padding:0;overflow:hidden;}
.hs-pipeline-list-head{display:flex;align-items:center;gap:7px;width:100%;border:0;background:color-mix(in srgb,var(--dsw-alias-label-primary) 3%,transparent);padding:9px 12px;cursor:pointer;color:var(--dsw-alias-label-primary);font:inherit;text-align:left;}
.hs-pipeline-list-row{display:grid;grid-template-columns:minmax(150px,.8fr) minmax(260px,1.6fr) minmax(130px,.7fr);gap:14px;align-items:center;padding:10px 14px;border-top:1px solid var(--dsw-alias-border-l1);cursor:pointer;}
.hs-pipeline-list-row:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 3%,transparent);}
.hs-pipeline-list-name{font-size:13.5px;font-weight:650;}
.hs-pipeline-list-target{font-size:12px;color:var(--dsw-alias-label-secondary);margin-bottom:6px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.hs-pipeline-progress{display:flex;gap:3px;height:5px;}
.hs-pipeline-progress-seg{flex:1;border-radius:99px;background:var(--dsw-alias-border-l1);}
.hs-pipeline-progress-seg.is-filled{background:var(--seg-color);}
.hs-pipeline-substeps{display:flex;flex-direction:column;gap:2px;margin-top:4px;}
.hs-substep-bars{display:flex;gap:3px;}
.hs-substep-labels{display:flex;gap:3px;font-size:10px;color:var(--dsw-alias-label-secondary);}
.hs-substep-label{flex:1;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.hs-substep-label.is-current{color:var(--hs-accent);font-weight:600;}
.hs-substep-label.is-done{color:color-mix(in srgb,var(--hs-accent) 60%,var(--dsw-alias-label-secondary));}
.hs-pipeline-substep{flex:1;height:3px;border-radius:99px;background:var(--dsw-alias-border-l1);overflow:hidden;font-size:0;}
.hs-pipeline-substep.is-done{background:var(--sub-gradient);opacity:.45;}
.hs-pipeline-substep.is-current{background:var(--sub-gradient);}

.hs-pipeline-list-right{display:flex;flex-direction:column;align-items:flex-end;gap:3px;}
@media(max-width:900px){.hs-pipeline-list-row{grid-template-columns:1fr;gap:6px;}.hs-pipeline-list-right{align-items:flex-start;}}
.hs-stage-stepper{display:flex;gap:3px;margin-top:6px;max-width:360px;}
.hs-stage-step{height:4px;flex:1;border-radius:99px;background:var(--dsw-alias-border-l1);}
.hs-stage-step.is-done{background:color-mix(in srgb,var(--hs-accent) 45%,transparent);}
.hs-stage-step.is-current{background:var(--hs-accent);}
.hs-board-col.is-drag-over{border:1px dashed var(--hs-accent);background:color-mix(in srgb,var(--hs-accent) 4%,var(--dsw-alias-bg-base));}
.hs-pipe-card{cursor:grab;}
.hs-pipe-card:active{cursor:grabbing;}
.hs-pipe-card{border-left:3px solid transparent !important;padding-left:8px !important;}
.hs-pipe-card.is-overdue{background:color-mix(in srgb,#d97706 5%,var(--dsw-alias-bg-layer-1)) !important;}
.hs-pipe-col-dot{width:7px;height:7px;border-radius:50%;flex:0 0 auto;}
.hs-header-actions{display:flex;flex-direction:column;align-items:flex-end;gap:5px;}
.hs-header-actions-row{display:flex;align-items:center;justify-content:flex-end;gap:4px;flex-wrap:wrap;}
.hs-header-import{display:flex;justify-content:flex-end;}
.hs-inline-field-wrap{display:inline-flex;min-width:0;max-width:100%;}
.hs-inline-field{appearance:none;border:0;background:transparent;color:inherit;font:inherit;padding:0;margin:0;display:inline-flex;align-items:center;min-width:0;max-width:100%;cursor:text;border-radius:999px;text-align:inherit;}
.hs-inline-field:hover{box-shadow:inset 0 0 0 1px var(--dsw-alias-border-l2);background:color-mix(in srgb,var(--dsw-alias-label-primary) 4%,transparent);}
.hs-inline-field:focus-visible{outline:2px solid var(--hs-accent);outline-offset:2px;}
.hs-header-facts{display:flex;flex-wrap:wrap;gap:6px;margin-top:7px;align-items:center;}
.hs-header-fact{display:inline-flex;align-items:center;max-width:100%;padding:2px 9px;border-radius:999px;background:color-mix(in srgb, var(--fact-color, var(--hs-accent)) 12%, transparent);color:var(--fact-color, var(--hs-accent));border:1px solid color-mix(in srgb, var(--fact-color, var(--hs-accent)) 22%, transparent);font-size:12px;font-weight:600;line-height:1.35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.hs-profile-toolbar{display:flex;align-items:center;gap:8px;margin-bottom:10px;}
.hs-profile-footer{display:flex;justify-content:center;padding:14px 0 2px;}
.hs-profile-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:start;}
.hs-profile-card{border:1px solid var(--dsw-alias-border-l1);border-radius:14px;background:var(--dsw-alias-bg-layer-1);padding:12px 14px;min-width:0;position:relative;transition:border-color .15s ease,background .15s ease;}
.hs-profile-card.is-wide{grid-column:1/-1;}
.hs-profile-card.is-dragging{opacity:.45;}
.hs-profile-card.is-drag-over{border-color:var(--hs-accent);background:color-mix(in srgb,var(--hs-accent) 5%,var(--dsw-alias-bg-layer-1));}
.hs-profile-card-head{display:flex;align-items:center;gap:6px;margin-bottom:10px;padding-bottom:8px;border-bottom:1px solid var(--dsw-alias-border-l1);min-width:0;}
.hs-profile-card-grip{color:var(--dsw-alias-label-secondary);cursor:grab;opacity:.55;display:inline-flex;flex:0 0 auto;}
.hs-profile-card-grip:hover{opacity:1;}
.hs-profile-card-title{font-size:14px;font-weight:700;letter-spacing:.01em;color:var(--dsw-alias-label-primary);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.hs-profile-card-origin{font-size:10px;color:var(--dsw-alias-label-secondary);opacity:.75;padding:1px 5px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 5%,transparent);}
.hs-profile-card-actions{display:flex;align-items:center;gap:1px;margin-left:auto;opacity:.45;transition:opacity .15s ease;}
.hs-profile-card:hover .hs-profile-card-actions{opacity:1;}
.hs-profile-card-actions .hs-iconbtn{width:25px;height:25px;}
.hs-profile-card-body{font-size:13.5px;line-height:1.6;cursor:text;padding-left:20px;}
.hs-profile-facts.is-single .hs-profile-fact{display:grid;grid-template-columns:82px minmax(0,1fr);gap:12px;align-items:baseline;padding:7px 0;border-bottom:1px solid color-mix(in srgb,var(--dsw-alias-border-l1) 65%,transparent);}
.hs-profile-facts.is-single .hs-profile-fact:last-child{border-bottom:0;}
.hs-profile-facts.is-single .hs-profile-fact .label{margin:0;font-size:12px;line-height:1.6;}
.hs-profile-facts.is-single .hs-profile-fact .value{font-size:13px;line-height:1.6;}
.hs-profile-card-body .hs-prose{font-size:13.5px;}
.hs-profile-card-body .hs-prose h1,.hs-profile-card-body .hs-prose h2,.hs-profile-card-body .hs-prose h3{font-size:14px;}
.hs-profile-card-empty{font-size:12px;color:var(--dsw-alias-label-secondary);padding:4px 0;}
.hs-profile-facts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px 18px;}
.hs-profile-facts.is-single{grid-template-columns:minmax(0,1fr);gap:8px;}
.hs-profile-fact{min-width:0;}
.hs-profile-fact .label{display:block;font-size:10.5px;color:var(--dsw-alias-label-secondary);margin-bottom:2px;}
.hs-profile-fact .value{font-size:13px;overflow-wrap:anywhere;}
.hs-profile-fact pre{margin:0;white-space:pre-wrap;font-size:11.5px;max-height:160px;overflow:auto;background:color-mix(in srgb,var(--dsw-alias-label-primary) 4%,transparent);padding:6px 8px;border-radius:8px;}
.hs-profile-inline-editor{display:flex;flex-direction:column;gap:9px;min-width:0;}
.hs-profile-inline-panes{display:grid;grid-template-columns:1fr 1fr;gap:12px;min-width:0;}
.hs-profile-inline-panes textarea{min-height:230px;font-family:var(--dsw-font-mono,ui-monospace,SFMono-Regular,Menlo,monospace);font-size:12.5px;line-height:1.6;}
.hs-profile-inline-preview{border:1px solid var(--dsw-alias-border-l1);border-radius:10px;padding:10px 12px;overflow:auto;max-height:360px;background:var(--dsw-alias-bg-base);font-size:13.5px;line-height:1.6;}
.hs-profile-inline-actions{display:flex;align-items:center;gap:6px;}
.hs-profile-inline-hint{font-size:11px;color:var(--dsw-alias-label-secondary);}
.hs-profile-editor{display:grid;grid-template-columns:1fr 1fr;gap:16px;min-height:420px;}
.hs-profile-editor .hs-col{min-width:0;}
.hs-profile-editor textarea{min-height:390px;}
.hs-profile-preview{border:1px solid var(--dsw-alias-border-l1);border-radius:10px;padding:12px 14px;overflow:auto;max-height:54vh;background:var(--dsw-alias-bg-base);}
@media (max-width: 900px){.hs-profile-grid{grid-template-columns:1fr;}.hs-profile-card.is-wide{grid-column:auto;}.hs-profile-card-body{padding-left:16px;}.hs-profile-editor{grid-template-columns:1fr;}.hs-profile-editor textarea{min-height:260px;}.hs-profile-inline-panes{grid-template-columns:1fr;}.hs-profile-inline-preview{max-height:220px;}.hs-profile-facts.is-single .hs-profile-fact{grid-template-columns:76px minmax(0,1fr);gap:8px;}}
.hs-aside-tabs{display:flex;align-items:center;gap:2px;}
.hs-aside-tab{appearance:none;border:0;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:13px;font-weight:600;padding:5px 9px;border-radius:7px;cursor:pointer;}
.hs-aside-tab:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent);color:var(--dsw-alias-label-primary);}
.hs-aside-tab.is-active{background:color-mix(in srgb,var(--hs-accent) 10%,transparent);color:var(--hs-accent);}
.hs-skill-result textarea{min-height:180px;font-size:12.5px;}
.hs-skill-actions{display:flex;align-items:center;gap:6px;flex-wrap:wrap;}
.hs-company-wiki{display:block;}
.hs-wiki-toc{position:sticky;top:46px;width:170px;flex:0 0 170px;display:flex;flex-direction:column;gap:2px;padding-top:2px;transition:width .16s ease,flex-basis .16s ease;}
.hs-wiki-toc.is-collapsed{width:36px;flex:0 0 36px;align-items:center;}
.hs-wiki-toc-head{display:flex;align-items:center;gap:2px;min-height:30px;}
.hs-wiki-toc.is-collapsed .hs-wiki-toc-head{justify-content:center;}
.hs-wiki-toc-title{font-size:12px;font-weight:700;color:var(--dsw-alias-label-secondary);padding:4px 8px 7px;flex:1;min-width:0;}
.hs-wiki-toc-item{appearance:none;border:0;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:12.5px;text-align:left;padding:6px 8px;border-radius:7px;cursor:pointer;}
.hs-wiki-toc-item:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent);color:var(--dsw-alias-label-primary);}
.hs-wiki-add{display:flex;align-items:center;gap:5px;appearance:none;border:0;background:transparent;color:var(--hs-accent);font:inherit;font-size:12px;padding:8px;cursor:pointer;text-align:left;}
.hs-wiki-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:10px;}
.hs-wiki-section{scroll-margin-top:60px;}
.hs-wiki-section-head{display:flex;align-items:center;gap:7px;margin-bottom:8px;}
.hs-wiki-section-head h3{margin:0;font-size:14px;font-weight:700;}
.hs-wiki-content{font-size:13.5px;}
.hs-wiki-meta{margin-top:9px;font-size:11px;color:var(--dsw-alias-label-secondary);}
@media (max-width: 760px){.hs-company-wiki{flex-direction:column;}.hs-wiki-toc{position:static;width:auto;flex:auto;flex-direction:row;flex-wrap:wrap;}.hs-wiki-toc-title{display:none;}.hs-wiki-toc.is-collapsed{width:auto;flex:auto;}.hs-wiki-toc.is-collapsed .hs-wiki-toc-head{justify-content:flex-start;}}
.hs-job-archive{display:flex;flex-direction:column;gap:10px;}
.hs-job-archive-card{padding:14px 18px;}
.hs-job-archive-card h3{margin:0 0 10px;font-size:14px;font-weight:700;}
.hs-job-archive-text{max-width:920px;}
.hs-job-jd{white-space:pre-wrap;word-break:break-word;font-size:13.5px;line-height:1.75;color:var(--dsw-alias-label-primary);max-width:920px;}
.hs-job-client-link{margin-top:10px;}
.hs-linkbtn{appearance:none;border:0;background:transparent;color:var(--hs-accent);font:inherit;font-size:12.5px;padding:0;cursor:pointer;}
.hs-linkbtn:hover{text-decoration:underline;}
.hs-skill-records{display:flex;flex-direction:column;gap:10px;}
.hs-skill-record{border:1px solid var(--dsw-alias-border-l1);border-radius:12px;padding:12px 14px;background:var(--dsw-alias-bg-layer-1);}
.hs-skill-record-head{display:flex;align-items:center;gap:8px;margin-bottom:8px;}
.hs-skill-record-title{font-size:14px;font-weight:700;}
.hs-skill-record textarea{min-height:180px;}
.hs-change-log{display:flex;flex-direction:column;gap:8px;}
.hs-change-item{border:1px solid var(--dsw-alias-border-l1);border-radius:10px;padding:10px 12px;background:var(--dsw-alias-bg-layer-1);}
.hs-change-head{display:flex;align-items:center;gap:8px;min-width:0;}
.hs-change-title{font-size:13px;font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.hs-change-meta{font-size:11px;color:var(--dsw-alias-label-secondary);}
.hs-change-body{font-size:12px;color:var(--dsw-alias-label-secondary);margin-top:5px;display:flex;flex-direction:column;gap:3px;}
.hs-change-field{display:flex;gap:6px;min-width:0;overflow-wrap:anywhere;}
.hs-change-field .k{color:var(--dsw-alias-label-secondary);flex:0 0 auto;}
.hs-change-field .v{color:var(--dsw-alias-label-primary);min-width:0;}
.hs-record-times{display:flex;align-items:center;flex-wrap:wrap;gap:6px;margin-top:8px;font-size:11.5px;color:var(--dsw-alias-label-secondary);}
.hs-record-times span{display:inline-flex;align-items:center;gap:3px;white-space:nowrap;}
.hs-record-times .hs-record-times-sep{opacity:.45;}
.hs-detail.hs-talent-detail{gap:0;}
.hs-talent-page{height:100%;min-height:0;display:flex;flex-direction:column;overflow:hidden;padding-bottom:16px;}
.hs-talent-page .hs-page-head{flex:0 0 auto;}
.hs-talent-page .hs-detail{flex:1;min-height:0;overflow:hidden;align-items:stretch;}
.hs-talent-page .hs-detail-main{height:100%;min-height:0;overflow-y:auto;overscroll-behavior:contain;}
.hs-talent-page .hs-detail-aside{height:100%;min-height:0;overflow-y:auto;overscroll-behavior:contain;}
.hs-talent-page .hs-detail-main .hs-tabs{position:sticky;top:0;z-index:3;background:var(--dsw-alias-bg-base);padding-top:2px;}
.hs-talent-page .hs-detail-aside .hs-detail-aside-head{position:sticky;top:0;z-index:3;background:var(--dsw-alias-bg-base);padding-top:4px;padding-bottom:6px;}
.hs-detail-resizer{flex:0 0 18px;align-self:stretch;cursor:col-resize;position:relative;touch-action:none;z-index:2;}
.hs-detail-resizer::before{content:'';position:absolute;left:8px;top:0;bottom:0;width:1px;background:var(--dsw-alias-border-l1);}
.hs-detail-resizer::after{content:'';position:absolute;left:5px;top:28px;width:8px;height:34px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-label-secondary) 26%,transparent);border:1px solid var(--dsw-alias-border-l1);transition:background .15s ease;}
.hs-detail-resizer:hover::before{background:var(--hs-accent);width:2px;}
.hs-detail-resizer:hover::after{background:var(--hs-accent);border-color:var(--hs-accent);}
.hs-title-field-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 14px;max-height:52vh;overflow:auto;padding:2px;}
.hs-title-field-item{display:flex;align-items:center;gap:8px;font-size:13px;padding:6px 2px;cursor:pointer;}
.hs-title-field-item input{accent-color:var(--hs-accent);}
.hs-detail{display:flex;gap:18px;align-items:flex-start;}
.hs-detail-toc{position:sticky;top:16px;flex:0 0 150px;display:flex;flex-direction:column;gap:1px;}
.hs-detail-toc a{color:var(--dsw-alias-label-secondary);text-decoration:none;font-size:13px;padding:6px 10px;border-radius:8px;cursor:pointer;}
.hs-detail-toc a:hover{background:color-mix(in srgb, var(--dsw-alias-label-primary) 5%, transparent);color:var(--dsw-alias-label-primary);}
.hs-detail-main{flex:1;min-width:0;}
.hs-tabs{display:flex;align-items:flex-end;gap:2px;flex-wrap:wrap;border-bottom:1px solid var(--dsw-alias-border-l1);margin-bottom:16px;}
.hs-tab{appearance:none;border:0;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:14px;padding:8px 12px;margin-bottom:-1px;border-bottom:2px solid transparent;cursor:pointer;border-radius:6px 6px 0 0;}
.hs-tab:hover{color:var(--dsw-alias-label-primary);background:color-mix(in srgb,var(--dsw-alias-label-primary) 5%,transparent);}
.hs-tab.is-active{color:var(--dsw-alias-label-primary);border-bottom-color:var(--hs-accent);font-weight:600;}
.hs-tab[draggable="true"]{cursor:grab;}
.hs-tab.is-dragging{opacity:.45;cursor:grabbing;}
.hs-tab.is-drag-over{background:color-mix(in srgb,var(--hs-accent) 10%,transparent);box-shadow:inset 2px 0 0 var(--hs-accent);}
.hs-detail-aside{flex:0 0 var(--hs-aside-width,320px);min-width:260px;max-width:640px;display:flex;flex-direction:column;gap:10px;}
.hs-detail-aside-head{display:flex;align-items:center;gap:8px;padding:0 2px;}
.hs-detail-aside-title{font-size:14px;font-weight:700;}
.hs-detail-rail{flex:0 0 42px;border-left:1px solid var(--dsw-alias-border-l1);display:flex;justify-content:center;padding-top:6px;background:var(--dsw-alias-bg-base);}
.hs-detail-rail .hs-iconbtn{margin:0 auto;}
.hs-detail-aside.is-collapsed{display:none;}
.hs-hero{display:flex;gap:14px;align-items:flex-start;flex-wrap:wrap;}
.hs-hero .hs-hero-main{flex:1;min-width:0;}
.hs-hero h2{margin:0;font-size:22px;font-weight:800;letter-spacing:-.02em;display:flex;align-items:center;gap:8px;flex-wrap:wrap;}
.hs-hero .hs-hero-sub{color:var(--dsw-alias-label-secondary);font-size:14px;margin-top:2px;}
.hs-hero .hs-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;}
.hs-section{scroll-margin-top:16px;}
.hs-section > h3{font-size:14px;font-weight:700;margin:0 0 10px;display:flex;align-items:center;gap:8px;}
.hs-timeline{display:flex;flex-direction:column;gap:10px;}
.hs-timeline-item{display:flex;gap:10px;align-items:flex-start;}
.hs-timeline-item .dot{width:8px;height:8px;border-radius:999px;background:var(--hs-accent);margin-top:6px;flex:0 0 auto;}
.hs-note{border:1px solid var(--dsw-alias-border-l1);border-radius:12px;padding:10px 12px;background:var(--dsw-alias-bg-layer-1);}
.hs-note + .hs-note{margin-top:8px;}
.hs-note .hs-note-head{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--dsw-alias-label-secondary);margin-bottom:4px;}
.hs-note .hs-note-body{font-size:14px;white-space:pre-wrap;word-break:break-word;}
.hs-ai-output{border:1px solid var(--dsw-alias-border-l1);border-radius:12px;padding:12px;background:var(--dsw-alias-bg-layer-1);}
.hs-ai-output + .hs-ai-output{margin-top:10px;}
.hs-ai-output .hs-ai-meta{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--dsw-alias-label-secondary);margin-bottom:6px;}
.hs-prose{font-size:14px;line-height:1.62;word-break:break-word;}
.hs-profile-doc{max-width:920px;padding:2px 2px 8px;}
.hs-summary-doc{max-width:920px;padding:2px 2px 8px;}
.hs-prose h1,.hs-prose h2,.hs-prose h3,.hs-prose h4{margin:12px 0 6px;font-size:15px;font-weight:700;}
.hs-prose h1:first-child,.hs-prose h2:first-child,.hs-prose h3:first-child{margin-top:0;}
.hs-prose p{margin:0 0 8px;}
.hs-prose ul{margin:0 0 8px;padding-left:20px;}
.hs-prose li{margin:2px 0;}
.hs-prose code{font-family:ui-monospace,Menlo,monospace;font-size:12.5px;background:color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);padding:1px 5px;border-radius:5px;}
.hs-prose pre{background:color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent);padding:10px;border-radius:10px;overflow:auto;}
.hs-file-card{border:1px solid var(--dsw-alias-border-l1);border-radius:12px;padding:10px 12px;display:flex;align-items:center;gap:10px;background:var(--dsw-alias-bg-layer-1);}
.hs-file-card + .hs-file-card{margin-top:8px;}
.hs-file-card .hs-file-main{flex:1;min-width:0;}
.hs-file-card .hs-file-name{font-size:14px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.hs-file-card .hs-file-sub{font-size:12px;color:var(--dsw-alias-label-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.hs-preview{border:1px solid var(--dsw-alias-border-l1);border-radius:14px;overflow:hidden;background:var(--dsw-alias-bg-layer-1);margin-top:10px;}
.hs-doc-preview{border:1px solid var(--dsw-alias-border-l1);border-radius:14px;overflow:hidden;background:var(--dsw-alias-bg-layer-1);margin-top:10px;display:flex;flex-direction:column;min-height:0;}
.hs-doc-toolbar{display:flex;align-items:center;gap:5px;padding:5px 7px 5px 11px;border-bottom:1px solid var(--dsw-alias-border-l1);min-height:36px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 2%,transparent);}
.hs-doc-name{display:flex;align-items:center;gap:6px;min-width:0;flex:1;font-size:12.5px;font-weight:600;color:var(--dsw-alias-label-primary);}
.hs-doc-name span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.hs-doc-toolbar .hs-iconbtn{width:27px;height:27px;}
.hs-doc-toolbar select{max-width:190px;}
.hs-import-paste{border:1px dashed var(--dsw-alias-border-l2);border-radius:10px;padding:16px;text-align:center;font-size:12.5px;color:var(--dsw-alias-label-secondary);outline:none;}
.hs-import-paste:focus{border-color:var(--hs-accent);color:var(--hs-accent);}
.hs-ref-picker{display:flex;flex-direction:column;gap:7px;}
.hs-ref-picker-values{display:flex;flex-wrap:wrap;gap:5px;min-height:24px;align-items:center;}
.hs-ref-picker-options{border:1px solid var(--dsw-alias-border-l1);border-radius:10px;padding:4px;max-height:190px;overflow:auto;background:var(--dsw-alias-bg-layer-1);}
.hs-ref-picker-option{display:flex;align-items:center;gap:7px;width:100%;border:0;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:13px;padding:6px 8px;border-radius:7px;text-align:left;cursor:pointer;}
.hs-ref-picker-option:hover{background:color-mix(in srgb,var(--hs-accent) 10%,transparent);}
.hs-ref-picker-option.is-create{color:var(--hs-accent);font-weight:600;}
.hs-ref-picker-hint{font-size:11.5px;color:var(--dsw-alias-label-secondary);}
.hs-doc-toolbar .hs-iconbtn.is-active{color:var(--hs-accent);background:color-mix(in srgb,var(--hs-accent) 10%,transparent);}
.hs-doc-body{flex:1;min-height:0;display:flex;flex-direction:column;}
.hs-doc-preview iframe{width:100%;height:min(72vh,760px);border:0;display:block;background:#fff;}
.hs-doc-preview img{display:block;max-width:100%;max-height:min(72vh,760px);margin:0 auto;object-fit:contain;}
.hs-doc-preview .hs-preview-text{flex:1;min-height:0;max-height:min(72vh,760px);overflow:auto;padding:14px 16px;white-space:pre-wrap;font-size:13px;}
.hs-doc-preview:fullscreen{width:100vw;height:100vh;border-radius:0;border:0;background:var(--dsw-alias-bg-base);}
.hs-doc-preview:fullscreen .hs-doc-body{flex:1;}
.hs-doc-preview:fullscreen iframe,.hs-doc-preview:fullscreen .hs-preview-text{height:calc(100vh - 36px);max-height:none;}
.hs-doc-preview:fullscreen img{max-height:calc(100vh - 36px);}
.hs-preview iframe{width:100%;height:min(72vh,760px);border:0;display:block;background:#fff;}
.hs-preview img{display:block;max-width:100%;margin:0 auto;}
.hs-preview .hs-preview-text{padding:14px;white-space:pre-wrap;font-size:13px;max-height:70vh;overflow:auto;}
.hs-preview-bar{display:flex;align-items:center;gap:8px;padding:8px 12px;border-bottom:1px solid var(--dsw-alias-border-l1);font-size:12px;color:var(--dsw-alias-label-secondary);}
.hs-funnel{display:flex;flex-direction:column;gap:8px;}
.hs-funnel-row{display:flex;align-items:center;gap:10px;font-size:13px;}
.hs-funnel-row .label{width:82px;color:var(--dsw-alias-label-secondary);}
.hs-funnel-row .bar{height:8px;border-radius:999px;background:var(--hs-accent);min-width:2px;opacity:.85;}
.hs-split{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;}
@media (max-width: 980px){.hs-split{grid-template-columns:1fr;}}
.hs-activity{display:flex;align-items:flex-end;gap:5px;height:128px;padding-top:10px;}
.hs-activity-col{flex:1;min-width:0;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:4px;}
.hs-activity-bar{width:100%;max-width:20px;border-radius:4px 4px 0 0;background:color-mix(in srgb,var(--hs-accent) 65%,transparent);min-height:2px;}
.hs-activity-label{font-size:9px;color:var(--dsw-alias-label-secondary);white-space:nowrap;}
.hs-raw{margin-top:8px;max-height:240px;overflow:auto;white-space:pre-wrap;font:11.5px/1.5 ui-monospace,Menlo,monospace;background:color-mix(in srgb,var(--dsw-alias-label-primary) 4%,transparent);border-radius:8px;padding:8px;color:var(--dsw-alias-label-secondary);}
.hs-followup{display:flex;align-items:center;gap:8px;width:100%;border:0;background:transparent;color:var(--dsw-alias-label-primary);border-radius:8px;padding:7px 6px;font-size:13px;cursor:pointer;text-align:left;}
.hs-followup:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 5%,transparent);}
.hs-followup .date{color:var(--dsw-alias-label-secondary);font-size:12px;white-space:nowrap;}
.hs-followup.is-overdue .date{color:var(--dsw-alias-state-error-primary);}
.hs-stat{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;}
.hs-stat .hs-card{padding:14px 16px;}
.hs-stat .n{font-size:26px;font-weight:800;letter-spacing:-.02em;}
.hs-stat .l{font-size:12px;color:var(--dsw-alias-label-secondary);}
.hs-board{display:flex;gap:12px;overflow-x:auto;padding-bottom:12px;align-items:flex-start;}
.hs-board-col{flex:0 0 230px;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);border-radius:14px;padding:10px;max-height:calc(100vh - 250px);overflow-y:auto;overflow-x:hidden;scrollbar-width:none;-ms-overflow-style:none;}
.hs-board-col::-webkit-scrollbar{display:none;width:0;height:0;}
.hs-board-col h4{margin:0 0 8px;font-size:13px;font-weight:700;display:flex;align-items:center;gap:6px;}
.hs-board-card{border:1px solid var(--dsw-alias-border-l1);border-radius:11px;padding:9px 10px;margin-bottom:8px;background:var(--dsw-alias-bg-base);cursor:pointer;}
.hs-board-card:hover{border-color:color-mix(in srgb, var(--hs-accent) 50%, var(--dsw-alias-border-l1));}
.hs-board-card .t{font-size:13px;font-weight:600;}
.hs-board-card .s{font-size:12px;color:var(--dsw-alias-label-secondary);margin-top:2px;}
.hs-settings-nav{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:16px;}
.hs-settings-section{margin-bottom:22px;}
.hs-settings-section > h3{font-size:15px;font-weight:700;margin:0 0 4px;}
.hs-settings-section > .hs-sub{margin:0 0 12px;color:var(--dsw-alias-label-secondary);font-size:13px;}
.hs-field-editor{border:1px solid var(--dsw-alias-border-l1);border-radius:12px;padding:10px;margin-bottom:8px;}
.hs-field-editor .hs-row{gap:8px;}
.hs-field-editor .hs-input,.hs-field-editor .hs-select{padding:6px 8px;font-size:13px;}
.hs-token{font-family:ui-monospace,Menlo,monospace;font-size:12px;background:color-mix(in srgb, var(--hs-accent) 10%, transparent);color:var(--hs-accent);border-radius:6px;padding:2px 6px;cursor:pointer;}
.hs-kbd{border:1px solid var(--dsw-alias-border-l2);border-bottom-width:2px;border-radius:5px;padding:0 5px;font-size:11px;color:var(--dsw-alias-label-secondary);}
.hs-file-picker{width:100%;border:1px dashed var(--dsw-alias-border-l2);background:transparent;border-radius:12px;padding:14px;font-size:14px;color:var(--dsw-alias-label-secondary);cursor:pointer;text-align:center;}
.hs-file-picker:hover{border-color:var(--hs-accent);color:var(--hs-accent);}
.hs-inline-editor{display:flex;flex-direction:column;gap:8px;min-width:240px;}
.hs-inline-editor .hs-row{justify-content:flex-end;}
.hs-dict-grid{display:grid;grid-template-columns:190px 1fr;gap:14px;align-items:start;}
.hs-dict-list{display:flex;flex-direction:column;gap:2px;}
.hs-dict-item{display:flex;align-items:center;gap:8px;border:0;background:transparent;color:var(--dsw-alias-label-primary);border-radius:9px;padding:8px 10px;font-size:13px;cursor:pointer;text-align:left;}
.hs-dict-item:hover{background:color-mix(in srgb, var(--dsw-alias-label-primary) 5%, transparent);}
.hs-dict-item.is-active{background:color-mix(in srgb, var(--hs-accent) 12%, transparent);color:var(--hs-accent);font-weight:600;}
.hs-dict-item .n{margin-left:auto;font-size:11px;color:var(--dsw-alias-label-secondary);}
.hs-dict-entry{border:1px solid var(--dsw-alias-border-l1);border-radius:10px;padding:9px 10px;margin-bottom:7px;}
.hs-dict-entry .hs-row{gap:6px;flex-wrap:wrap;}
.hs-dict-entry .alias{font-size:12px;color:var(--dsw-alias-label-secondary);}
.hs-empty-small{padding:18px;text-align:center;color:var(--dsw-alias-label-secondary);font-size:13px;}
.hs-empty-center{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:min(56vh,520px);padding:24px;text-align:center;color:var(--dsw-alias-label-secondary);}
.hs-warning{color:var(--dsw-alias-state-warn-primary);font-size:12.5px;line-height:1.5;}
.hs-error{color:var(--dsw-alias-state-error-primary);font-size:13px;white-space:pre-wrap;word-break:break-word;}
.hs-skeleton{height:12px;border-radius:6px;background:color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);animation:hs-pulse 1.4s ease-in-out infinite;}
@keyframes hs-pulse{50%{opacity:.45}}
.hs-clickable{cursor:pointer;}
.hs-nowrap{white-space:nowrap;}
.hs-ellipsis{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%;}
.hs-hidden{display:none !important;}
@media (max-width: 980px){
  .hs-nav{flex-basis:60px;padding:8px 6px;}
  .hs-nav-item{justify-content:center;padding:9px 0;}
  .hs-nav-item span.label,.hs-nav-item .hs-count,.hs-nav-footer{display:none;}
  .hs-detail{flex-wrap:wrap;}
  .hs-detail-main{flex-basis:100%;}
  .hs-detail-aside{flex-basis:100%;max-width:none;min-width:0;}
  .hs-detail.hs-talent-detail{gap:16px;}
  .hs-detail-resizer{display:none;}
  .hs-title-field-grid{grid-template-columns:1fr;}
  .hs-talent-page{height:auto;overflow:visible;padding-bottom:48px;}
  .hs-talent-page .hs-detail{overflow:visible;min-height:auto;align-items:flex-start;}
  .hs-talent-page .hs-detail-main,.hs-talent-page .hs-detail-aside{height:auto;overflow:visible;overscroll-behavior:auto;}
  .hs-talent-page .hs-detail-main .hs-tabs,.hs-talent-page .hs-detail-aside .hs-detail-aside-head{position:static;}
  .hs-detail-toc{display:none;}
  .hs-aside{flex-basis:min(380px,85%);}
  .hs-stat{grid-template-columns:repeat(2,minmax(0,1fr));}
  .hs-dict-grid{grid-template-columns:1fr;}
}
@media (max-width: 640px){
  .hs-topbar{padding:8px 10px;}
  .hs-page{padding:14px 12px 32px;}
  .hs-search{flex:1 1 120px;}
  .hs-hero h2{font-size:19px;}
}
.hs-company-anchor-bar{position:sticky;top:0;z-index:12;display:flex;gap:5px;align-items:center;flex-wrap:nowrap;padding:7px 8px;margin-bottom:12px;border:1px solid var(--dsw-alias-border-l1);border-radius:12px;background:color-mix(in srgb,var(--dsw-alias-bg-base) 92%,transparent);backdrop-filter:blur(12px);}
.hs-company-anchor-nav{display:flex;align-items:center;gap:5px;flex:1;min-width:0;overflow-x:auto;scrollbar-width:none;}
.hs-company-anchor-nav::-webkit-scrollbar{display:none;}
.hs-company-anchor-pill{display:inline-flex;align-items:center;gap:5px;border:0;border-radius:8px;background:transparent;padding:6px 8px;font-size:12px;font-weight:600;color:var(--dsw-alias-label-primary);cursor:pointer;white-space:nowrap;}
.hs-company-anchor-pill:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent);}
.hs-company-anchor-dot{width:6px;height:6px;border-radius:50%;}
.hs-company-archive-column{display:flex;flex-direction:column;gap:14px;margin-bottom:14px;}
.hs-company-archive-section{border:1px solid var(--dsw-alias-border-l1);border-radius:16px;background:var(--dsw-alias-bg-layer-1);box-shadow:0 1px 2px rgba(15,23,42,.03);overflow:hidden;scroll-margin-top:64px;}
.hs-company-archive-head{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:16px 20px 6px;}
.hs-company-archive-title{display:flex;align-items:center;gap:9px;min-width:0;}
.hs-company-archive-title h3{margin:0;font-size:16px;font-weight:700;letter-spacing:-.01em;}
.hs-company-section-icon{width:32px;height:32px;border-radius:9px;display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;}
.hs-company-section-bar{width:5px;height:24px;border-radius:4px;display:inline-block;flex:0 0 auto;align-self:center;}
.hs-company-archive-section > .hs-prose,.hs-company-archive-section > .hs-wiki-meta,.hs-company-archive-section > .hs-empty-small,.hs-company-archive-section > .hs-profile-card-empty{padding-left:18px;padding-right:18px;}
.hs-company-archive-section > .hs-prose{margin-top:14px;}
.hs-company-archive-section > .hs-wiki-meta{padding-bottom:10px;margin-top:8px;}
.hs-company-archive-section > .hs-company-timeline,.hs-company-archive-section > .hs-company-office-grid,.hs-company-archive-section > .hs-row{padding-left:18px;padding-right:18px;margin-top:12px;}
.hs-company-archive-section > .hs-row:last-child{padding-bottom:12px;}
.hs-company-timeline{display:flex;flex-direction:column;gap:0;}
.hs-company-timeline-row{display:flex;gap:13px;align-items:stretch;}
.hs-company-timeline-rail{width:11px;display:flex;flex-direction:column;align-items:center;flex:0 0 auto;}
.hs-company-timeline-dot{width:9px;height:9px;border-radius:50%;margin-top:9px;background:#6366f1;box-shadow:0 0 0 3px rgba(99,102,241,.14);}
.hs-company-timeline-dot.is-funding{background:#059669;box-shadow:0 0 0 3px rgba(5,150,105,.14);}
.hs-company-timeline-row:not(:last-child) .hs-company-timeline-rail::after{content:'';width:1px;flex:1;background:var(--dsw-alias-border-l1);margin-top:3px;}
.hs-company-timeline-card{flex:1;min-width:0;margin-bottom:0;border:0;border-radius:8px;background:transparent;padding:5px 7px 15px;cursor:pointer;}
.hs-company-timeline-card:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 3%,transparent);}
.hs-company-timeline-card:focus-visible{outline:2px solid color-mix(in srgb,var(--hs-accent) 40%,transparent);outline-offset:-2px;}
.hs-company-timeline-date{font-size:12px;font-weight:650;color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums;}
.hs-company-timeline-title{font-size:13.5px;font-weight:650;margin-top:4px;}
.hs-company-office-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:9px;}
.hs-company-office-card{border:1px solid var(--dsw-alias-border-l1);border-radius:10px;padding:10px 11px;background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 95%,#0284c7 3%);}
.hs-company-org{padding-top:2px;}
.hs-head-seg{display:inline-flex;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;padding:2px;gap:2px;}
.hs-head-seg-btn{border:0;background:transparent;border-radius:6px;padding:4px 9px;font-size:12px;font-weight:600;color:var(--dsw-alias-label-secondary);cursor:pointer;}
.hs-head-seg-btn.is-active{background:color-mix(in srgb,var(--dsw-alias-label-primary) 8%,transparent);color:var(--dsw-alias-label-primary);}
.hs-org-outline{max-width:100%;overflow:auto;}
.hs-org-outline-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:7px;}
.hs-org-outline-item{display:flex;flex-direction:column;gap:7px;}
.hs-org-outline-item .hs-org-card{flex:1;}
.hs-org-expand{border:0;background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer;width:18px;height:24px;display:inline-flex;align-items:center;justify-content:center;padding:0;}
.hs-org-card{border:1px solid var(--dsw-alias-border-l1);border-radius:10px;padding:9px 11px;background:var(--dsw-alias-bg-layer-1);min-width:160px;max-width:300px;flex:0 0 auto;}
.hs-org-card.is-root{border-color:color-mix(in srgb,var(--hs-accent) 50%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--hs-accent) 5%,var(--dsw-alias-bg-layer-1));}
.hs-org-title{font-size:13px;font-weight:650;line-height:1.35;}
.hs-org-meta{font-size:11.5px;color:var(--dsw-alias-label-secondary);margin-top:2px;}
.hs-org-link{display:inline-flex;align-items:center;gap:3px;border:0;border-radius:999px;padding:2px 6px;font-size:10.5px;cursor:pointer;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.hs-org-link.is-talent{background:rgba(37,99,235,.08);color:#2563eb;}
.hs-org-link.is-job{background:rgba(5,150,105,.08);color:#059669;}
.hs-org-add-child{border:0;background:transparent;color:var(--dsw-alias-label-secondary);font-size:10.5px;padding:4px 0 0;cursor:pointer;}
.hs-org-add-child:hover{color:var(--hs-accent);}
.hs-mindmap-scroll{overflow:auto;padding:8px 4px 16px;}
.hs-mm-root-row{display:flex;align-items:flex-start;gap:0;}
.hs-mm-children{display:flex;flex-direction:column;gap:10px;margin-left:20px;padding-left:22px;border-left:1px solid var(--dsw-alias-border-l2);}
.hs-mm-branch{display:flex;align-items:flex-start;position:relative;}
.hs-mm-branch::before{content:'';position:absolute;left:-22px;top:25px;width:22px;height:1px;background:var(--dsw-alias-border-l2);}
.hs-mm-branch > .hs-org-card{position:relative;}
.hs-archive-edit-preview{border:1px solid var(--dsw-alias-border-l1);border-radius:11px;padding:10px 13px;background:var(--dsw-alias-bg-layer-1);max-height:300px;overflow:auto;}
.hs-company-history-trigger{position:relative;flex:0 0 auto;width:30px;height:30px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:0;}
.hs-company-history-trigger:hover{color:var(--hs-accent);border-color:color-mix(in srgb,var(--hs-accent) 35%,var(--dsw-alias-border-l1));}
.hs-company-history-trigger-count{position:absolute;right:-5px;top:-5px;min-width:15px;height:15px;padding:0 3px;border-radius:999px;background:var(--hs-accent);color:#fff;font-size:9px;font-weight:700;line-height:15px;text-align:center;}
.hs-company-office-cities{display:flex;flex-direction:column;gap:12px;margin-top:12px;padding:0 18px 16px;}
.hs-company-office-city{border:1px solid var(--dsw-alias-border-l1);border-radius:12px;background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 96%,#0284c7 3%);overflow:hidden;}
.hs-company-office-city-head{display:flex;align-items:center;gap:7px;padding:9px 12px;border-bottom:1px solid var(--dsw-alias-border-l1);background:color-mix(in srgb,var(--dsw-alias-label-primary) 2.5%,transparent);}
.hs-company-office-city-head > svg{color:#0284c7;}
.hs-company-office-list{display:flex;flex-direction:column;}
.hs-company-office-row{display:flex;align-items:flex-start;gap:8px;padding:10px 12px;border-top:1px solid var(--dsw-alias-border-l1);}
.hs-company-office-row:first-child{border-top:0;}
.hs-company-office-pin{width:6px;height:6px;border-radius:50%;background:#0284c7;margin-top:6px;flex:0 0 auto;box-shadow:0 0 0 3px rgba(2,132,199,.12);}
.hs-company-office-main{min-width:0;flex:1;}
.hs-company-office-address{font-size:13px;font-weight:550;line-height:1.5;}
.hs-company-office-note{font-size:11.5px;color:var(--dsw-alias-label-secondary);margin-top:2px;white-space:pre-wrap;}

.hs-md-callout{border:1px solid color-mix(in srgb,var(--hs-accent) 18%,var(--dsw-alias-border-l1));border-radius:12px;padding:12px 15px;margin:10px 0 14px;background:color-mix(in srgb,var(--hs-accent) 5%,var(--dsw-alias-bg-layer-1));}
.hs-md-callout.is-tip{border-color:color-mix(in srgb,#059669 24%,var(--dsw-alias-border-l1));background:color-mix(in srgb,#059669 5%,var(--dsw-alias-bg-layer-1));}
.hs-md-callout.is-warning{border-color:color-mix(in srgb,#d97706 28%,var(--dsw-alias-border-l1));background:color-mix(in srgb,#d97706 5%,var(--dsw-alias-bg-layer-1));}
.hs-md-callout.is-important{border-color:color-mix(in srgb,#7c3aed 26%,var(--dsw-alias-border-l1));background:color-mix(in srgb,#7c3aed 5%,var(--dsw-alias-bg-layer-1));}
.hs-md-callout.is-caution{border-color:color-mix(in srgb,#dc2626 26%,var(--dsw-alias-border-l1));background:color-mix(in srgb,#dc2626 5%,var(--dsw-alias-bg-layer-1));}
.hs-md-callout-title{font-size:12.5px;font-weight:700;color:var(--hs-accent);margin-bottom:5px;letter-spacing:.01em;}
.hs-md-callout.is-tip .hs-md-callout-title{color:#047857;}
.hs-md-callout.is-warning .hs-md-callout-title{color:#b45309;}
.hs-md-callout.is-important .hs-md-callout-title{color:#6d28d9;}
.hs-md-callout.is-caution .hs-md-callout-title{color:#b91c1c;}
.hs-md-callout-body{font-size:13.5px;line-height:1.75;color:var(--dsw-alias-label-primary);}
.hs-md-callout-body > div + div{margin-top:3px;}
.hs-office-directory{display:flex;flex-direction:column;padding:0 20px 18px;}
.hs-office-city-group{padding:9px 0 0;}
.hs-office-city-head{display:flex;align-items:center;gap:6px;min-height:30px;}
.hs-office-city-toggle{display:inline-flex;align-items:center;gap:5px;border:0;background:transparent;padding:3px 0;color:var(--dsw-alias-label-primary);cursor:pointer;font:inherit;text-align:left;}
.hs-office-city-toggle:hover{color:var(--hs-accent);}
.hs-office-city-count{font-size:11px;color:var(--dsw-alias-label-secondary);margin-left:2px;}
.hs-office-list{display:flex;flex-direction:column;border-top:1px solid var(--dsw-alias-border-l1);margin-top:2px;}
.hs-office-row{display:flex;align-items:flex-start;gap:10px;padding:11px 0;border-bottom:1px solid var(--dsw-alias-border-l1);}
.hs-office-row:last-child{border-bottom:0;}
.hs-office-dot{width:7px;height:7px;border-radius:50%;background:#0284c7;box-shadow:0 0 0 3px rgba(2,132,199,.12);margin-top:7px;flex:0 0 auto;}
.hs-office-main{min-width:0;flex:1;}
.hs-office-title{font-size:13.5px;font-weight:650;line-height:1.5;}
.hs-office-address{font-size:12px;color:var(--dsw-alias-label-secondary);line-height:1.5;margin-top:1px;}
.hs-office-floor{font-size:11.5px;color:var(--dsw-alias-label-secondary);margin-top:1px;}
.hs-office-note{font-size:11.5px;color:var(--dsw-alias-label-secondary);margin-top:3px;white-space:pre-wrap;line-height:1.55;}
.hs-office-tags{display:flex;flex-wrap:wrap;gap:4px;margin-top:6px;}
.hs-office-tag{font-size:10.5px;line-height:1.4;border:1px solid var(--dsw-alias-border-l1);background:color-mix(in srgb,var(--dsw-alias-label-primary) 2.5%,transparent);border-radius:6px;padding:2px 6px;color:var(--dsw-alias-label-secondary);}
.hs-office-actions{display:flex;gap:1px;flex:0 0 auto;opacity:.7;}
.hs-office-row:hover .hs-office-actions{opacity:1;}
.hs-archive-clickable{cursor:pointer;}
.hs-company-archive-title.hs-archive-clickable:hover h3{color:var(--hs-accent);}
.hs-company-archive-section.hs-archive-clickable:hover{border-color:color-mix(in srgb,var(--hs-accent) 30%,var(--dsw-alias-border-l1));}
.hs-org-card.hs-archive-clickable:hover{border-color:color-mix(in srgb,var(--hs-accent) 45%,var(--dsw-alias-border-l1));}
.hs-office-row.hs-archive-clickable:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 2.5%,transparent);}
.hs-timeline-manage-row{display:flex;align-items:center;gap:7px;width:100%;border:0;border-bottom:1px solid var(--dsw-alias-border-l1);background:transparent;padding:10px 2px;text-align:left;cursor:pointer;color:var(--dsw-alias-label-primary);}
.hs-timeline-manage-row:last-child{border-bottom:0;}
.hs-timeline-manage-row:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 3%,transparent);}
.hs-org-type{font-size:10px;font-weight:650;line-height:1.4;border-radius:5px;padding:1px 5px;white-space:nowrap;}
.hs-org-card.is-editing{border-style:dashed;}
.hs-org-card.is-drop-child{border-color:var(--hs-accent);box-shadow:0 0 0 2px color-mix(in srgb,var(--hs-accent) 16%,transparent);}
.hs-org-card.is-drop-before{box-shadow:0 -3px 0 0 var(--hs-accent);}
.hs-org-card.is-drop-after{box-shadow:0 3px 0 0 var(--hs-accent);}
.hs-org-card.is-search-match{border-color:var(--hs-accent);box-shadow:0 0 0 2px color-mix(in srgb,var(--hs-accent) 14%,transparent);}
.hs-org-outline-item .hs-row.is-selected .hs-org-card{border-color:var(--hs-accent);box-shadow:0 0 0 2px color-mix(in srgb,var(--hs-accent) 14%,transparent);}
.hs-org-edit-hint{font-size:11.5px;line-height:1.6;color:var(--dsw-alias-label-secondary);background:color-mix(in srgb,var(--hs-accent) 5%,transparent);border:1px solid color-mix(in srgb,var(--hs-accent) 14%,transparent);border-radius:9px;padding:7px 10px;margin-bottom:10px;}
.hs-org-delete-option{display:grid;grid-template-columns:1fr auto;gap:2px 8px;align-items:center;width:100%;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-layer-1);padding:10px 12px;text-align:left;cursor:pointer;color:var(--dsw-alias-label-primary);}
.hs-org-delete-option strong{font-size:13px;grid-column:1;}
.hs-org-delete-option span{font-size:11.5px;color:var(--dsw-alias-label-secondary);grid-column:1;}
.hs-org-delete-option svg{grid-row:1 / span 2;grid-column:2;color:var(--dsw-alias-label-secondary);}
.hs-org-delete-option:hover{border-color:color-mix(in srgb,var(--hs-accent) 45%,var(--dsw-alias-border-l1));}
.hs-org-delete-option.is-danger strong{color:#b91c1c;}
.hs-org-delete-option.is-danger:hover{border-color:#fca5a5;background:#fef2f2;}
.hs-multi-picker{position:relative;}
.hs-multi-pill{display:inline-flex;align-items:center;gap:3px;border-radius:999px;padding:2px 4px 2px 8px;font-size:11px;max-width:100%;}
.hs-multi-pill.is-talent{background:rgba(37,99,235,.08);color:#2563eb;}
.hs-multi-pill.is-job{background:rgba(5,150,105,.08);color:#059669;}
.hs-multi-pill button{border:0;background:transparent;color:inherit;cursor:pointer;font-size:13px;line-height:1;padding:0 3px;}
.hs-multi-results{position:absolute;left:0;right:0;top:calc(100% + 3px);z-index:20;background:var(--dsw-alias-bg-base);border:1px solid var(--dsw-alias-border-l2);border-radius:10px;box-shadow:0 10px 28px rgba(15,23,42,.16);max-height:220px;overflow:auto;padding:4px;}
.hs-org-page{display:flex;flex-direction:column;gap:10px;padding-bottom:24px;}
.hs-org-topbar{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);border-radius:14px;padding:12px 14px;}
.hs-org-topbar-title{display:flex;align-items:center;gap:10px;}
.hs-org-hero-mark{width:34px;height:34px;border-radius:9px;background:color-mix(in srgb,var(--hs-accent) 10%,transparent);color:var(--hs-accent);display:inline-flex;align-items:center;justify-content:center;border:1px solid color-mix(in srgb,var(--hs-accent) 20%,transparent);}
.hs-org-topbar-controls{display:flex;align-items:center;gap:7px;flex-wrap:wrap;}
.hs-org-seg{display:inline-flex;align-items:center;gap:2px;padding:3px;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-base);}
.hs-org-seg-btn{border:0;background:transparent;border-radius:7px;padding:5px 9px;font-size:12px;font-weight:600;color:var(--dsw-alias-label-secondary);cursor:pointer;white-space:nowrap;}
.hs-org-seg-btn.is-active{background:var(--hs-accent);color:#fff;}
.hs-org-search{display:flex;align-items:center;gap:5px;border:1px solid var(--dsw-alias-border-l1);border-radius:9px;padding:0 8px;background:var(--dsw-alias-bg-base);min-width:210px;}
.hs-org-search .hs-input{border:0;background:transparent;box-shadow:none;padding-left:0;height:30px;}
.hs-org-search > svg{color:var(--dsw-alias-label-secondary);flex:0 0 auto;}
.hs-org-subbar{display:flex;align-items:center;gap:7px;flex-wrap:wrap;}
.hs-org-filter-row{display:flex;align-items:center;gap:5px;flex-wrap:wrap;}
.hs-org-filter-pill{border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);border-radius:999px;padding:4px 10px;font-size:11.5px;font-weight:600;color:var(--dsw-alias-label-secondary);cursor:pointer;}
.hs-org-filter-pill.is-active{background:color-mix(in srgb,var(--hs-accent) 9%,transparent);border-color:color-mix(in srgb,var(--hs-accent) 36%,var(--dsw-alias-border-l1));color:var(--hs-accent);}
.hs-org-canvas{border:1px solid var(--dsw-alias-border-l1);border-radius:14px;overflow:hidden;background-color:var(--dsw-alias-bg-base);background-image:radial-gradient(color-mix(in srgb,var(--dsw-alias-label-primary) 12%,transparent) 1px, transparent 1px);background-size:18px 18px;}
.hs-org-canvas-toolbar{display:flex;align-items:center;gap:5px;padding:8px 12px;border-bottom:1px solid var(--dsw-alias-border-l1);background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 88%,transparent);}
.hs-org-canvas-scroll{overflow:auto;padding:26px 28px 36px;max-height:70vh;}
.hs-org-canvas-scale{transform-origin:top left;width:max-content;transition:transform .15s ease;}
.hs-org-zoom-btn{border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);border-radius:6px;height:25px;min-width:25px;color:var(--dsw-alias-label-secondary);cursor:pointer;font-size:12px;}
.hs-org-zoom-btn.is-text{padding:0 7px;}
.hs-org-zoom-btn:hover{border-color:color-mix(in srgb,var(--hs-accent) 40%,var(--dsw-alias-border-l1));color:var(--hs-accent);}
.hs-org-matrix,.hs-org-directory{border:1px solid var(--dsw-alias-border-l1);border-radius:14px;background:var(--dsw-alias-bg-layer-1);padding:14px;overflow:auto;}
.hs-org-matrix{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px;align-items:start;}
.hs-org-matrix-group{border:1px solid var(--dsw-alias-border-l1);border-radius:11px;background:var(--dsw-alias-bg-base);padding:10px;}
.hs-org-matrix-head{display:flex;align-items:center;gap:6px;padding-bottom:7px;border-bottom:1px solid var(--dsw-alias-border-l1);}
.hs-org-matrix-cards{display:flex;flex-direction:column;gap:6px;padding-top:7px;}
.hs-org-matrix-card{display:flex;flex-direction:column;align-items:flex-start;gap:3px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-layer-1);padding:8px 9px;text-align:left;cursor:pointer;color:var(--dsw-alias-label-primary);}
.hs-org-matrix-card:hover{border-color:color-mix(in srgb,var(--hs-accent) 40%,var(--dsw-alias-border-l1));}
.hs-org-table{width:100%;border-collapse:collapse;font-size:12.5px;}
.hs-org-table th{text-align:left;font-size:11px;color:var(--dsw-alias-label-secondary);font-weight:600;padding:7px 8px;border-bottom:1px solid var(--dsw-alias-border-l2);white-space:nowrap;}
.hs-org-table td{padding:9px 8px;border-bottom:1px solid var(--dsw-alias-border-l1);vertical-align:middle;}
.hs-org-table tbody tr:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 3%,transparent);}
.hs-org-table-title{font-weight:650;}
.hs-org-table-empty{text-align:center;color:var(--dsw-alias-label-secondary);padding:22px !important;}
.hs-org-drawer-facts{display:grid;grid-template-columns:1fr 1fr;gap:8px;}
.hs-org-drawer-facts > div{border:1px solid var(--dsw-alias-border-l1);border-radius:9px;padding:8px 10px;display:flex;flex-direction:column;gap:3px;}
.hs-org-drawer-facts span{font-size:10.5px;color:var(--dsw-alias-label-secondary);}
.hs-org-drawer-facts strong{font-size:12.5px;font-weight:600;}
.hs-org-drawer-note{border:1px solid var(--dsw-alias-border-l1);border-radius:9px;padding:9px 10px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 2%,transparent);}
.hs-org-lead-legacy{display:flex;align-items:center;gap:8px;padding:8px 10px;border:1px dashed var(--dsw-alias-border-l1);border-radius:9px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 2%,transparent);}
.hs-org-lead-legacy-text{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;overflow-wrap:anywhere;}
.hs-org-lead-legacy .hs-pill{flex:0 0 auto;}
@media(max-width:900px){.hs-org-topbar{align-items:flex-start;}.hs-org-search{min-width:150px;}}
.hs-org-members{display:flex;flex-direction:column;gap:2px;margin-top:6px;}
.hs-org-member{display:flex;align-items:center;gap:6px;border:0;background:transparent;padding:3px 0;text-align:left;cursor:pointer;color:var(--dsw-alias-label-primary);border-radius:6px;max-width:100%;}
.hs-org-member:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 4%,transparent);}
.hs-org-avatar{width:20px;height:20px;border-radius:50%;background:color-mix(in srgb,#2563eb 12%,transparent);color:#2563eb;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;flex:0 0 auto;}
.hs-org-member-main{display:flex;align-items:baseline;gap:5px;min-width:0;}
.hs-org-member-main strong{font-size:12px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.hs-org-member-main span{font-size:10.5px;color:var(--dsw-alias-label-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.hs-org-member-more{font-size:10.5px;color:var(--dsw-alias-label-secondary);padding-left:26px;}
.hs-org-demo{display:flex;flex-direction:column;gap:10px;padding-bottom:24px;}
.hs-org-demo:fullscreen{width:100vw;height:100vh;padding:14px 16px;background:var(--dsw-alias-bg-base);overflow:hidden;}
.hs-org-demo:fullscreen .hs-org-toolbar{flex:0 0 auto;}
.hs-org-demo:fullscreen .hs-org-workbench{flex:1 1 auto;min-height:0;}
.hs-org-demo:fullscreen .hs-org-main{height:100%;min-height:0;}
.hs-org-demo:fullscreen .hs-org-demo-canvas{flex:1 1 auto;height:auto;min-height:0;}
.hs-org-demo:fullscreen .hs-org-inspector{height:100%;min-height:0;}
.hs-org-demo-top{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);border-radius:14px;padding:12px 14px;}
.hs-org-demo-top h2{margin:0;font-size:18px;}
.hs-org-demo-actions{display:flex;align-items:center;gap:7px;flex-wrap:wrap;}
.hs-org-demo-seg{display:inline-flex;border:1px solid var(--dsw-alias-border-l1);border-radius:9px;padding:2px;background:var(--dsw-alias-bg-base);gap:2px;}
.hs-org-demo-seg button{border:0;background:transparent;padding:5px 9px;border-radius:6px;font-size:12px;font-weight:600;color:var(--dsw-alias-label-secondary);cursor:pointer;white-space:nowrap;}
.hs-org-demo-seg button.is-active{background:var(--hs-accent);color:#fff;}
.hs-org-demo-search{display:flex;align-items:center;gap:5px;border:1px solid var(--dsw-alias-border-l1);border-radius:9px;padding:0 8px;background:var(--dsw-alias-bg-base);width:210px;}
.hs-org-demo-search .hs-input{border:0;background:transparent;padding-left:0;height:29px;}
.hs-org-demo-sub{display:flex;align-items:center;gap:5px;flex-wrap:wrap;}
.hs-org-demo-pill{border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);border-radius:999px;padding:4px 10px;font-size:11.5px;color:var(--dsw-alias-label-secondary);cursor:pointer;font-weight:600;}
.hs-org-demo-pill.is-active{color:var(--hs-accent);border-color:color-mix(in srgb,var(--hs-accent) 40%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--hs-accent) 8%,transparent);}
.hs-org-demo-canvas{border:1px solid var(--dsw-alias-border-l1);border-radius:14px;background-color:var(--dsw-alias-bg-base);background-image:radial-gradient(color-mix(in srgb,var(--dsw-alias-label-primary) 11%,transparent) 1px,transparent 1px);background-size:18px 18px;padding:12px 18px 28px;overflow:auto;min-height:420px;}
.hs-org-demo-breadcrumb{display:flex;gap:8px;font-size:12px;color:var(--dsw-alias-label-secondary);margin-bottom:10px;}
.hs-org-demo-tree{display:flex;align-items:flex-start;}
.hs-demo-branch{display:flex;align-items:flex-start;position:relative;}
.hs-demo-children{display:flex;flex-direction:column;gap:10px;border-left:1px solid var(--dsw-alias-border-l2);margin-left:18px;padding-left:22px;}
.hs-demo-children > .hs-demo-branch::before{content:'';position:absolute;left:-22px;top:50%;width:22px;height:1px;background:var(--dsw-alias-border-l2);transform:translateY(-50%);}
.hs-demo-branch.has-children::after{content:'';position:absolute;left:250px;top:50%;width:18px;height:1px;background:var(--dsw-alias-border-l2);transform:translateY(-50%);}
.hs-demo-children{border-left-color:var(--dsw-alias-border-l2);}
.hs-demo-card{width:250px;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);border-radius:12px;padding:10px 11px;box-shadow:0 1px 2px rgba(15,23,42,.04);cursor:pointer;flex:0 0 auto;}
.hs-demo-card:hover{border-color:color-mix(in srgb,var(--hs-accent) 40%,var(--dsw-alias-border-l1));}
.hs-demo-card.is-pod{border-style:dashed;background:color-mix(in srgb,#7c3aed 4%,var(--dsw-alias-bg-layer-1));}
.hs-demo-card.is-hit{border-color:#eab308;box-shadow:0 0 0 2px rgba(234,179,8,.16);}
.hs-demo-card-top{display:flex;justify-content:space-between;gap:6px;font-size:10px;color:var(--dsw-alias-label-secondary);font-weight:650;}
.hs-demo-count{background:color-mix(in srgb,var(--dsw-alias-label-primary) 5%,transparent);border-radius:999px;padding:1px 6px;white-space:nowrap;}
.hs-demo-card h3{margin:4px 0 2px;font-size:13.5px;}
.hs-demo-meta{display:flex;align-items:baseline;gap:5px;min-width:0;margin-top:2px;color:var(--dsw-alias-label-secondary);}
.hs-demo-sub{font-size:11px;color:var(--dsw-alias-label-secondary);line-height:1.45;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.hs-demo-meta-sep{font-size:10px;opacity:.55;flex:0 0 auto;}
.hs-demo-direct{font-size:10px;line-height:1.45;color:var(--dsw-alias-label-secondary);white-space:nowrap;flex:0 0 auto;}
.hs-demo-member-list{display:flex;flex-direction:column;gap:2px;margin-top:7px;border-top:1px solid var(--dsw-alias-border-l1);padding-top:5px;}
.hs-demo-member{display:flex;align-items:baseline;gap:4px;border:0;background:transparent;padding:2px 0;text-align:left;cursor:pointer;color:var(--dsw-alias-label-primary);font:inherit;width:100%;}
.hs-demo-dot{width:5px;height:5px;border-radius:50%;background:#94a3b8;display:inline-block;flex:0 0 auto;}
.hs-demo-dot.is-focus{background:#f59e0b;}.hs-demo-dot.is-connected{background:#10b981;}.hs-demo-dot.is-engaged{background:#3b82f6;}.hs-demo-dot.is-source{background:#8b5cf6;}.hs-demo-dot.is-paused{background:#cbd5e1;}
.hs-demo-m-name{font-size:11.5px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:90px;}
.hs-org-node-kind{font-size:9px;border-radius:4px;padding:0 4px;font-weight:700;white-space:nowrap;background:#fef3c7;color:#92400e;}
.hs-demo-m-role{font-size:10px;color:var(--dsw-alias-label-secondary);margin-left:auto;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100px;}
.hs-demo-hits{margin-top:6px;border-top:1px dashed #eab308;padding-top:4px;font-size:10px;color:#854d0e;}
.hs-demo-hits button{border:0;background:transparent;padding:2px 4px;color:inherit;cursor:pointer;font-size:10px;}}
.hs-demo-card-actions{display:flex;justify-content:flex-end;align-items:center;margin-top:4px;font-size:10px;color:var(--dsw-alias-label-secondary);}
.hs-demo-collapse{display:inline-flex;align-items:center;gap:1px;flex:0 0 auto;border:0;border-radius:6px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:10.5px;line-height:1;cursor:pointer;padding:4px 4px 4px 6px;margin-right:-3px;white-space:nowrap;}
.hs-demo-collapse:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent);color:var(--dsw-alias-label-primary);}
.hs-demo-collapse svg{opacity:.7;}
.hs-org-person-row{display:flex;align-items:center;gap:6px;border:0;background:transparent;padding:6px 2px;border-bottom:1px solid var(--dsw-alias-border-l1);width:100%;cursor:pointer;color:var(--dsw-alias-label-primary);}
.hs-org-person-row:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 3%,transparent);}
.hs-org-matrix-wrap{background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);border-radius:14px;padding:12px;overflow:auto;}
.hs-org-matrix-lanes{display:flex;flex-direction:column;gap:10px;}
.hs-org-lane{border:1px solid var(--dsw-alias-border-l1);border-radius:11px;padding:10px;background:var(--dsw-alias-bg-base);}
.hs-org-lane-head{display:flex;gap:6px;align-items:center;margin-bottom:8px;}
.hs-org-lane-items{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:7px;}
.hs-org-tile{display:flex;flex-direction:column;gap:3px;border:1px solid var(--dsw-alias-border-l1);border-radius:9px;background:var(--dsw-alias-bg-layer-1);padding:8px 9px;text-align:left;cursor:pointer;color:var(--dsw-alias-label-primary);}
.hs-org-tile:hover{border-color:color-mix(in srgb,var(--hs-accent) 40%,var(--dsw-alias-border-l1));}
.hs-org-tile-status{display:flex;align-items:center;gap:4px;font-size:10px;color:var(--dsw-alias-label-secondary);}
.hs-org-dir-sort{border:0;background:transparent;padding:0;font:inherit;font-size:11px;font-weight:600;color:var(--dsw-alias-label-secondary);cursor:pointer;}
.hs-org-dir-status{font-size:10.5px;border-radius:999px;padding:1px 6px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 5%,transparent);}
.hs-org-demo-top{justify-content:flex-end;}
.hs-org-demo-canvas{position:relative;height:calc(100vh - 300px);min-height:470px;padding:0;overflow:hidden;}
.hs-org-demo-viewport{position:absolute;inset:0;display:flex;align-items:center;overflow:hidden;cursor:grab;touch-action:none;}
.hs-org-demo-viewport.is-panning{cursor:grabbing;}
.hs-org-demo-stage{flex:0 0 auto;transform-origin:left center;will-change:transform;}
.hs-org-demo-tree{display:flex;align-items:center;}
.hs-org-demo-tree.is-forest{align-items:flex-start;gap:36px;}
.hs-demo-branch{align-items:center;}
.hs-org-demo-zoom{position:absolute;right:12px;bottom:12px;display:flex;align-items:center;gap:7px;background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 92%,transparent);border:1px solid var(--dsw-alias-border-l1);border-radius:999px;padding:4px 8px;font-size:11px;color:var(--dsw-alias-label-secondary);backdrop-filter:blur(8px);}
.hs-org-demo-zoom button{border:0;background:transparent;color:var(--hs-accent);font-size:11px;cursor:pointer;padding:0;}
.hs-ai-shell{background:var(--dsw-alias-bg-base);}
.hs-ai-head{display:flex;align-items:center;gap:8px;padding:12px 12px 8px;background:var(--dsw-alias-bg-base);}
.hs-ai-brand{display:flex;align-items:center;gap:8px;min-width:0;}
.hs-ai-brand-mark{width:30px;height:24px;display:inline-flex;align-items:center;justify-content:center;color:var(--dsw-alias-label-primary);flex:0 0 auto;}
.hs-ai-entry.is-active{color:var(--dsw-alias-label-primary);background:color-mix(in srgb,var(--dsw-alias-label-primary) 8%,transparent);}
.hs-ai-brand strong{display:block;font-size:13px;line-height:1.25;}
.hs-ai-brand span{display:block;font-size:9.5px;color:var(--dsw-alias-label-secondary);white-space:nowrap;}
.hs-ai-context{display:flex;flex-direction:column;gap:4px;padding:8px 12px;border-bottom:1px solid var(--dsw-alias-border-l1);font-size:11px;color:var(--dsw-alias-label-secondary);background:color-mix(in srgb,var(--hs-accent) 3%,var(--dsw-alias-bg-layer-1));}
.hs-ai-context-main{display:flex;align-items:center;gap:7px;min-width:0;}
.hs-ai-context-label{border:1px solid color-mix(in srgb,var(--hs-accent) 24%,var(--dsw-alias-border-l1));border-radius:999px;padding:1px 7px;color:var(--hs-accent);font-weight:600;white-space:nowrap;}
.hs-ai-context-main .hs-ai-context-label{max-width:calc(100% - 104px);overflow:hidden;text-overflow:ellipsis;}
.hs-ai-context-summary{font-size:10.5px;line-height:1.45;}
.hs-ai-context-view{border:0;background:transparent;padding:0;color:var(--hs-accent);cursor:pointer;font:inherit;font-size:10.5px;white-space:nowrap;flex:0 0 auto;}
.hs-ai-context-view:hover{text-decoration:underline;}
.hs-ai-context-dialog-head{display:flex;flex-direction:column;gap:4px;}
.hs-ai-context-dialog-title{display:flex;align-items:center;gap:7px;min-width:0;}
.hs-ai-context-dialog-title strong{font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.hs-ai-context-sections{display:flex;flex-direction:column;gap:8px;}
.hs-ai-context-section{border:1px solid var(--dsw-alias-border-l1);border-radius:9px;padding:9px 10px;background:var(--dsw-alias-bg-layer-1);}
.hs-ai-context-section-head{display:flex;align-items:center;gap:6px;margin-bottom:4px;}
.hs-ai-context-section-head strong{font-size:12px;}
.hs-ai-context-section-count{font-size:10px;font-weight:650;padding:1px 6px;border-radius:999px;background:color-mix(in srgb,var(--hs-accent) 10%,transparent);color:var(--hs-accent);}
.hs-ai-context-section-items{font-size:11px;line-height:1.55;color:var(--dsw-alias-label-secondary);display:flex;flex-direction:column;gap:2px;word-break:break-word;}
.hs-ai-context-warn{font-size:11px;color:var(--dsw-alias-state-warn-primary);}
.hs-ai-context-raw{margin-top:2px;border-top:1px solid var(--dsw-alias-border-l1);padding-top:8px;}
.hs-ai-context-raw summary{cursor:pointer;color:var(--hs-accent);font-size:11px;}
.hs-ai-context-raw pre{margin:6px 0 0;max-height:260px;overflow:auto;white-space:pre-wrap;word-break:break-word;font:11px/1.5 var(--dsh-font-family-mono,ui-monospace,SFMono-Regular,Menlo,monospace);background:var(--dsw-alias-bg-base);border:1px solid var(--dsw-alias-border-l1);border-radius:7px;padding:8px;}
.hs-ai-dock{display:flex;flex-direction:column;gap:8px;width:100%;min-width:0;padding:2px 4px 6px;}
.hs-ai-dock-context{display:flex;align-items:center;gap:7px;min-width:0;height:26px;padding:0 2px;font-size:11px;color:var(--dsw-alias-label-secondary);white-space:nowrap;}
.hs-ai-dock-context .hs-ai-context-label{flex:0 1 auto;max-width:44%;overflow:hidden;text-overflow:ellipsis;}
.hs-ai-dock-summary{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.hs-ai-dock-skills{display:flex;flex-direction:column;align-items:flex-start;gap:8px;width:100%;padding:0 0 2px;}
.hs-ai-dock-skill{display:inline-flex;align-items:center;max-width:100%;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);border-radius:22px;padding:10px 18px;font:inherit;font-size:14px;line-height:1.4;cursor:pointer;text-align:left;white-space:normal;box-shadow:0 1px 2px rgba(15,23,42,.05);}
.hs-ai-dock-skill:hover{border-color:color-mix(in srgb,var(--hs-accent) 35%,var(--dsw-alias-border-l1));color:var(--hs-accent);}
.hs-ai-dock-skill:disabled{opacity:.5;cursor:default;}
.hs-ai-dock-skill-note{font-size:10.5px;color:var(--dsw-alias-label-secondary);white-space:nowrap;}
.hs-ai-shell [data-conversation-variant="embedded"] [class*="heroWorkspaceRow"]{display:none !important;}
.hs-ai-menu-head{display:flex;align-items:center;gap:5px;padding:1px 2px 6px;font-size:12px;font-weight:650;color:var(--dsw-alias-label-secondary);}
.hs-ai-menu-head strong{flex:1;min-width:0;}
.hs-ai-menu-back{border:0;background:transparent;color:inherit;cursor:pointer;padding:3px;border-radius:6px;display:inline-flex;align-items:center;}
.hs-ai-menu-back:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent);}
.hs-ai-menu-item{display:flex;align-items:center;gap:8px;width:100%;border:0;background:transparent;color:var(--dsw-alias-label-primary);border-radius:8px;padding:7px 8px;font:inherit;font-size:12.5px;cursor:pointer;text-align:left;min-width:0;}
.hs-ai-menu-item:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent);}
.hs-ai-menu-item:disabled{opacity:.5;cursor:default;}
.hs-ai-menu-item.is-active{color:var(--hs-accent);}
.hs-ai-menu-label{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.hs-ai-menu-note,.hs-ai-menu-empty{font-size:10.5px;line-height:1.45;color:var(--dsw-alias-label-secondary);padding:3px 8px 6px;}
.hs-ai-hero{flex:0 0 auto;max-height:47%;overflow:auto;padding:15px 13px 12px;display:flex;flex-direction:column;gap:9px;background:linear-gradient(180deg,color-mix(in srgb,var(--hs-accent) 5%,var(--dsw-alias-bg-layer-1)),var(--dsw-alias-bg-base));border-bottom:1px solid var(--dsw-alias-border-l1);}
.hs-ai-hero-copy{display:flex;flex-direction:column;gap:3px;}
.hs-ai-hero-copy strong{font-size:16.5px;line-height:1.35;letter-spacing:-.015em;text-wrap:balance;}
.hs-ai-hero-copy span{font-size:11.5px;color:var(--dsw-alias-label-secondary);}
.hs-ai-modebar{display:flex;align-items:center;gap:7px;flex-wrap:wrap;min-width:0;color:var(--dsw-alias-label-secondary);}
.hs-ai-mode-label{font-size:10.5px;font-weight:650;white-space:nowrap;}
.hs-ai-mode-tabs{display:inline-flex;gap:2px;padding:2px;border-radius:8px;border:1px solid var(--dsw-alias-border-l1);background:color-mix(in srgb,var(--dsw-alias-label-primary) 3%,var(--dsw-alias-bg-base));}
.hs-ai-mode-tab{border:0;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:10.5px;font-weight:600;line-height:1.2;padding:4px 8px;border-radius:6px;cursor:pointer;white-space:nowrap;}
.hs-ai-mode-tab:hover{color:var(--dsw-alias-label-primary);}
.hs-ai-mode-tab.is-active{background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);box-shadow:0 1px 2px rgba(0,0,0,.08);}
.hs-ai-mode-tab:disabled{opacity:.5;cursor:default;}
.hs-ai-mode-hint{flex:1;min-width:0;font-size:10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.hs-ai-skills-head{display:flex;align-items:center;gap:6px;font-size:11px;font-weight:650;color:var(--dsw-alias-label-secondary);}
.hs-ai-skill-count{display:inline-flex;align-items:center;justify-content:center;min-width:16px;height:16px;padding:0 5px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 7%,transparent);font-size:9.5px;font-weight:650;}
.hs-ai-link{border:0;background:transparent;padding:0;color:var(--hs-accent);cursor:pointer;font-size:10.5px;white-space:nowrap;}
.hs-ai-skill-grid{display:grid;grid-template-columns:1fr;gap:6px;}
.hs-ai-skill-card{display:flex;align-items:center;gap:8px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);border-radius:10px;padding:8px 9px;text-align:left;cursor:pointer;color:var(--dsw-alias-label-primary);font:inherit;transition:border-color .12s,box-shadow .12s;}
.hs-ai-skill-card:hover{border-color:color-mix(in srgb,var(--hs-accent) 40%,var(--dsw-alias-border-l1));box-shadow:0 2px 8px rgba(15,23,42,.05);}
.hs-ai-skill-card:disabled{opacity:.55;}
.hs-ai-skill-icon{width:25px;height:25px;border-radius:7px;background:color-mix(in srgb,var(--hs-accent) 10%,transparent);color:var(--hs-accent);display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;}
.hs-ai-skill-copy{display:flex;flex-direction:column;gap:1px;min-width:0;flex:1;}
.hs-ai-skill-copy strong{font-size:11.5px;font-weight:650;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.hs-ai-skill-copy span{font-size:10.5px;line-height:1.4;color:var(--dsw-alias-label-secondary);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;}
.hs-ai-skill-badge{font-size:8.5px;font-weight:700;letter-spacing:.04em;border-radius:4px;padding:2px 4px;border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);background:var(--dsw-alias-bg-base);}
.hs-ai-skills-loading,.hs-ai-skills-empty{display:flex;align-items:center;gap:6px;font-size:11px;color:var(--dsw-alias-label-secondary);padding:4px 0;}
.hs-ai-skills-empty{flex-direction:column;align-items:flex-start;gap:2px;border:1px dashed var(--dsw-alias-border-l2);border-radius:9px;padding:10px;}
.hs-ai-skills-empty-rich{flex-direction:row;align-items:center;flex-wrap:wrap;gap:9px;border-radius:11px;padding:10px 11px;background:color-mix(in srgb,var(--hs-accent) 2.5%,var(--dsw-alias-bg-layer-1));}
.hs-ai-skills-empty-mark{width:30px;height:30px;border-radius:9px;display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);}
.hs-ai-skills-empty-copy{display:flex;flex-direction:column;gap:2px;flex:1;min-width:140px;}
.hs-ai-skills-empty-copy strong{font-size:12px;font-weight:650;color:var(--dsw-alias-label-primary);}
.hs-ai-skills-empty-copy span{font-size:10.5px;line-height:1.45;color:var(--dsw-alias-label-secondary);font-weight:400;}
.hs-ai-skills-empty-rich > .hs-pill{flex:0 0 auto;}
.hs-ai-skills-foot{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:9.5px;color:var(--dsw-alias-label-secondary);}
.hs-ai-skills-foot .hs-ai-link{font-size:10px;}
.hs-ai-hero-line{height:1px;background:var(--dsw-alias-border-l1);margin:2px 0 0;}
.hs-ai-chat-body{flex:1;min-height:0;display:flex;flex-direction:column;}
.hs-ai-notice{flex:0 0 auto;font-size:11px;color:#065f46;background:#ecfdf5;border-bottom:1px solid #d1fae5;padding:6px 12px;}
.hs-ai-active-skills{flex:0 0 auto;display:flex;align-items:center;gap:5px;flex-wrap:wrap;padding:6px 11px;border-bottom:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);}
.hs-ai-active-label{font-size:10.5px;font-weight:650;color:var(--dsw-alias-label-secondary);}
.hs-ai-mini-skill{border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-base);border-radius:999px;padding:2px 7px;font-size:10px;color:var(--dsw-alias-label-secondary);cursor:pointer;white-space:nowrap;max-width:150px;overflow:hidden;text-overflow:ellipsis;}
.hs-ai-mini-skill:hover{border-color:color-mix(in srgb,var(--hs-accent) 35%,var(--dsw-alias-border-l1));color:var(--hs-accent);}
.hs-ai-mini-all{flex-basis:100%;display:flex;flex-wrap:wrap;gap:4px;padding-top:3px;}
.hs-ai-history{flex:0 0 auto;max-height:220px;overflow:auto;border-bottom:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);padding:7px 9px;}
.hs-ai-history-title{font-size:10.5px;font-weight:650;color:var(--dsw-alias-label-secondary);padding:2px 4px 5px;}
.hs-ai-history-item{display:flex;align-items:center;gap:6px;width:100%;border:0;background:transparent;padding:5px 6px;border-radius:6px;text-align:left;font-size:11px;color:var(--dsw-alias-label-primary);cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.hs-ai-history-item:hover,.hs-ai-history-item.is-active{background:color-mix(in srgb,var(--hs-accent) 8%,transparent);color:var(--hs-accent);}
.hs-ai-dialog-skill{display:flex;align-items:flex-start;gap:8px;border:1px solid var(--dsw-alias-border-l1);border-radius:9px;padding:9px 10px;background:var(--dsw-alias-bg-base);}
.hs-ai-dialog-skill > svg{color:var(--hs-accent);flex:0 0 auto;margin-top:2px;}
.hs-ai-dialog-skill strong{font-size:12.5px;}
.hs-ai-shell .hs-aside-body{flex:1;min-height:0;}
.hs-ai-picker-list{display:flex;flex-direction:column;gap:5px;max-height:44vh;overflow:auto;padding-right:2px;}
.hs-ai-picker-row{display:flex;align-items:center;gap:6px;border:1px solid var(--dsw-alias-border-l1);border-radius:9px;padding:7px 8px;background:var(--dsw-alias-bg-base);}
.hs-ai-picker-row.is-pinned{border-color:color-mix(in srgb,var(--hs-accent) 30%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--hs-accent) 3%,var(--dsw-alias-bg-base));}
.hs-ai-picker-main{display:flex;align-items:flex-start;gap:8px;flex:1;min-width:0;border:0;background:transparent;padding:0;text-align:left;cursor:pointer;color:var(--dsw-alias-label-primary);font:inherit;}
.hs-ai-picker-copy{display:flex;flex-direction:column;gap:2px;min-width:0;}
.hs-ai-picker-copy strong{font-size:12px;font-weight:650;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.hs-ai-picker-desc{font-size:11px;line-height:1.4;color:var(--dsw-alias-label-secondary);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;}
.hs-ai-pin-btn{display:flex;align-items:center;gap:4px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);border-radius:6px;padding:4px 6px;font-size:10px;color:var(--dsw-alias-label-secondary);cursor:pointer;white-space:nowrap;flex:0 0 auto;}
.hs-ai-pin-btn svg{fill:none;}
.hs-ai-pin-btn:hover,.hs-ai-pin-btn.is-active{color:var(--hs-accent);border-color:color-mix(in srgb,var(--hs-accent) 35%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--hs-accent) 7%,var(--dsw-alias-bg-layer-1));}
.hs-ai-pin-btn.is-active svg{fill:currentColor;}
.hs-ai-skills-empty .hs-spacer{height:2px;}
.hs-org-toolbar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);border-radius:14px;padding:9px 12px;box-shadow:0 1px 2px rgba(15,23,42,.03);}
.hs-org-toolbar-group{display:flex;align-items:center;gap:7px;}
.hs-org-toolbar .hs-org-demo-search{width:220px;min-width:170px;height:34px;}
.hs-org-toolbar .hs-org-demo-search .hs-input{height:31px;font-size:12.5px;}
.hs-org-toolbar-divider{width:1px;height:22px;background:var(--dsw-alias-border-l1);flex:0 0 auto;}
.hs-org-toolbar-filters,.hs-org-toolbar-pitch{display:flex;align-items:center;gap:5px;flex-wrap:wrap;}
.hs-org-toolbar-label{font-size:11px;font-weight:650;color:var(--dsw-alias-label-secondary);white-space:nowrap;margin-right:1px;}
.hs-org-toolbar .hs-org-demo-pill{padding:4px 9px;font-size:11px;}
.hs-org-toolbar .hs-org-demo-seg{padding:2px;}
.hs-org-toolbar .hs-org-demo-seg button{padding:5px 10px;}
@media(max-width:1100px){.hs-org-toolbar-divider{display:none;}.hs-org-toolbar .hs-spacer{display:none;}}
.hs-org-toolbar{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;}
.hs-org-toolbar::-webkit-scrollbar{display:none;}
.hs-org-toolbar > *{flex-shrink:0;}
.hs-org-toolbar .hs-spacer{display:block;flex:1 1 0;min-width:0;}
.hs-org-toolbar .hs-org-demo-search{flex:1 1 180px;min-width:150px;max-width:260px;width:auto;}
.hs-org-pitch-btn{display:inline-flex;align-items:center;gap:5px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-base);border-radius:9px;padding:6px 9px;font-size:12px;font-weight:600;color:var(--dsw-alias-label-secondary);cursor:pointer;white-space:nowrap;}
.hs-org-pitch-btn:hover,.hs-org-pitch-btn.is-open{border-color:color-mix(in srgb,var(--hs-accent) 40%,var(--dsw-alias-border-l1));color:var(--hs-accent);}
.hs-org-pitch-option{display:flex;align-items:center;justify-content:space-between;gap:9px;width:100%;border:0;background:transparent;border-radius:7px;padding:7px 8px;text-align:left;cursor:pointer;color:var(--dsw-alias-label-primary);font:inherit;}
.hs-org-pitch-option:hover,.hs-org-pitch-option.is-active{background:color-mix(in srgb,var(--hs-accent) 8%,transparent);}
.hs-org-pitch-option-main{display:flex;flex-direction:column;gap:2px;}
.hs-org-pitch-option-main strong{font-size:12px;font-weight:600;}
.hs-org-pitch-option-main span{font-size:10.5px;color:var(--dsw-alias-label-secondary);line-height:1.35;}
.hs-org-pitch-option > svg{color:var(--hs-accent);flex:0 0 auto;}
.hs-org-preview-modal .hs-modal-foot{align-items:center;flex-wrap:wrap;}
.hs-org-preview-body{gap:14px;padding:18px 20px;margin:0;display:flex;flex-direction:column;max-height:64vh;}
.hs-org-preview-back{align-self:flex-start;display:inline-flex;align-items:center;gap:2px;border:0;background:transparent;padding:0;font:inherit;font-size:12px;font-weight:600;color:var(--dsw-alias-label-secondary);cursor:pointer;}
.hs-org-preview-back:hover{color:var(--hs-accent);}
.hs-org-preview-hero{display:flex;flex-direction:column;gap:4px;min-width:0;}
.hs-org-preview-kicker{font-size:11px;font-weight:650;letter-spacing:.06em;text-transform:uppercase;color:var(--dsw-alias-label-secondary);}
.hs-org-preview-name{margin:0;font-size:24px;line-height:1.3;font-weight:720;letter-spacing:-.01em;overflow-wrap:anywhere;}
.hs-org-preview-sub{font-size:13px;color:var(--dsw-alias-label-secondary);}
.hs-org-preview-report-line{display:flex;align-items:baseline;gap:8px;min-width:0;}
.hs-org-preview-label{flex:0 0 auto;font-size:12px;color:var(--dsw-alias-label-secondary);}
.hs-org-line-warning{padding:7px 9px;border:1px solid #f1d18a;border-radius:8px;background:#fffbeb;color:#92400e;font-size:11.5px;line-height:1.5;}
.hs-org-preview-links{display:flex;flex-wrap:wrap;align-items:center;gap:5px 12px;min-width:0;}
.hs-org-preview-quiet-link{align-self:flex-start;border:0;background:transparent;padding:0;font:inherit;font-size:12px;line-height:1.45;color:var(--hs-accent);cursor:pointer;text-align:left;}
.hs-org-preview-quiet-link:hover{text-decoration:underline;}
.hs-org-preview-section{display:flex;flex-direction:column;gap:6px;min-width:0;}
.hs-org-preview-section > strong{font-size:12px;font-weight:650;color:var(--dsw-alias-label-secondary);}
.hs-org-preview-list{display:flex;flex-direction:column;gap:1px;}
.hs-org-preview-note{padding:9px 11px;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 2%,transparent);}
.hs-org-preview-relation{font-size:12px;line-height:1.5;color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere;}
.hs-org-preview-more{border-top:1px solid var(--dsw-alias-border-l1);padding-top:8px;}
.hs-org-preview-more > summary{cursor:pointer;font-size:12px;font-weight:600;color:var(--dsw-alias-label-secondary);user-select:none;}
.hs-org-preview-hint{margin-right:auto;display:inline-flex;align-items:center;flex-wrap:wrap;gap:5px;font-size:11.5px;color:var(--dsw-alias-label-secondary);}
.hs-org-preview-hint kbd{font:inherit;font-size:11px;font-weight:600;padding:2px 6px;border:1px solid var(--dsw-alias-border-l1);border-bottom-width:2px;border-radius:5px;background:var(--dsw-alias-bg-layer-1);}
.hs-org-workbench{display:flex;align-items:stretch;gap:12px;min-width:0;}
.hs-org-main{flex:1 1 0;min-width:0;display:flex;flex-direction:column;gap:10px;}
.hs-org-inspector{flex:0 0 390px;width:390px;max-width:46%;min-width:330px;height:calc(100vh - 300px);min-height:470px;display:flex;flex-direction:column;overflow:hidden;border:1px solid var(--dsw-alias-border-l1);border-radius:14px;background:var(--dsw-alias-bg-base);box-shadow:0 1px 2px rgba(15,23,42,.04);animation:hsOrgInspectorIn .18s ease-out;}
@keyframes hsOrgInspectorIn{from{opacity:0;transform:translateX(10px);}to{opacity:1;transform:none;}}
@media(prefers-reduced-motion:reduce){.hs-org-inspector{animation:none;}}
.hs-org-inspector-head{display:flex;align-items:flex-start;gap:8px;padding:16px 16px 12px;border-bottom:1px solid var(--dsw-alias-border-l1);}
.hs-org-inspector-head-main{flex:1;min-width:0;}
.hs-org-inspector-head h3{margin:6px 0 2px;font-size:17px;line-height:1.3;overflow-wrap:anywhere;}
.hs-org-inspector-actions{display:flex;align-items:center;gap:2px;flex:0 0 auto;}
.hs-org-inspector-back{display:inline-flex;align-items:center;gap:2px;border:0;background:transparent;padding:3px 2px;margin-top:4px;color:var(--dsw-alias-label-secondary);font:inherit;font-size:11.5px;font-weight:600;cursor:pointer;white-space:nowrap;flex:0 0 auto;}
.hs-org-inspector-back:hover{color:var(--hs-accent);}
.hs-org-inspector-back:disabled{opacity:.5;cursor:default;}
.hs-org-inspector-body{flex:1;min-height:0;overflow:auto;padding:14px 16px;display:flex;flex-direction:column;gap:12px;}
.hs-org-inspector-notes{display:flex;flex-direction:column;gap:8px;}
.hs-org-inspector-section{display:flex;flex-direction:column;gap:5px;min-width:0;}
.hs-org-section-head{display:flex;align-items:center;gap:6px;min-width:0;}
.hs-org-section-head > strong{font-size:12.5px;font-weight:650;}
.hs-org-count-badge{display:inline-flex;align-items:center;justify-content:center;min-width:18px;height:18px;padding:0 5px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 7%,transparent);color:var(--dsw-alias-label-secondary);font-size:10px;font-weight:650;}
.hs-org-section-empty{border:1px dashed var(--dsw-alias-border-l1);border-radius:8px;padding:8px 10px;color:var(--dsw-alias-label-secondary);font-size:11.5px;text-align:center;}
.hs-org-edge-row{display:flex;align-items:center;gap:6px;padding:4px 0;border-bottom:1px solid var(--dsw-alias-border-l1);min-width:0;}
.hs-org-edge-row:last-child{border-bottom:0;}
.hs-org-edge-row .hs-small{min-width:0;overflow-wrap:anywhere;}
.hs-org-linkbtn{border:0;background:transparent;padding:0;font:inherit;font-size:12.5px;font-weight:600;color:var(--hs-accent);cursor:pointer;text-align:left;}
.hs-org-linkbtn:hover{text-decoration:underline;}
.hs-org-parent-link{border:0;background:transparent;padding:0;margin-top:2px;color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;cursor:pointer;text-align:left;}
.hs-org-parent-link:hover{color:var(--hs-accent);text-decoration:underline;}
.hs-org-inspector .hs-org-drawer-note{margin:0;}
.hs-org-form{display:flex;flex-direction:column;gap:10px;min-width:0;}
.hs-org-form .hs-field{margin-bottom:0;min-width:0;}
.hs-org-form .hs-row{gap:10px;align-items:flex-start;}
.hs-org-form .hs-row > .hs-field{flex:1 1 0;min-width:0;}
.hs-org-lead-picker{display:flex;flex-direction:column;gap:6px;min-width:0;}
.hs-org-new-lead{display:flex;flex-direction:column;gap:6px;padding:8px;border:1px dashed color-mix(in srgb,var(--hs-accent) 35%,var(--dsw-alias-border-l1));border-radius:9px;background:color-mix(in srgb,var(--hs-accent) 3%,var(--dsw-alias-bg-layer-1));}
.hs-org-new-lead-fields{display:grid;grid-template-columns:1fr;gap:6px;}
.hs-org-new-lead-fields .hs-input{min-width:0;}
.hs-org-new-lead-foot{display:flex;align-items:flex-start;gap:8px;}
.hs-org-new-lead-foot .hs-org-linkbtn{flex:0 0 auto;font-size:11px;line-height:1.4;}
.hs-org-form-advanced{border-top:1px solid var(--dsw-alias-border-l1);padding-top:10px;margin-top:2px;}
.hs-org-form-advanced > summary{cursor:pointer;font-size:12px;font-weight:600;color:var(--dsw-alias-label-secondary);user-select:none;}
.hs-org-form-section{display:flex;flex-direction:column;gap:6px;min-width:0;border-top:1px solid var(--dsw-alias-border-l1);padding-top:10px;}
.hs-org-form-section-head{display:flex;align-items:center;gap:6px;min-width:0;}
.hs-org-form-section-head > label{font-size:12px;font-weight:600;color:var(--dsw-alias-label-secondary);}
.hs-org-link-rows{display:flex;flex-direction:column;gap:6px;}
.hs-org-link-row{display:grid;grid-template-columns:minmax(70px,1fr) minmax(0,1.8fr) 28px;align-items:center;gap:5px;}
.hs-org-link-row .hs-input{min-width:0;}
.hs-org-member-summary{padding:10px 11px;border:1px solid color-mix(in srgb,var(--hs-accent) 18%,var(--dsw-alias-border-l1));border-radius:10px;background:color-mix(in srgb,var(--hs-accent) 5%,transparent);font-size:13px;line-height:1.6;white-space:pre-wrap;overflow-wrap:anywhere;}
.hs-org-homepage-links{display:flex;flex-direction:column;align-items:flex-start;gap:5px;min-width:0;}
.hs-org-homepage-link{display:inline-flex;align-items:center;gap:5px;max-width:100%;color:var(--hs-accent);font-size:12px;line-height:1.5;text-decoration:none;overflow-wrap:anywhere;}
a.hs-org-homepage-link:hover{text-decoration:underline;}
.hs-org-homepage-more{border-top:1px solid var(--dsw-alias-border-l1);padding-top:8px;}
.hs-org-homepage-more > summary{cursor:pointer;font-size:12px;font-weight:600;color:var(--dsw-alias-label-secondary);user-select:none;}
.hs-org-homepage-more-body{display:flex;flex-direction:column;gap:6px;margin-top:7px;line-height:1.55;min-width:0;}
.hs-org-inspector-foot{display:flex;align-items:center;gap:6px;padding:11px 16px;border-top:1px solid var(--dsw-alias-border-l1);background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 70%,transparent);}
.hs-demo-card.is-selected{border-color:var(--hs-accent);box-shadow:0 0 0 2px color-mix(in srgb,var(--hs-accent) 18%,transparent);}
.hs-demo-member.is-selected{background:color-mix(in srgb,var(--hs-accent) 10%,transparent);}
@media(max-width:1100px){.hs-org-workbench{flex-direction:column;}.hs-org-inspector{flex:0 0 auto;width:100%;max-width:none;height:auto;max-height:62vh;min-height:0;}}
.hs-archive-empty-hit{display:flex;align-items:center;justify-content:center;gap:7px;min-height:96px;margin:8px 10px 12px;padding:20px 14px;border-radius:11px;cursor:pointer;transition:background .12s,color .12s;outline:none;}
.hs-archive-empty-hit:hover,.hs-archive-empty-hit:focus-visible{background:color-mix(in srgb,var(--hs-accent) 5%,transparent);color:var(--dsw-alias-label-primary);}
.hs-archive-empty-hit:focus-visible{box-shadow:inset 0 0 0 2px color-mix(in srgb,var(--hs-accent) 32%,transparent);}
.hs-archive-empty-plus{width:24px;height:24px;border-radius:7px;display:inline-flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--hs-accent) 9%,transparent);color:var(--hs-accent);flex:0 0 auto;}
.hs-progress-stage-hint{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--dsw-alias-label-secondary);padding:8px 10px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:color-mix(in srgb,var(--hs-accent) 4%,var(--dsw-alias-bg-base));}
.hs-progress-quick{border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);border-radius:999px;padding:2px 8px;font-size:10.5px;color:var(--dsw-alias-label-secondary);cursor:pointer;}
.hs-progress-quick:hover{color:var(--hs-accent);border-color:color-mix(in srgb,var(--hs-accent) 35%,var(--dsw-alias-border-l1));}
.hs-progress-reminder{border-top:1px dashed var(--dsw-alias-border-l2);padding-top:9px;}
.hs-pipeline-reminders{padding:13px 14px;}
.hs-pipeline-reminder-list{display:flex;flex-direction:column;gap:5px;margin-top:7px;}
.hs-pipeline-reminder-row{display:flex;align-items:center;gap:10px;border:1px solid var(--dsw-alias-border-l1);border-radius:9px;padding:6px 8px;background:var(--dsw-alias-bg-base);}
.hs-pipeline-reminder-row.is-overdue{border-color:#fecaca;background:#fef2f2;}
.hs-pipeline-reminder-main{display:flex;align-items:baseline;gap:7px;flex:1;min-width:0;border:0;background:transparent;padding:0;text-align:left;cursor:pointer;color:var(--dsw-alias-label-primary);font:inherit;}
.hs-pipeline-reminder-main > strong{font-size:12px;font-weight:650;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.hs-pipeline-reminder-main > .hs-small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.hs-reminder-time{font-size:11px;color:var(--dsw-alias-label-secondary);white-space:nowrap;font-variant-numeric:tabular-nums;}
.is-overdue .hs-reminder-time{color:#dc2626;}
.hs-reminder-bell-wrap{position:relative;display:inline-flex;}
.hs-reminder-bell{position:relative;display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border:0;background:transparent;border-radius:7px;color:var(--dsw-alias-label-secondary);cursor:pointer;}
.hs-reminder-bell:hover,.hs-reminder-bell.is-open{background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent);color:var(--dsw-alias-label-primary);}
.hs-reminder-bell.has-due{color:#dc2626;}
.hs-reminder-badge{position:absolute;top:-2px;right:-2px;min-width:14px;height:14px;border-radius:999px;background:#dc2626;color:#fff;font-size:8.5px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;padding:0 3px;line-height:1;box-shadow:0 0 0 2px var(--dsw-alias-bg-base);}
.hs-reminder-pop-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:2px 2px 7px;}
.hs-reminder-pop-list{max-height:360px;overflow:auto;display:flex;flex-direction:column;gap:4px;}
.hs-reminder-item{display:flex;align-items:center;gap:8px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;padding:6px 7px;}
.hs-reminder-item.is-overdue{border-color:#fecaca;background:#fef2f2;}
.hs-reminder-open{display:flex;flex-direction:column;gap:1px;min-width:0;flex:1;border:0;background:transparent;padding:0;text-align:left;cursor:pointer;color:var(--dsw-alias-label-primary);font:inherit;}
.hs-reminder-open strong{font-size:11.5px;font-weight:650;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.hs-reminder-open .hs-small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.hs-reminder-actions{display:flex;flex-direction:column;gap:3px;flex:0 0 auto;}
.hs-reminder-actions button{border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);border-radius:5px;padding:2px 5px;font-size:9.5px;color:var(--dsw-alias-label-secondary);cursor:pointer;white-space:nowrap;}
.hs-reminder-actions button:hover{color:var(--hs-accent);border-color:color-mix(in srgb,var(--hs-accent) 35%,var(--dsw-alias-border-l1));}
.hs-inbox-section{margin-top:8px;}
.hs-inbox-section-title{display:flex;align-items:center;gap:6px;padding:0 2px 6px;font-size:11.5px;font-weight:700;color:var(--dsw-alias-label-secondary);}
.hs-inbox-section-count{margin-left:auto;padding:1px 6px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent);font-size:10px;font-weight:650;}
.hs-inbox-queue-list{display:flex;flex-direction:column;gap:4px;}
.hs-inbox-queue-item{display:flex;align-items:center;gap:7px;width:100%;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;padding:6px 7px;background:transparent;color:var(--dsw-alias-label-primary);text-align:left;cursor:pointer;font:inherit;}
.hs-inbox-queue-item:hover{border-color:color-mix(in srgb,var(--hs-accent) 35%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--hs-accent) 4%,transparent);}
.hs-inbox-queue-kind{flex:0 0 auto;border-radius:999px;padding:1px 6px;background:color-mix(in srgb,#FF7A00 10%,transparent);color:#92400e;font-size:10px;font-weight:650;white-space:nowrap;}
.hs-inbox-queue-reason{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:11.5px;color:var(--dsw-alias-label-secondary);}
.hs-inbox-more-note{padding:5px 2px 0;font-size:10.5px;color:var(--dsw-alias-label-secondary);}
.hs-inbox-foot{display:flex;justify-content:flex-end;margin-top:10px;padding-top:8px;border-top:1px solid var(--dsw-alias-border-l1);}
.hs-inbox-view-all{display:inline-flex;align-items:center;gap:2px;border:0;background:transparent;padding:0;color:var(--hs-accent);font:inherit;font-size:11.5px;font-weight:650;cursor:pointer;}
.hs-inbox-view-all:hover{text-decoration:underline;}
.hs-note.is-focused{outline:2px solid color-mix(in srgb,var(--hs-accent) 55%,transparent);outline-offset:2px;border-radius:10px;}
.hs-settings-embedded-page .hs-page{padding:0;max-width:none;margin:0;}
.hs-pipeline-event-kind{font-size:9.5px;font-weight:650;border:1px solid var(--dsw-alias-border-l1);border-radius:999px;padding:1px 6px;margin-left:6px;color:var(--dsw-alias-label-secondary);vertical-align:1px;}
.hs-pipeline-log-main{min-width:0;}
.hs-pipeline-sla-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(125px,1fr));gap:6px;margin-top:6px;}
.hs-pipeline-sla-cell{display:flex;align-items:center;justify-content:space-between;gap:6px;border:1px solid var(--dsw-alias-border-l1);border-radius:7px;padding:4px 7px;font-size:11px;color:var(--dsw-alias-label-secondary);}
.hs-pipeline-sla-cell .hs-input{width:52px;height:25px;padding:2px 5px;text-align:center;}
.hs-pipe-stage-track.hs-pipe-milestones{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:6px;align-items:stretch;}
.hs-pipe-milestones .hs-pipe-stage-pill{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:3px;height:auto;min-height:49px;padding:7px 10px;border-radius:10px;text-align:left;line-height:1.25;overflow:visible;text-overflow:clip;white-space:normal;}
.hs-pipe-milestones .hs-pipe-stage-label{font-size:11.5px;font-weight:650;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;}
.hs-pipe-milestones .hs-pipe-stage-sub{font-size:9.5px;font-weight:500;opacity:.8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;font-variant-numeric:tabular-nums;}
.hs-pipe-milestones .hs-pipe-stage-pill.is-planned{border-style:dashed;border-color:color-mix(in srgb,var(--hs-accent) 40%,var(--dsw-alias-border-l1));color:var(--hs-accent);background:color-mix(in srgb,var(--hs-accent) 4%,var(--dsw-alias-bg-layer-1));}
.hs-pipeline-quickbar{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:11px;padding-top:10px;border-top:1px dashed var(--dsw-alias-border-l2);}
.hs-pipeline-quick-label{font-size:10.5px;font-weight:650;color:var(--dsw-alias-label-secondary);margin-right:2px;}
.hs-quick-action{border:1px solid color-mix(in srgb,var(--hs-accent) 22%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--hs-accent) 5%,var(--dsw-alias-bg-layer-1));border-radius:999px;padding:4px 11px;font-size:11px;font-weight:600;color:var(--hs-accent);cursor:pointer;white-space:nowrap;}
.hs-quick-action:hover{background:color-mix(in srgb,var(--hs-accent) 10%,var(--dsw-alias-bg-layer-1));border-color:color-mix(in srgb,var(--hs-accent) 40%,var(--dsw-alias-border-l1));}
.hs-quick-action.is-secondary{color:var(--dsw-alias-label-secondary);border-color:var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-base);}
.hs-quick-action.is-secondary:hover{color:var(--hs-accent);}
.hs-pipe-v2 .hs-pipe-top{padding:14px 16px;}
.hs-pipe-v2-current{display:flex;gap:14px;flex-wrap:wrap;align-items:stretch;}
.hs-pipe-v2-current-block{display:flex;flex-direction:column;gap:5px;padding-left:11px;border-left:3px solid color-mix(in srgb,var(--hs-accent) 45%,var(--dsw-alias-border-l1));min-width:170px;}
.hs-pipe-v2-current-block:nth-child(2){border-left-color:#0d9488;}
.hs-pipe-eyebrow{font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--dsw-alias-label-secondary);}
.hs-pipe-v2-current-block > strong{font-size:17px;line-height:1.25;}
.hs-pipe-v2-current-hint{font-size:10.5px;color:var(--dsw-alias-label-secondary);line-height:1.35;}
.hs-pipe-context-links{display:flex;gap:5px;flex-wrap:wrap;margin-top:5px;}
.hs-pipe-context-link{border:0;background:transparent;padding:0;margin-right:8px;color:var(--hs-accent);font-size:11px;cursor:pointer;}
.hs-pipe-context-link:hover{text-decoration:underline;}
.hs-pipe-v2-stage-head{display:flex;align-items:baseline;gap:8px;margin-bottom:5px;}
.hs-pipe-v2-substage{display:flex;align-items:center;gap:8px;margin-top:8px;flex-wrap:wrap;}
.hs-pipe-v2-substage-list{display:flex;gap:4px;flex-wrap:wrap;}
.hs-pipe-v2-substage-btn{border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-base);border-radius:999px;padding:3px 9px;font-size:11px;color:var(--dsw-alias-label-secondary);cursor:pointer;}
.hs-pipe-v2-substage-btn:hover,.hs-pipe-v2-substage-btn.is-active{color:var(--hs-accent);border-color:color-mix(in srgb,var(--hs-accent) 36%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--hs-accent) 7%,var(--dsw-alias-bg-layer-1));font-weight:600;}
.hs-pipe-v2-tabs{display:flex;gap:2px;margin-top:14px;border-bottom:1px solid var(--dsw-alias-border-l1);}
.hs-pipe-v2-tabs .hs-tab{background:transparent;border:0;border-bottom:2px solid transparent;padding:8px 13px;color:var(--dsw-alias-label-secondary);cursor:pointer;font-size:12.5px;font-weight:600;}
.hs-pipe-v2-tabs .hs-tab.is-active{color:var(--hs-accent);border-bottom-color:var(--hs-accent);}
.hs-pipe-v2-layout{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:14px;margin-top:14px;align-items:start;}
.hs-pipe-v2-main{min-width:0;}
.hs-pipe-v2-feed-head,.hs-pipe-side-head{display:flex;align-items:center;gap:7px;}
.hs-pipe-v2-feed-head h3,.hs-pipe-side-head h3{margin:0;font-size:13.5px;}
.hs-pipe-v2-feed{display:flex;flex-direction:column;gap:15px;margin-top:12px;}
.hs-pipe-v2-day-label{font-size:10.5px;font-weight:700;color:var(--dsw-alias-label-secondary);margin-bottom:6px;padding-left:2px;}
.hs-pipe-v2-day-items{display:flex;flex-direction:column;}
.hs-pipe-v2-event{display:grid;grid-template-columns:9px minmax(0,1fr);gap:9px;padding:7px 0 8px;border-bottom:1px solid var(--dsw-alias-border-l1);}
.hs-pipe-v2-event:last-child{border-bottom:0;}
.hs-pipe-v2-event-dot{width:7px;height:7px;border-radius:50%;background:#94a3b8;margin-top:5px;box-shadow:0 0 0 3px color-mix(in srgb,#94a3b8 14%,transparent);}
.hs-pipe-v2-event.is-stage .hs-pipe-v2-event-dot,.hs-pipe-v2-event.is-state .hs-pipe-v2-event-dot{background:var(--hs-accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--hs-accent) 14%,transparent);}
.hs-pipe-v2-event.is-contact .hs-pipe-v2-event-dot{background:#0d9488;}
.hs-pipe-v2-event.is-interview .hs-pipe-v2-event-dot{background:#8b5cf6;}
.hs-pipe-v2-event.is-offer .hs-pipe-v2-event-dot{background:#d97706;}
.hs-pipe-v2-event-body{min-width:0;}
.hs-pipe-v2-event-head{display:flex;align-items:baseline;gap:7px;flex-wrap:wrap;}
.hs-pipe-v2-event-head strong{font-size:12px;font-weight:650;line-height:1.45;}
.hs-pipe-v2-event-kind{font-size:9.5px;font-weight:650;border-radius:999px;padding:1px 6px;border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);white-space:nowrap;}
.hs-pipe-v2-event-time{margin-left:auto;font-size:10.5px;color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums;}
.hs-pipe-v2-event-note{margin-top:3px;font-size:11.5px;line-height:1.6;color:var(--dsw-alias-label-secondary);white-space:pre-wrap;}
.hs-pipe-v2-side{display:flex;flex-direction:column;gap:10px;min-width:0;}
.hs-pipe-v2-side .hs-card{padding:12px;}
.hs-pipe-next-list{display:flex;flex-direction:column;gap:5px;margin-top:8px;}
.hs-pipe-next-item{border:1px solid var(--dsw-alias-border-l1);border-radius:9px;padding:6px 7px;display:flex;align-items:center;gap:6px;background:var(--dsw-alias-bg-base);}
.hs-pipe-next-item.is-overdue{border-color:#fecaca;background:#fef2f2;}
.hs-pipe-next-main{border:0;background:transparent;padding:0;min-width:0;flex:1;display:flex;flex-direction:column;gap:2px;text-align:left;cursor:pointer;color:var(--dsw-alias-label-primary);font:inherit;}
.hs-pipe-next-main strong{font-size:11.5px;font-weight:650;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.hs-pipe-next-action{border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);border-radius:5px;padding:2px 5px;font-size:9.5px;cursor:pointer;color:var(--dsw-alias-label-secondary);white-space:nowrap;}
.hs-pipe-next-action:hover{color:var(--hs-accent);border-color:color-mix(in srgb,var(--hs-accent) 35%,var(--dsw-alias-border-l1));}
.hs-pipe-next-hint{font-size:10px;color:var(--dsw-alias-label-secondary);margin-top:7px;}
.hs-pipe-ref-list{display:flex;flex-direction:column;gap:5px;margin-top:8px;}
.hs-pipe-ref-row{display:flex;align-items:baseline;justify-content:space-between;gap:8px;border:0;background:transparent;padding:4px 1px;text-align:left;cursor:pointer;color:var(--dsw-alias-label-primary);font:inherit;}
.hs-pipe-ref-row:hover .hs-pipe-ref-value{color:var(--hs-accent);}
.hs-pipe-ref-label{font-size:10.5px;color:var(--dsw-alias-label-secondary);white-space:nowrap;}
.hs-pipe-ref-value{font-size:11.5px;font-weight:600;text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:190px;}
.hs-pipe-v2-log{display:flex;flex-direction:column;gap:1px;}
.hs-pipe-v2-log-row{display:flex;align-items:baseline;gap:8px;padding:7px 4px;border-bottom:1px solid var(--dsw-alias-border-l1);font-size:11px;}
.hs-pipe-v2-log-row .hs-small{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.hs-pipe-ref-picker{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;max-height:55vh;overflow:auto;}
.hs-pipe-ref-pick-group h4{margin:0 0 5px;font-size:12px;}
@media(max-width:1050px){.hs-pipe-v2-layout{grid-template-columns:1fr;}.hs-pipe-v2-side{order:-1;display:grid;grid-template-columns:1fr 1fr;}.hs-pipe-ref-picker{grid-template-columns:1fr 1fr;}}
@media(max-width:700px){.hs-pipe-v2-side{grid-template-columns:1fr;}.hs-pipe-ref-picker{grid-template-columns:1fr;}}
.hs-pipe-v2 .hs-page{background:var(--dsw-alias-bg-layer-1);}
.hs-pipe-v2 .hs-pipe-v2-shell{max-width:1040px;margin:0 auto;display:flex;flex-direction:column;gap:12px;padding-bottom:32px;}
.hs-pipe-v2-crumb{display:flex;align-items:center;gap:10px;font-size:12px;color:var(--dsw-alias-label-secondary);}
.hs-pipe-v2-crumb strong{font-weight:600;color:var(--dsw-alias-label-primary);}
.hs-pipe-v2-crumb .hs-pipe-context-link{margin:0;}
.hs-pipe-v2-title-row{display:flex;align-items:center;gap:8px;margin-top:-4px;}
.hs-pipe-v2-title-row h1{margin:0;font-size:26px;line-height:1.25;letter-spacing:-.02em;}
.hs-pipe-v2-company{font-size:13px;color:var(--dsw-alias-label-secondary);margin-top:-6px;}
.hs-pipe-v2-card{border:1px solid var(--dsw-alias-border-l1);border-radius:16px;background:var(--dsw-alias-bg-layer-1);padding:16px 18px;box-shadow:0 1px 2px rgba(15,23,42,.025);}
.hs-pipe-v2-card-head{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:13px;}
.hs-pipe-v2-card-head h3{margin:0;font-size:14px;font-weight:650;}
.hs-pipe-v2-card-head .hs-spacer{flex:1;}
.hs-pipe-v2-card-head > div:first-child{display:flex;align-items:baseline;gap:9px;flex-wrap:wrap;}
.hs-pipe-v2-controls{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:12px 14px;}
.hs-pipe-v2-stage-picker{display:flex;align-items:center;gap:10px;flex-wrap:wrap;}
.hs-pipe-v2-stage-select{border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);border-radius:10px;padding:8px 11px;font-size:13px;font-weight:650;color:var(--dsw-alias-label-primary);min-width:190px;cursor:pointer;}
.hs-pipe-v2-stage-hint{font-size:11px;color:var(--dsw-alias-label-secondary);}
.hs-pipe-v2-ball-picker .hs-ball-seg{margin:0;padding:3px;border-radius:10px;background:var(--dsw-alias-bg-base);border:1px solid var(--dsw-alias-border-l1);}
.hs-pipe-ref-snapshot-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px 28px;}
.hs-pipe-ref-snapshot-item{display:grid;grid-template-columns:auto auto 1fr;align-items:center;gap:6px 7px;border:0;background:transparent;padding:2px 0;text-align:left;cursor:pointer;color:var(--dsw-alias-label-primary);font:inherit;}
.hs-pipe-ref-snapshot-item:hover strong{color:var(--hs-accent);}
.hs-pipe-ref-snapshot-item strong{grid-column:1 / -1;font-size:13.5px;font-weight:600;line-height:1.5;overflow-wrap:anywhere;}
.hs-pipe-ref-source{font-size:9.5px;font-weight:700;line-height:1.3;border-radius:5px;padding:1px 5px;border:1px solid transparent;}
.hs-pipe-ref-source.is-talent{color:#6d28d9;background:#f5f3ff;border-color:#ddd6fe;}
.hs-pipe-ref-source.is-job{color:#0369a1;background:#f0f9ff;border-color:#bae6fd;}
.hs-pipe-ref-source.is-client{color:#047857;background:#ecfdf5;border-color:#a7f3d0;}
.hs-pipe-ref-snapshot-label{font-size:11px;color:var(--dsw-alias-label-secondary);}
.hs-pipe-ref-edit{border:1px solid var(--dsw-alias-border-l1);border-radius:7px;background:var(--dsw-alias-bg-layer-1);padding:4px 8px;font-size:10.5px;color:var(--dsw-alias-label-primary);cursor:pointer;white-space:nowrap;}
.hs-pipe-ref-edit:hover{border-color:color-mix(in srgb,var(--hs-accent) 35%,var(--dsw-alias-border-l1));color:var(--hs-accent);}
.hs-pipe-ref-edit.is-quiet{color:var(--dsw-alias-label-secondary);}
.hs-pipe-time-kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;}
.hs-pipe-time-kpi{display:flex;flex-direction:column;gap:4px;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;padding:10px 11px;background:var(--dsw-alias-bg-base);min-width:0;}
.hs-pipe-time-kpi span{font-size:10.5px;color:var(--dsw-alias-label-secondary);}
.hs-pipe-time-kpi strong{font-size:19px;line-height:1.2;font-variant-numeric:tabular-nums;}
.hs-pipe-time-kpi small{font-size:10px;color:var(--dsw-alias-label-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.hs-pipe-time-kpi.is-danger strong,.hs-pipe-time-kpi.is-danger small{color:#dc2626;}
.hs-pipe-ball-bar{display:flex;height:7px;border-radius:999px;overflow:hidden;background:var(--dsw-alias-border-l1);margin-top:14px;gap:1px;}
.hs-pipe-ball-bar span{display:block;height:100%;border-radius:2px;}
.hs-pipe-ball-legend{display:flex;gap:14px;flex-wrap:wrap;margin-top:8px;font-size:10.5px;color:var(--dsw-alias-label-secondary);}
.hs-pipe-ball-legend span{display:inline-flex;align-items:center;gap:5px;}
.hs-pipe-ball-legend i{width:6px;height:6px;border-radius:50%;display:inline-block;}
.hs-pipe-quick-reminder{border-top:1px solid var(--dsw-alias-border-l1);margin-top:13px;padding-top:12px;}
.hs-pipe-quick-reminder-label{font-size:11px;font-weight:650;color:var(--dsw-alias-label-secondary);margin-bottom:7px;}
.hs-progress-quick.is-danger{color:#dc2626;}
.hs-pipe-progress-card .hs-pipe-v2-substage{margin-top:10px;}
.hs-pipe-v2-lower{padding-bottom:14px;}
.hs-pipe-v2-lower .hs-pipe-v2-tabs{margin-top:0;margin-bottom:12px;}
.hs-pipe-v2-lower .hs-pipe-v2-feed-head{margin-bottom:6px;}
.hs-pipe-v2 .hs-pipe-v2-tabs .hs-tab{padding:8px 12px;}
@media(max-width:850px){
  .hs-pipe-ref-snapshot-grid{grid-template-columns:1fr;}
  .hs-pipe-time-kpis{grid-template-columns:1fr 1fr;}
  .hs-pipe-v2-title-row h1{font-size:22px;}
}
@media(max-width:560px){.hs-pipe-time-kpis{grid-template-columns:1fr;}}
.hs-pipe-v2-title-row .hs-pipe-v2-title{display:flex;align-items:baseline;gap:7px;flex-wrap:wrap;font-size:20px;line-height:1.3;white-space:normal;overflow:visible;}
.hs-pipe-title-link{border:0;background:transparent;padding:0;margin:0;font:inherit;font-weight:700;color:var(--hs-accent);cursor:pointer;text-align:left;}
.hs-pipe-title-link:hover{text-decoration:underline;}
.hs-pipe-title-sep{color:var(--dsw-alias-label-secondary);font-weight:500;font-size:14px;}
.hs-pipe-v2-schedule-box{display:flex;align-items:center;gap:7px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-base);border-radius:10px;padding:6px 10px;cursor:pointer;color:var(--dsw-alias-label-primary);font:inherit;min-width:0;flex-wrap:wrap;}
.hs-pipe-v2-schedule-box:hover{border-color:color-mix(in srgb,var(--hs-accent) 35%,var(--dsw-alias-border-l1));}
.hs-pipe-v2-schedule-box strong{font-size:11.5px;font-weight:600;}
.hs-pipe-schedule-next{font-size:10.5px;color:var(--dsw-alias-label-secondary);}
.hs-pipe-v2-controls{justify-content:space-between;}
.hs-pipe-v2-stage-picker{flex:1 1 230px;}
.hs-pipe-v2-schedule-box{flex:1 1 230px;justify-content:center;}
.hs-pipe-v2-ball-picker{flex:0 0 auto;}
.hs-pipe-v2-controls{align-items:center;min-height:64px;}
.hs-pipe-v2-stage-picker{align-items:center;}
.hs-pipe-v2-stage-select.is-staged{font-weight:700;padding:8px 12px;height:36px;min-width:190px;}
.hs-pipe-v2-schedule-box{height:36px;padding:5px 11px;align-items:center;}
.hs-pipe-v2-ball-picker .hs-ball-seg{height:36px;align-items:center;}
.hs-pipe-v2-ball-picker .hs-ball-btn{height:30px;}
.hs-pipe-v2-lower .hs-pipe-v2-feed-head{border-bottom:1px solid var(--dsw-alias-border-l1);padding-bottom:8px;}
.hs-pipe-stage-history{display:flex;flex-direction:column;}
.hs-pipe-stage-history-row{display:flex;align-items:center;gap:9px;min-height:37px;border-bottom:1px solid var(--dsw-alias-border-l1);padding:5px 3px;cursor:pointer;color:var(--dsw-alias-label-primary);font:inherit;}
.hs-pipe-stage-history-row:hover{background:color-mix(in srgb,var(--hs-accent) 3.5%,transparent);}
.hs-pipe-stage-history-row:last-child{border-bottom:0;}
.hs-pipe-stage-history-time{font-size:11px;color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums;white-space:nowrap;min-width:120px;}
.hs-pipe-stage-history-sep{color:var(--dsw-alias-border-l2);}
.hs-pipe-stage-history-label{font-size:12px;font-weight:650;white-space:nowrap;}
.hs-pipe-stage-history-note{font-size:10.5px;color:var(--dsw-alias-label-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:280px;}
.hs-pipe-stage-history-del{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border:0;background:transparent;color:var(--dsw-alias-label-secondary);border-radius:6px;cursor:pointer;opacity:.55;}
.hs-pipe-stage-history-row:hover .hs-pipe-stage-history-del{opacity:1;}
.hs-pipe-stage-history-del:hover{color:#dc2626;background:#fef2f2;}
.hs-pipe-v2-time-card .hs-pipe-v2-card-head:empty{display:none;}
.hs-pipe-v2 .hs-pipe-v2-shell{max-width:1340px;}
.hs-pipe-v2-with-aside{width:100%;margin-top:0;align-items:flex-start;}
.hs-pipe-v2-with-aside .hs-detail-main{min-width:0;flex:1 1 auto;}
.hs-pipe-v2-with-aside .hs-detail-aside{position:sticky;top:14px;}
.hs-pipe-time-inline{border:0;border-bottom:1px solid var(--dsw-alias-border-l1);border-radius:0;box-shadow:none;background:transparent;padding:0 0 14px;margin:0 0 12px;}
.hs-pipe-v2-lower .hs-pipe-v2-main{padding-left:12px;padding-right:12px;}
.hs-pipe-v2-lower .hs-pipe-v2-feed-head{padding:0 0 8px;}
.hs-pipe-stage-history-row{padding-left:0;padding-right:0;}
.hs-pipe-stage-history-dot{width:7px;height:7px;border-radius:50%;display:inline-block;flex:0 0 auto;margin-right:2px;box-shadow:0 0 0 3px color-mix(in srgb,currentColor 8%,transparent);}
.hs-pipe-v2-controls{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:12px;}
.hs-pipe-v2-controls .hs-pipe-v2-stage-picker{justify-self:start;min-width:0;flex:initial;}
.hs-pipe-v2-controls .hs-pipe-v2-schedule-box{justify-self:center;flex:initial;}
.hs-pipe-v2-controls .hs-pipe-v2-ball-picker{justify-self:end;flex:initial;}
.hs-pipe-v2-stage-select{display:inline-flex;align-items:center;justify-content:space-between;gap:10px;height:38px;min-width:190px;cursor:pointer;font-family:inherit;font-size:13px;font-weight:700;}
.hs-pipe-stage-picker-groups{display:flex;flex-direction:column;gap:8px;max-height:48vh;overflow:auto;}
.hs-pipe-stage-picker-group{border:1px solid var(--dsw-alias-border-l1);border-radius:9px;padding:7px 8px;background:var(--dsw-alias-bg-base);}
.hs-pipe-stage-picker-group-head{display:flex;align-items:center;gap:5px;margin-bottom:5px;}
.hs-pipe-stage-picker-dot{width:6px;height:6px;border-radius:50%;display:inline-block;}
.hs-pipe-stage-picker-group-head strong{font-size:11.5px;font-weight:700;}
.hs-pipe-stage-picker-options{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:4px;}
.hs-pipe-stage-picker-option{border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);border-radius:7px;padding:5px 7px;font-size:11px;color:var(--dsw-alias-label-secondary);cursor:pointer;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.hs-pipe-stage-picker-option:hover,.hs-pipe-stage-picker-option.is-active{color:var(--hs-accent);border-color:color-mix(in srgb,var(--hs-accent) 36%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--hs-accent) 7%,var(--dsw-alias-bg-layer-1));font-weight:650;}
@media(max-width:900px){.hs-pipe-v2-controls{grid-template-columns:1fr;justify-items:stretch;}.hs-pipe-v2-controls .hs-pipe-v2-schedule-box{justify-self:stretch;justify-content:center;}.hs-pipe-v2-controls .hs-pipe-v2-ball-picker{justify-self:start;}}
.hs-pipe-time-kpi.is-clickable{font:inherit;text-align:left;color:var(--dsw-alias-label-primary);cursor:pointer;transition:border-color .12s,background .12s;}
.hs-pipe-time-kpi.is-clickable:hover{border-color:color-mix(in srgb,var(--hs-accent) 35%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--hs-accent) 4%,var(--dsw-alias-bg-base));}
.hs-pipe-time-kpi.is-clickable:focus-visible{outline:2px solid color-mix(in srgb,var(--hs-accent) 45%,transparent);outline-offset:1px;}
.hs-pipe-all-reminders-wrap{display:flex;justify-content:flex-end;margin-top:6px;}
.hs-pipe-all-reminders{border:0;background:transparent;padding:0;color:var(--hs-accent);font-size:10.5px;cursor:pointer;}
.hs-pipe-all-reminders:hover{text-decoration:underline;}
.hs-company-history-layer{position:fixed;inset:0;z-index:120;}
.hs-company-archive-section .hs-prose{font-size:13.5px;line-height:1.8;color:var(--dsw-alias-label-primary);}
.hs-company-archive-section .hs-prose p{margin:0 0 11px;}
.hs-company-archive-section .hs-prose blockquote{margin:0 0 15px;padding:14px 16px;border:1px solid var(--dsw-alias-border-l1);border-radius:13px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 2%,var(--dsw-alias-bg-layer-1));font-size:15px;font-weight:650;line-height:1.65;color:var(--dsw-alias-label-primary);}
.hs-company-archive-section .hs-prose blockquote p{margin:0;}
.hs-company-archive-section .hs-prose h1,.hs-company-archive-section .hs-prose h2,.hs-company-archive-section .hs-prose h3,.hs-company-archive-section .hs-prose h4{display:flex;align-items:center;gap:7px;font-size:13px;font-weight:650;color:var(--dsw-alias-label-secondary);margin:17px 0 8px;line-height:1.5;}
.hs-company-archive-section .hs-prose h1::before,.hs-company-archive-section .hs-prose h2::before,.hs-company-archive-section .hs-prose h3::before,.hs-company-archive-section .hs-prose h4::before{content:'';width:6px;height:6px;border-radius:50%;background:var(--sec-color,var(--hs-accent));box-shadow:0 0 0 3px color-mix(in srgb,var(--sec-color,var(--hs-accent)) 14%,transparent);flex:0 0 auto;}
.hs-company-archive-section .hs-prose .hs-md-section{margin:0 0 12px;}
.hs-company-archive-section .hs-prose .hs-md-section h4{margin-top:16px;}
.hs-company-archive-section .hs-prose .hs-md-section p{margin:0 0 10px;}
.hs-company-archive-section .hs-prose ul{margin:4px 0 12px;padding-left:19px;}
.hs-company-archive-section .hs-prose li{margin:4px 0;padding-left:2px;}
.hs-company-archive-section .hs-prose li::marker{color:color-mix(in srgb,var(--sec-color,var(--hs-accent)) 60%,var(--dsw-alias-label-secondary));}
.hs-company-archive-section .hs-prose hr{border:0;border-top:1px solid var(--dsw-alias-border-l1);margin:16px 0;}
.hs-md-tags{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 12px;}
.hs-md-tag{display:inline-flex;align-items:center;border:1px solid var(--dsw-alias-border-l1);background:color-mix(in srgb,var(--dsw-alias-label-primary) 3%,var(--dsw-alias-bg-layer-1));color:var(--dsw-alias-label-primary);border-radius:8px;padding:5px 10px;font-size:12px;font-weight:550;line-height:1.25;}

.hs-company-history-backdrop{position:absolute;inset:0;background:rgba(15,23,42,.38);}
.hs-company-history-drawer{position:absolute;inset:0 0 0 auto;width:min(700px,96vw);height:100%;display:flex;flex-direction:column;background:var(--dsw-alias-bg-base);box-shadow:-16px 0 48px rgba(15,23,42,.22);}
.hs-company-history-head{padding:16px 18px 0;border-bottom:1px solid var(--dsw-alias-border-l1);flex:0 0 auto;}
.hs-company-history-close{position:absolute;right:14px;top:14px;border:0;background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer;padding:5px;border-radius:7px;}
.hs-company-history-close:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 8%,transparent);}
.hs-company-history-count{border:1px solid color-mix(in srgb,var(--hs-accent) 30%,transparent);background:color-mix(in srgb,var(--hs-accent) 8%,transparent);color:var(--hs-accent);border-radius:999px;padding:1px 8px;font-size:11px;font-weight:650;}
.hs-company-history-filter{display:flex;gap:5px;overflow-x:auto;padding:12px 0 10px;}
.hs-company-history-tab{border:1px solid var(--dsw-alias-border-l1);background:color-mix(in srgb,var(--dsw-alias-label-primary) 3%,transparent);border-radius:8px;padding:6px 10px;font-size:12px;font-weight:600;color:var(--dsw-alias-label-secondary);white-space:nowrap;cursor:pointer;}
.hs-company-history-tab.is-active{background:var(--hs-accent);border-color:var(--hs-accent);color:#fff;}
.hs-company-history-body{flex:1;overflow:auto;padding:14px 18px 24px;display:flex;flex-direction:column;gap:10px;}
.hs-company-history-card{border:1px solid var(--dsw-alias-border-l1);border-radius:13px;background:var(--dsw-alias-bg-layer-1);padding:12px 13px;}
.hs-company-history-kind{border:1px solid;border-radius:7px;padding:2px 8px;font-size:11px;font-weight:650;}
.hs-company-history-summary{font-size:13px;font-weight:650;margin-top:6px;line-height:1.5;}
.hs-company-history-expand{border:1px solid var(--dsw-alias-border-l1);background:transparent;border-radius:8px;padding:5px 8px;margin-top:9px;font-size:11px;color:var(--dsw-alias-label-secondary);cursor:pointer;}
.hs-company-history-diff{display:flex;flex-direction:column;gap:8px;margin-top:8px;}
.hs-company-history-before,.hs-company-history-after{border:1px solid;border-radius:9px;padding:9px 10px;}
.hs-company-history-before{background:color-mix(in srgb,#dc2626 4%,var(--dsw-alias-bg-layer-1));border-color:color-mix(in srgb,#dc2626 22%,var(--dsw-alias-border-l1));}
.hs-company-history-after{background:color-mix(in srgb,#059669 4%,var(--dsw-alias-bg-layer-1));border-color:color-mix(in srgb,#059669 22%,var(--dsw-alias-border-l1));}
.hs-company-history-diff-title{font-size:11px;font-weight:700;margin-bottom:4px;color:#dc2626;}
.hs-company-history-after .hs-company-history-diff-title{color:#059669;}
.hs-company-history-diff-text{font-size:12px;line-height:1.55;white-space:pre-wrap;overflow-wrap:anywhere;color:var(--dsw-alias-label-secondary);max-height:240px;overflow:auto;}

/* Job archive */
.hs-job-archive-v2{display:block;padding-bottom:10px;}
.hs-job-archive-bar{margin-bottom:18px;}
.hs-job-archive-pill-count{display:inline-flex;align-items:center;justify-content:center;min-width:17px;height:17px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 7%,transparent);font-size:10px;font-weight:650;color:var(--dsw-alias-label-secondary);padding:0 5px;}
.hs-job-archive-pill.is-active{background:color-mix(in srgb,var(--hs-accent) 10%,transparent);}
.hs-job-archive-hint{padding-right:4px;white-space:nowrap;}
.hs-job-archive-group{scroll-margin-top:66px;margin-bottom:28px;}
.hs-job-archive-group-head{display:flex;align-items:center;gap:8px;margin:0 2px 10px;}
.hs-job-archive-group-bar{width:4px;height:20px;border-radius:999px;background:var(--group-color);display:inline-block;flex:0 0 auto;}
.hs-job-archive-group-head h3{margin:0;font-size:17px;line-height:1.25;letter-spacing:-.02em;color:var(--dsw-alias-label-primary);font-weight:720;}
.hs-job-archive-group-line{flex:1;height:1px;background:linear-gradient(90deg,color-mix(in srgb,var(--group-color) 28%,var(--dsw-alias-border-l1)),transparent);margin:0 4px;}
.hs-job-archive-group-count{font-size:11.5px;color:var(--dsw-alias-label-secondary);white-space:nowrap;}
.hs-job-archive-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(245px,1fr));gap:12px;align-items:stretch;}
.hs-job-archive-card{position:relative;display:flex;flex-direction:column;min-width:0;border:1px solid color-mix(in srgb,var(--sec-color) 22%,var(--dsw-alias-border-l1));border-radius:15px;background:linear-gradient(180deg,color-mix(in srgb,var(--sec-color) 7%,var(--dsw-alias-bg-layer-1)),var(--dsw-alias-bg-layer-1) 150px);box-shadow:0 2px 8px rgba(15,23,42,.035);cursor:pointer;overflow:hidden;scroll-margin-top:68px;transition:border-color .16s ease,box-shadow .16s ease,transform .16s ease;}
.hs-job-archive-card::before{content:'';position:absolute;left:0;top:14px;bottom:14px;width:3px;border-radius:0 999px 999px 0;background:var(--sec-color);opacity:.74;}
.hs-job-archive-card:hover{border-color:color-mix(in srgb,var(--sec-color) 48%,var(--dsw-alias-border-l1));box-shadow:0 6px 18px color-mix(in srgb,var(--sec-color) 11%,transparent);transform:translateY(-1px);}
.hs-job-archive-card:focus-visible{outline:2px solid color-mix(in srgb,var(--sec-color) 55%,transparent);outline-offset:2px;}
.hs-job-archive-card-head{display:flex;align-items:flex-start;gap:10px;padding:15px 16px 9px 18px;}
.hs-job-archive-card-icon{display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:10px;background:color-mix(in srgb,var(--sec-color) 13%,transparent);color:var(--sec-color);flex:0 0 auto;}
.hs-job-archive-card-heading{min-width:0;flex:1;}
.hs-job-archive-card-heading h4{margin:0;font-size:14px;font-weight:700;letter-spacing:-.01em;line-height:1.4;color:var(--dsw-alias-label-primary);}
.hs-job-archive-card-meta{display:block;margin-top:3px;font-size:10.5px;color:var(--dsw-alias-label-secondary);}
.hs-job-archive-card-edit{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:8px;color:var(--sec-color);background:color-mix(in srgb,var(--sec-color) 8%,transparent);opacity:.65;flex:0 0 auto;}
.hs-job-archive-card:hover .hs-job-archive-card-edit{opacity:1;}
.hs-job-archive-card-content{margin:0;padding:2px 16px 16px 18px;font-size:12.5px;line-height:1.68;color:var(--dsw-alias-label-primary);min-height:32px;max-height:330px;overflow:auto;flex:1;}
.hs-job-archive-card-content.is-original{max-height:480px;font-size:12.5px;line-height:1.72;}
.hs-job-archive-card-content h1,.hs-job-archive-card-content h2,.hs-job-archive-card-content h3,.hs-job-archive-card-content h4{margin-top:10px;margin-bottom:5px;}
.hs-job-archive-card-content h2:first-child,.hs-job-archive-card-content h3:first-child{margin-top:2px;}
.hs-job-archive-card-content p{margin:5px 0;}
.hs-job-archive-card-content blockquote{border-left:3px solid var(--sec-color);background:color-mix(in srgb,var(--sec-color) 7%,transparent);padding:7px 10px;border-radius:0 8px 8px 0;margin:7px 0;}
.hs-job-archive-card-empty{display:flex;align-items:center;gap:7px;margin:0 16px 16px 18px;padding:11px 12px;border:1px dashed color-mix(in srgb,var(--sec-color) 30%,var(--dsw-alias-border-l1));border-radius:10px;font-size:12px;color:var(--dsw-alias-label-secondary);background:color-mix(in srgb,var(--sec-color) 2%,transparent);}
.hs-job-archive-card-empty svg{color:var(--sec-color);}
.hs-job-archive-edit-preview{padding:12px 14px;border:1px solid color-mix(in srgb,var(--sec-color) 22%,var(--dsw-alias-border-l1));border-radius:11px;background:color-mix(in srgb,var(--sec-color) 4%,var(--dsw-alias-bg-layer-1));max-height:460px;overflow:auto;font-size:12.5px;line-height:1.65;}
@media (max-width: 720px){.hs-job-archive-hint{display:none;}.hs-job-archive-grid{grid-template-columns:1fr;}.hs-job-archive-group{margin-bottom:22px;}}

/* Job archive dossier */
.hs-job-archive-toc-label{font-size:11px;font-weight:650;color:var(--dsw-alias-label-secondary);padding:0 2px;white-space:nowrap;letter-spacing:.02em;}
.hs-job-dossier{display:flex;flex-direction:column;gap:30px;margin-top:2px;}
.hs-job-dossier-group{scroll-margin-top:64px;}
.hs-job-dossier-group-head{display:flex;align-items:center;gap:8px;margin:0 2px 6px;}
.hs-job-dossier-group-mark{width:3px;height:17px;border-radius:999px;background:var(--group-color);flex:0 0 auto;}
.hs-job-dossier-group-head h3{margin:0;font-size:15px;line-height:1.35;letter-spacing:-.01em;font-weight:700;color:var(--dsw-alias-label-primary);}
.hs-job-dossier-group-line{flex:1;height:1px;background:linear-gradient(90deg,var(--dsw-alias-border-l1),transparent);margin:0 3px;}
.hs-job-dossier-group-count{font-size:11px;color:var(--dsw-alias-label-secondary);white-space:nowrap;}
.hs-job-dossier-list{border-top:1px solid var(--dsw-alias-border-l1);}
.hs-job-dossier-row{display:grid;grid-template-columns:190px minmax(0,1fr);gap:18px;align-items:start;position:relative;padding:15px 6px 16px;border-bottom:1px solid var(--dsw-alias-border-l1);cursor:pointer;border-radius:10px;transition:background .15s ease;}
.hs-job-dossier-row:hover{background:color-mix(in srgb,var(--group-color) 4%,transparent);}
.hs-job-dossier-row:focus-visible{outline:2px solid color-mix(in srgb,var(--group-color) 38%,transparent);outline-offset:-2px;}
.hs-job-dossier-label{display:flex;align-items:flex-start;gap:9px;min-width:0;padding-left:2px;}
.hs-job-dossier-icon{display:inline-flex;align-items:center;justify-content:center;width:29px;height:29px;border-radius:8px;background:color-mix(in srgb,var(--group-color) 9%,transparent);color:var(--group-color);flex:0 0 auto;margin-top:-1px;}
.hs-job-dossier-label-text{min-width:0;}
.hs-job-dossier-label h4{margin:0;font-size:13px;line-height:1.5;font-weight:650;color:var(--dsw-alias-label-primary);letter-spacing:-.005em;}
.hs-job-dossier-meta{display:block;margin-top:3px;font-size:10.5px;line-height:1.4;color:var(--dsw-alias-label-secondary);}
.hs-job-dossier-body{min-width:0;position:relative;padding-right:2px;}
.hs-job-dossier-content{margin:0;font-size:12.5px;line-height:1.7;color:var(--dsw-alias-label-primary);max-height:330px;overflow:auto;padding-right:30px;}
.hs-job-dossier-content.is-original{max-height:500px;}
.hs-job-dossier-content h1,.hs-job-dossier-content h2,.hs-job-dossier-content h3,.hs-job-dossier-content h4{margin:10px 0 4px;color:var(--dsw-alias-label-primary);}
.hs-job-dossier-content h2:first-child,.hs-job-dossier-content h3:first-child,.hs-job-dossier-content h4:first-child{margin-top:0;}
.hs-job-dossier-content p{margin:5px 0;}
.hs-job-dossier-content blockquote{margin:8px 0;padding:6px 10px;border-left:2px solid var(--group-color);background:color-mix(in srgb,var(--group-color) 5%,transparent);border-radius:0 6px 6px 0;}
.hs-job-dossier-empty{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--dsw-alias-label-secondary);padding:5px 0 3px 0;}
.hs-job-dossier-empty svg{color:var(--group-color);opacity:.8;}
.hs-job-dossier-edit{position:absolute;right:0;top:0;display:inline-flex;align-items:center;gap:3px;font-size:10.5px;color:var(--group-color);opacity:0;transition:opacity .15s ease;pointer-events:none;white-space:nowrap;}
.hs-job-dossier-row:hover .hs-job-dossier-edit,.hs-job-dossier-row:focus-visible .hs-job-dossier-edit{opacity:.85;}
@media (max-width: 720px){
  .hs-job-archive-toc-label{display:none;}
  .hs-job-dossier{gap:24px;}
  .hs-job-dossier-row{grid-template-columns:1fr;gap:8px;padding:13px 4px 14px;}
  .hs-job-dossier-label{padding-left:0;}
  .hs-job-dossier-content{max-height:none;padding-right:0;}
}

/* Job archive dossier refinements */
.hs-job-dossier-row{display:block;padding:15px 6px 18px;}
.hs-job-dossier-label{display:flex;align-items:center;gap:8px;min-width:0;padding-left:2px;}
.hs-job-dossier-icon{width:28px;height:28px;border-radius:8px;margin-top:0;}
.hs-job-dossier-label h4{font-size:13.5px;}
.hs-job-dossier-body{margin-top:9px;padding-left:37px;min-width:0;}
.hs-job-dossier-content{max-height:360px;padding-right:0;}
.hs-job-dossier-content.is-original{max-height:540px;}
.hs-job-dossier-edit{top:16px;right:6px;opacity:0;padding:3px;border-radius:6px;}
.hs-job-dossier-row:hover .hs-job-dossier-edit,.hs-job-dossier-row:focus-visible .hs-job-dossier-edit{opacity:.85;background:color-mix(in srgb,var(--group-color) 10%,transparent);}
.hs-job-dossier-empty{width:26px;height:26px;padding:0;justify-content:center;border-radius:7px;color:var(--dsw-alias-label-secondary);}
.hs-job-dossier-empty:hover{background:color-mix(in srgb,var(--group-color) 8%,transparent);color:var(--group-color);}
@media (max-width: 720px){
  .hs-job-dossier-row{padding:13px 4px 15px;}
  .hs-job-dossier-body{padding-left:36px;margin-top:7px;}
  .hs-job-dossier-content{max-height:none;}
}

/* Job archive editor */
.hs-job-editor-modal-body{padding-top:14px;}
.hs-job-editor{display:flex;flex-direction:column;gap:10px;}
.hs-job-editor-top{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:30px;}
.hs-job-editor-tabs{display:inline-flex;align-items:center;gap:2px;border:1px solid var(--dsw-alias-border-l1);background:color-mix(in srgb,var(--dsw-alias-label-primary) 3%,transparent);border-radius:9px;padding:2px;}
.hs-job-editor-tab{border:0;background:transparent;border-radius:7px;padding:5px 13px;font-size:12px;font-weight:600;color:var(--dsw-alias-label-secondary);cursor:pointer;}
.hs-job-editor-tab:hover{color:var(--dsw-alias-label-primary);}
.hs-job-editor-tab.is-active{background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);box-shadow:0 1px 3px rgba(15,23,42,.08);}
.hs-job-editor-tools{display:flex;align-items:center;gap:2px;flex-wrap:wrap;}
.hs-job-editor-tool{border:0;background:transparent;border-radius:7px;padding:5px 8px;font-size:11px;font-weight:550;color:var(--dsw-alias-label-secondary);cursor:pointer;}
.hs-job-editor-tool:hover{background:color-mix(in srgb,var(--group-color) 8%,transparent);color:var(--group-color);}
.hs-job-editor-pane{border:1px solid var(--dsw-alias-border-l1);border-radius:12px;overflow:hidden;background:var(--dsw-alias-bg-base);}
.hs-job-editor-textarea{display:block;width:100%;min-height:380px;max-height:55vh;border:0!important;border-radius:0!important;outline:none!important;resize:vertical;padding:16px 18px;font-size:13.5px;line-height:1.75;background:transparent;color:var(--dsw-alias-label-primary);}
.hs-job-editor-preview{border:1px solid var(--dsw-alias-border-l1);border-radius:12px;padding:18px 22px;min-height:380px;max-height:55vh;overflow:auto;background:var(--dsw-alias-bg-base);font-size:13.5px;line-height:1.75;}
.hs-job-editor-preview blockquote{margin:8px 0;padding:7px 11px;border-left:2px solid var(--group-color);background:color-mix(in srgb,var(--group-color) 5%,transparent);border-radius:0 6px 6px 0;}
.hs-job-editor-empty{display:flex;align-items:center;justify-content:center;min-height:300px;color:var(--dsw-alias-label-secondary);opacity:.5;}
@media (max-width: 640px){.hs-job-editor-top{align-items:flex-start;flex-direction:column;}.hs-job-editor-textarea{min-height:280px;}.hs-job-editor-preview{min-height:280px;}}

/* Job dossier without icons */
.hs-job-dossier-body{padding-left:0;margin-top:8px;}
.hs-job-dossier-label{padding-left:0;}
.hs-job-dossier-label h4{font-size:13.5px;font-weight:700;}
.hs-job-dossier-empty{display:inline-flex;align-items:center;min-height:20px;padding:0;color:var(--dsw-alias-label-secondary);opacity:.7;}

/* Equalize job dossier left edge with directory and group heading */
.hs-job-dossier-group-head{margin-left:2px;margin-right:2px;}
.hs-job-dossier-row{padding-left:2px;padding-right:2px;}
.hs-job-dossier-row.is-titleless{padding-top:4px;}
.hs-job-dossier-row.is-titleless .hs-job-dossier-body{margin-top:0;}
.hs-job-dossier-body{padding-left:0;}

/* Job archive: mirror the company archive section rhythm */
.hs-job-archive-bar{margin-bottom:12px;}
.hs-job-dossier{gap:14px;}
.hs-job-dossier-group{border:1px solid var(--dsw-alias-border-l1);border-radius:16px;background:var(--dsw-alias-bg-layer-1);box-shadow:0 1px 2px rgba(15,23,42,.03);overflow:hidden;scroll-margin-top:64px;margin-bottom:0;}
.hs-job-dossier-group-head{margin:0;padding:16px 20px 6px;gap:9px;}
.hs-job-dossier-group-mark{width:5px;height:24px;}
.hs-job-dossier-group-head h3{font-size:16px;font-weight:700;letter-spacing:-.01em;}
.hs-job-dossier-group-line{display:none;}
.hs-job-dossier-list{border-top:0;}
.hs-job-dossier-row{padding:13px 20px 16px;border-bottom:1px solid var(--dsw-alias-border-l1);border-radius:0;}
.hs-job-dossier-row:last-child{border-bottom:0;}
.hs-job-dossier-row:hover{background:color-mix(in srgb,var(--group-color) 2.5%,transparent);}
.hs-job-dossier-row.is-titleless{padding-top:6px;}
.hs-job-dossier-label{padding-left:0;gap:0;}
.hs-job-dossier-label h4{font-size:14px;font-weight:650;line-height:1.5;}
.hs-job-dossier-body{padding-left:0;margin-top:8px;padding-right:0;}
.hs-job-dossier-row.is-titleless .hs-job-dossier-body{margin-top:0;}
.hs-job-dossier-content{font-size:13.5px;line-height:1.8;padding-right:0;max-height:420px;}
.hs-job-dossier-content.is-original{max-height:560px;}
.hs-job-dossier-content p{margin:0 0 11px;}
.hs-job-dossier-content h1,.hs-job-dossier-content h2,.hs-job-dossier-content h3,.hs-job-dossier-content h4{display:flex;align-items:center;gap:7px;font-size:13px;font-weight:650;color:var(--dsw-alias-label-secondary);margin:17px 0 8px;line-height:1.5;}
.hs-job-dossier-content h1::before,.hs-job-dossier-content h2::before,.hs-job-dossier-content h3::before,.hs-job-dossier-content h4::before{content:'';width:6px;height:6px;border-radius:50%;background:var(--group-color);box-shadow:0 0 0 3px color-mix(in srgb,var(--group-color) 14%,transparent);flex:0 0 auto;}
.hs-job-dossier-content blockquote{margin:0 0 15px;padding:14px 16px;border:1px solid var(--dsw-alias-border-l1);border-radius:13px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 2%,var(--dsw-alias-bg-layer-1));font-size:15px;font-weight:650;line-height:1.65;color:var(--dsw-alias-label-primary);}
.hs-job-dossier-content blockquote p{margin:0;}
.hs-job-dossier-row:hover .hs-job-dossier-edit,.hs-job-dossier-row:focus-visible .hs-job-dossier-edit{opacity:0;}
.hs-job-dossier-empty{opacity:.45;margin:0;}
@media (max-width:720px){.hs-job-dossier-group-head{padding:14px 16px 6px;}.hs-job-dossier-row{padding:12px 16px 14px;}}

/* Job sourcing */
.hs-sourcing{display:flex;flex-direction:column;gap:10px;}
.hs-sourcing-head{display:flex;align-items:center;gap:8px;}
.hs-sourcing-head-title{display:flex;align-items:center;gap:6px;font-size:15px;font-weight:700;letter-spacing:-.01em;}
.hs-sourcing-count{display:inline-flex;align-items:center;justify-content:center;min-width:19px;height:19px;padding:0 6px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 7%,transparent);font-size:11px;font-weight:650;color:var(--dsw-alias-label-secondary);}
.hs-sourcing-list{border:1px solid var(--dsw-alias-border-l1);border-radius:14px;background:var(--dsw-alias-bg-layer-1);overflow:hidden;}
.hs-sourcing-row{display:grid;grid-template-columns:minmax(170px,1.5fr) minmax(70px,.5fr) auto 28px;align-items:center;gap:12px;padding:12px 14px;border-top:1px solid var(--dsw-alias-border-l1);}
.hs-sourcing-row:first-child{border-top:0;}
.hs-sourcing-row:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 2%,transparent);}
.hs-sourcing-person{display:flex;flex-direction:column;align-items:flex-start;gap:2px;min-width:0;border:0;background:transparent;padding:0;text-align:left;cursor:pointer;color:inherit;}
.hs-sourcing-name{font-size:13.5px;font-weight:650;line-height:1.35;}
.hs-sourcing-person:hover .hs-sourcing-name{color:var(--hs-accent);}
.hs-sourcing-sub{font-size:11.5px;line-height:1.45;color:var(--dsw-alias-label-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;}
.hs-sourcing-facts{display:flex;align-items:center;gap:5px;min-width:0;font-size:11.5px;color:var(--dsw-alias-label-secondary);}
.hs-sourcing-city{white-space:nowrap;}
.hs-sourcing-state{display:flex;align-items:center;justify-content:flex-end;white-space:nowrap;}
.hs-sourcing-remove{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border:0;border-radius:7px;background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer;}
.hs-sourcing-remove:hover{color:#dc2626;background:color-mix(in srgb,#dc2626 8%,transparent);}
.hs-sourcing-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;min-height:160px;padding:24px;border:1px dashed var(--dsw-alias-border-l1);border-radius:14px;font-size:12.5px;color:var(--dsw-alias-label-secondary);text-align:center;}
.hs-sourcing-empty span{font-size:11px;opacity:.75;}
@media (max-width:640px){.hs-sourcing-row{grid-template-columns:minmax(140px,1fr) auto 28px;}.hs-sourcing-facts{display:none;}.hs-sourcing-head{flex-wrap:wrap;}.hs-sourcing-head .hs-spacer{display:none;}}

/* Sourcing follow-up and notes */
.hs-sourcing-filters{display:flex;align-items:center;gap:3px;flex-wrap:wrap;margin:1px 0 2px;}
.hs-sourcing-filter-btn{display:inline-flex;align-items:center;gap:4px;border:0;border-radius:8px;background:transparent;padding:5px 9px;font-size:11.5px;font-weight:600;color:var(--dsw-alias-label-secondary);cursor:pointer;white-space:nowrap;}
.hs-sourcing-filter-btn:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 5%,transparent);color:var(--dsw-alias-label-primary);}
.hs-sourcing-filter-btn.is-active{background:color-mix(in srgb,var(--hs-accent) 10%,transparent);color:var(--hs-accent);}
.hs-sourcing-filter-count{display:inline-flex;align-items:center;justify-content:center;min-width:15px;height:15px;padding:0 4px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent);font-size:9.5px;font-weight:650;color:var(--dsw-alias-label-secondary);}
.hs-sourcing-filter-btn.is-active .hs-sourcing-filter-count{background:color-mix(in srgb,var(--hs-accent) 12%,transparent);color:var(--hs-accent);}
.hs-sourcing-row{grid-template-columns:minmax(170px,1.25fr) minmax(190px,1fr) auto;gap:16px;padding:12px 14px;}
.hs-sourcing-status-cell{display:flex;flex-direction:column;align-items:flex-start;gap:5px;min-width:0;}
.hs-sourcing-status-line{display:flex;align-items:center;gap:5px;min-width:0;}
.hs-sourcing-status-dot{width:6px;height:6px;border-radius:50%;flex:0 0 auto;}
.hs-sourcing-status-select{height:26px;min-width:98px;padding:2px 7px;font-size:11px;border-radius:7px;}
.hs-sourcing-contact-meta{display:flex;flex-wrap:wrap;align-items:center;gap:3px 10px;font-size:10.5px;line-height:1.45;color:var(--dsw-alias-label-secondary);}
.hs-sourcing-contact-meta .is-empty{opacity:.58;}
.hs-sourcing-contact-meta .is-overdue{color:#dc2626;font-weight:650;}
.hs-sourcing-linkbtn{border:0;background:transparent;padding:0;font-size:10.5px;line-height:1.45;color:var(--hs-accent);cursor:pointer;text-align:left;}
.hs-sourcing-linkbtn:hover{text-decoration:underline;}
.hs-sourcing-actions{display:flex;align-items:center;justify-content:flex-end;flex-wrap:wrap;gap:5px;}
.hs-sourcing-actions .hs-btn{font-size:11px;white-space:nowrap;}
.hs-sourcing-contact{display:flex;flex-direction:column;gap:10px;}
.hs-sourcing-contact-form{display:grid;grid-template-columns:1fr 1fr;gap:10px 12px;}
.hs-sourcing-contact-form .hs-field{min-width:0;}
.hs-sourcing-contact-form .is-wide{grid-column:1 / -1;}
.hs-sourcing-notes-head{display:flex;align-items:center;gap:6px;margin-top:3px;padding-top:10px;border-top:1px solid var(--dsw-alias-border-l1);font-size:12.5px;}
.hs-sourcing-notes{display:flex;flex-direction:column;gap:0;border:1px solid var(--dsw-alias-border-l1);border-radius:11px;overflow:hidden;background:var(--dsw-alias-bg-layer-1);max-height:240px;overflow:auto;}
.hs-sourcing-note{padding:10px 12px;border-top:1px solid var(--dsw-alias-border-l1);}
.hs-sourcing-note:first-child{border-top:0;}
.hs-sourcing-note-head{display:flex;align-items:center;gap:7px;font-size:10.5px;color:var(--dsw-alias-label-secondary);}
.hs-sourcing-note-head strong{font-weight:600;}
.hs-sourcing-note-channel{padding:1px 6px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 5%,transparent);}
.hs-sourcing-note-body{margin-top:4px;font-size:12.5px;line-height:1.6;white-space:pre-wrap;overflow-wrap:anywhere;color:var(--dsw-alias-label-primary);}
.hs-sourcing-notes-empty{padding:16px;min-height:60px;border:0;}
@media (max-width:760px){.hs-sourcing-row{grid-template-columns:1fr;gap:9px;}.hs-sourcing-actions{justify-content:flex-start;}.hs-sourcing-contact-form{grid-template-columns:1fr;}.hs-sourcing-contact-form .is-wide{grid-column:auto;}}

/* Sourcing row alignment fixes */
.hs-sourcing-row{grid-template-columns:minmax(180px,1.25fr) 180px auto;}
.hs-sourcing-status-cell{width:180px;max-width:100%;}
.hs-sourcing-status-select{width:auto;min-width:98px;height:28px;flex:0 0 auto;padding:3px 9px;font-size:11.5px;line-height:1.2;}
.hs-sourcing-contact-meta{gap:2px 8px;}
@media (max-width:760px){.hs-sourcing-row{grid-template-columns:1fr;}.hs-sourcing-status-cell{width:100%;}}

/* Sourcing status only */
.hs-sourcing-row{grid-template-columns:minmax(180px,1.25fr) auto auto;}
.hs-sourcing-status-cell{width:auto;min-width:120px;}
.hs-sourcing-status-cell .hs-sourcing-linkbtn{margin-top:1px;}

/* Sourcing row: center status column and align typography */
.hs-sourcing-row{grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);column-gap:16px;align-items:center;}
.hs-sourcing-status-cell{width:auto;min-width:120px;align-items:center;justify-content:center;text-align:center;gap:4px;}
.hs-sourcing-status-line{justify-content:center;align-items:center;}
.hs-sourcing-status-select{height:28px;min-width:104px;padding:3px 10px;font-size:13px;font-weight:500;line-height:1.4;color:var(--dsw-alias-label-primary);}
.hs-sourcing-status-cell .hs-sourcing-linkbtn{text-align:center;}
.hs-sourcing-actions{justify-self:end;justify-content:flex-end;}
@media (max-width:760px){.hs-sourcing-row{grid-template-columns:1fr;}.hs-sourcing-status-cell{align-items:flex-start;justify-content:flex-start;text-align:left;}.hs-sourcing-status-line{justify-content:flex-start;}.hs-sourcing-status-cell .hs-sourcing-linkbtn{text-align:left;}.hs-sourcing-actions{justify-self:start;justify-content:flex-start;}}

/* Sourcing status selector styled as the same pill control as nearby buttons */
.hs-sourcing-status-select.hs-sourcing-status-select{width:auto;height:28px;min-width:104px;padding:0 30px 0 13px;border:1px solid var(--dsw-alias-border-l2);border-radius:999px;background-color:transparent;background-image:linear-gradient(45deg,transparent 50%,var(--dsw-alias-label-secondary) 50%),linear-gradient(135deg,var(--dsw-alias-label-secondary) 50%,transparent 50%);background-repeat:no-repeat;background-position:calc(100% - 16px) 12px,calc(100% - 11px) 12px;background-size:5px 5px,5px 5px;font-family:inherit;font-size:13px;font-weight:600;line-height:1.4;color:var(--dsw-alias-label-primary);cursor:pointer;appearance:none;-webkit-appearance:none;}
.hs-sourcing-status-select.hs-sourcing-status-select:hover{background-color:color-mix(in srgb,var(--dsw-alias-label-primary) 5%,transparent);}
.hs-sourcing-status-select.hs-sourcing-status-select:focus-visible{outline:none;border-color:var(--hs-accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--hs-accent) 18%,transparent);}
.hs-sourcing-status-select.hs-sourcing-status-select:disabled{opacity:.5;cursor:default;}

/* Company jobs tab */
.hs-company-jobs{display:flex;flex-direction:column;gap:11px;}
.hs-company-jobs-head{display:flex;align-items:center;gap:8px;flex-wrap:wrap;}
.hs-company-jobs-title{display:flex;align-items:center;gap:6px;font-size:15px;font-weight:700;letter-spacing:-.01em;}
.hs-company-jobs-count{display:inline-flex;align-items:center;justify-content:center;min-width:19px;height:19px;padding:0 6px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 7%,transparent);font-size:11px;font-weight:650;color:var(--dsw-alias-label-secondary);}
.hs-company-jobs-filters{display:flex;align-items:center;gap:3px;flex-wrap:wrap;}
.hs-company-jobs-filter{display:inline-flex;align-items:center;gap:4px;border:0;border-radius:8px;background:transparent;padding:5px 9px;font-size:11.5px;font-weight:600;color:var(--dsw-alias-label-secondary);cursor:pointer;white-space:nowrap;}
.hs-company-jobs-filter:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 5%,transparent);color:var(--dsw-alias-label-primary);}
.hs-company-jobs-filter.is-active{background:color-mix(in srgb,var(--hs-accent) 10%,transparent);color:var(--hs-accent);}
.hs-company-jobs-filter-count{display:inline-flex;align-items:center;justify-content:center;min-width:15px;height:15px;padding:0 4px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent);font-size:9.5px;font-weight:650;color:var(--dsw-alias-label-secondary);}
.hs-company-jobs-filter.is-active .hs-company-jobs-filter-count{background:color-mix(in srgb,var(--hs-accent) 12%,transparent);color:var(--hs-accent);}
.hs-company-jobs-list{border:1px solid var(--dsw-alias-border-l1);border-radius:14px;background:var(--dsw-alias-bg-layer-1);overflow:hidden;}
.hs-company-job-row{display:grid;grid-template-columns:minmax(180px,1.5fr) auto auto 18px;align-items:center;gap:16px;padding:14px 16px;border-top:1px solid var(--dsw-alias-border-l1);cursor:pointer;}
.hs-company-job-row:first-child{border-top:0;}
.hs-company-job-row:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 2%,transparent);}
.hs-company-job-main{min-width:0;}
.hs-company-job-title-line{display:flex;align-items:center;gap:7px;flex-wrap:wrap;min-width:0;}
.hs-company-job-title-line h4{margin:0;font-size:14px;font-weight:650;line-height:1.4;letter-spacing:-.005em;color:var(--dsw-alias-label-primary);}
.hs-company-job-status,.hs-company-job-urgency{display:inline-flex;align-items:center;height:20px;padding:0 7px;border-radius:999px;font-size:10.5px;font-weight:600;white-space:nowrap;}
.hs-company-job-status.is-open{color:#15803d;background:rgba(22,163,74,.10);}
.hs-company-job-status.is-paused{color:#b45309;background:rgba(217,119,6,.11);}
.hs-company-job-status.is-closed,.hs-company-job-status.is-other{color:var(--dsw-alias-label-secondary);background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent);}
.hs-company-job-urgency.is-高{color:#b45309;background:rgba(217,119,6,.10);}
.hs-company-job-urgency.is-中{color:#0369a1;background:rgba(2,132,199,.09);}
.hs-company-job-urgency.is-低{color:var(--dsw-alias-label-secondary);background:color-mix(in srgb,var(--dsw-alias-label-primary) 5%,transparent);}
.hs-company-job-meta{display:flex;align-items:center;gap:6px 10px;flex-wrap:wrap;margin-top:6px;font-size:11.5px;line-height:1.5;color:var(--dsw-alias-label-secondary);}
.hs-company-job-progress{display:flex;align-items:center;gap:10px;font-size:11px;color:var(--dsw-alias-label-secondary);white-space:nowrap;}
.hs-company-job-progress strong{font-weight:650;color:var(--dsw-alias-label-primary);font-variant-numeric:tabular-nums;}
.hs-company-job-updated{font-size:10.5px;color:var(--dsw-alias-label-secondary);white-space:nowrap;}
.hs-company-job-row > svg{color:var(--dsw-alias-label-secondary);opacity:.65;}
.hs-company-job-row:hover > svg{opacity:1;color:var(--hs-accent);}
.hs-company-jobs-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;min-height:170px;padding:24px;border:1px dashed var(--dsw-alias-border-l1);border-radius:14px;font-size:12.5px;color:var(--dsw-alias-label-secondary);text-align:center;}
.hs-company-jobs-empty-title{font-size:14px;font-weight:650;color:var(--dsw-alias-label-primary);}
@media (max-width:760px){.hs-company-job-row{grid-template-columns:1fr 18px;gap:9px;}.hs-company-job-progress,.hs-company-job-updated{grid-column:1 / -1;}.hs-company-job-row > svg{grid-column:2;grid-row:1;}.hs-company-jobs-filters{width:100%;}}

/* Pipeline list */
.hs-pipe-list{display:flex;flex-direction:column;gap:10px;}
.hs-pipe-list-toolbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;}
.hs-pipe-stage-filter{display:flex;align-items:center;gap:2px;flex-wrap:wrap;}
.hs-pipe-stage-filter-btn{display:inline-flex;align-items:center;gap:5px;border:0;border-radius:8px;background:transparent;padding:5px 8px;font-size:11.5px;font-weight:600;color:var(--dsw-alias-label-secondary);cursor:pointer;white-space:nowrap;}
.hs-pipe-stage-filter-btn:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 5%,transparent);color:var(--dsw-alias-label-primary);}
.hs-pipe-stage-filter-btn.is-active{background:color-mix(in srgb,var(--hs-accent) 10%,transparent);color:var(--hs-accent);}
.hs-pipe-stage-filter-dot{width:6px;height:6px;border-radius:50%;flex:0 0 auto;}
.hs-pipe-stage-filter-count{display:inline-flex;align-items:center;justify-content:center;min-width:15px;height:15px;padding:0 4px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent);font-size:9.5px;font-weight:650;color:var(--dsw-alias-label-secondary);}
.hs-pipe-stage-filter-btn.is-active .hs-pipe-stage-filter-count{background:color-mix(in srgb,var(--hs-accent) 12%,transparent);color:var(--hs-accent);}
.hs-pipe-list .hs-pipe-list-search{width:144px;height:30px;padding:0 10px;font-size:12px;border-radius:8px;}
.hs-pipe-list .hs-pipe-list-sort{width:auto;min-width:110px;height:30px;padding:0 24px 0 10px;font-size:11.5px;border-radius:8px;}
.hs-pipe-list-rows{border:1px solid var(--dsw-alias-border-l1);border-radius:14px;background:var(--dsw-alias-bg-layer-1);overflow:hidden;}
.hs-pipe-list-row{display:grid;grid-template-columns:minmax(180px,1.35fr) auto minmax(110px,.55fr) minmax(160px,.9fr) 16px;align-items:center;gap:14px;padding:13px 16px;border-top:1px solid var(--dsw-alias-border-l1);cursor:pointer;}
.hs-pipe-list-row:first-child{border-top:0;}
.hs-pipe-list-row:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 2%,transparent);}
.hs-pipe-list-row.is-attention{box-shadow:inset 3px 0 0 #d97706;}
.hs-pipe-list-person{display:flex;flex-direction:column;align-items:flex-start;gap:3px;min-width:0;}
.hs-pipe-list-name{font-size:13.5px;font-weight:650;line-height:1.35;color:var(--dsw-alias-label-primary);}
.hs-pipe-list-sub{font-size:11.5px;line-height:1.45;color:var(--dsw-alias-label-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;}
.hs-pipe-list-chips{display:flex;align-items:center;gap:4px;flex-wrap:wrap;margin-top:1px;}
.hs-pipe-list-stage{display:flex;flex-direction:column;align-items:flex-start;gap:3px;min-width:0;}
.hs-pipe-stage-badge{display:inline-flex;align-items:center;height:22px;padding:0 8px;border-radius:999px;background:color-mix(in srgb,var(--stage-color) 11%,transparent);color:var(--stage-color);font-size:11px;font-weight:650;line-height:1.2;white-space:nowrap;}
.hs-pipe-substage{font-size:10.5px;color:var(--dsw-alias-label-secondary);white-space:nowrap;}
.hs-pipe-list-status{display:flex;flex-direction:column;align-items:flex-start;gap:3px;font-size:10.5px;line-height:1.45;color:var(--dsw-alias-label-secondary);}
.hs-pipe-ball{white-space:nowrap;}
.hs-pipe-stay{white-space:nowrap;}
.hs-pipe-stay.is-overdue,.hs-pipe-reminder.is-overdue{color:#dc2626;font-weight:650;}
.hs-pipe-list-reminder{display:flex;flex-direction:column;align-items:flex-start;gap:3px;min-width:0;font-size:10.5px;line-height:1.45;color:var(--dsw-alias-label-secondary);}
.hs-pipe-reminder{display:inline-flex;align-items:center;gap:4px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.hs-pipe-no-reminder{opacity:.65;white-space:nowrap;}
.hs-pipe-list-updated{font-size:10.5px;color:var(--dsw-alias-label-secondary);white-space:nowrap;opacity:.8;}
.hs-pipe-list-row > svg{color:var(--dsw-alias-label-secondary);opacity:.65;}
.hs-pipe-list-row:hover > svg{opacity:1;color:var(--hs-accent);}
.hs-pipe-list-empty{display:flex;align-items:center;justify-content:center;min-height:150px;padding:20px;border:1px dashed var(--dsw-alias-border-l1);border-radius:14px;color:var(--dsw-alias-label-secondary);font-size:12.5px;text-align:center;}
@media (max-width:900px){
  .hs-pipe-list-row{grid-template-columns:1fr 16px;gap:7px 10px;align-items:start;}
  .hs-pipe-list-row > svg{grid-column:2;grid-row:1;}
  .hs-pipe-list-stage,.hs-pipe-list-status,.hs-pipe-list-reminder{grid-column:1;}
  .hs-pipe-list-stage{flex-direction:row;align-items:center;flex-wrap:wrap;}
  .hs-pipe-list-status,.hs-pipe-list-reminder{flex-direction:row;align-items:center;flex-wrap:wrap;gap:8px;}
  .hs-pipe-list-toolbar .hs-spacer{display:none;}
}

/* Dashboard workbench */
.hs-dashboard{}
.hs-dash-resource-strip{display:flex;align-items:center;gap:8px 18px;flex-wrap:wrap;margin:0 0 12px;padding:0 2px;font-size:11px;color:var(--dsw-alias-label-secondary);}
.hs-dash-resource-link{display:inline-flex;align-items:center;gap:5px;border:0;background:transparent;padding:2px 0;font-family:inherit;font-size:11px;color:var(--dsw-alias-label-secondary);cursor:pointer;}
.hs-dash-resource-link strong{font-size:13px;font-weight:700;color:var(--dsw-alias-label-primary);}
.hs-dash-resource-link:hover strong{color:var(--hs-accent);}
.hs-dash-resource-week{font-size:10.5px;opacity:.8;}
.hs-dash-focus-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-bottom:14px;}
.hs-dash-focus-card{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:2px;min-width:0;border:1px solid var(--dsw-alias-border-l1);border-radius:13px;background:var(--dsw-alias-bg-layer-1);padding:12px 15px 11px;text-align:left;cursor:pointer;color:var(--dsw-alias-label-primary);font-family:inherit;overflow:hidden;}
.hs-dash-focus-card::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--tone);opacity:.8;}
.hs-dash-focus-card.is-danger{--tone:#dc2626;}
.hs-dash-focus-card.is-warn{--tone:#d97706;}
.hs-dash-focus-card.is-info{--tone:#2563eb;}
.hs-dash-focus-card.is-good{--tone:#059669;}
.hs-dash-focus-card:hover{border-color:color-mix(in srgb,var(--tone) 35%,var(--dsw-alias-border-l1));}
.hs-dash-focus-value{font-size:24px;line-height:1.15;font-weight:750;letter-spacing:-.02em;}
.hs-dash-focus-label{font-size:12px;font-weight:600;}
.hs-dash-focus-hint{font-size:10.5px;color:var(--dsw-alias-label-secondary);line-height:1.4;}
.hs-dash-grid{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(290px,.9fr);gap:12px;align-items:start;}
.hs-dash-side-col{display:flex;flex-direction:column;gap:12px;min-width:0;}
.hs-dash-panel{border:1px solid var(--dsw-alias-border-l1);border-radius:14px;background:var(--dsw-alias-bg-layer-1);padding:15px 17px;min-width:0;}
.hs-dash-panel-head{display:flex;align-items:center;gap:8px;margin-bottom:8px;}
.hs-dash-panel-head h3{margin:0;font-size:15px;line-height:1.35;font-weight:700;letter-spacing:-.01em;}
.hs-dash-panel-sub,.hs-dash-panel-note{font-size:10.5px;color:var(--dsw-alias-label-secondary);white-space:nowrap;}
.hs-dash-panel-note{opacity:.8;}
.hs-dash-task-groups{display:flex;flex-direction:column;gap:13px;}
.hs-dash-task-group{min-width:0;}
.hs-dash-task-group-head{display:flex;align-items:center;gap:6px;font-size:11px;font-weight:650;color:var(--dsw-alias-label-secondary);border-bottom:1px solid var(--dsw-alias-border-l1);padding-bottom:5px;margin-bottom:2px;}
.hs-dash-task-group-dot{width:6px;height:6px;border-radius:50%;flex:0 0 auto;}
.hs-dash-task-group-count{display:inline-flex;align-items:center;justify-content:center;min-width:15px;height:15px;padding:0 4px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent);font-size:9.5px;color:var(--dsw-alias-label-secondary);}
.hs-dash-task-row{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;border:0;background:transparent;padding:8px 4px;margin:0 -4px;border-radius:8px;cursor:pointer;text-align:left;color:var(--dsw-alias-label-primary);font-family:inherit;}
.hs-dash-task-row:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 4%,transparent);}
.hs-dash-task-main{display:flex;flex-direction:column;gap:2px;min-width:0;}
.hs-dash-task-main strong{font-size:12.5px;font-weight:650;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.hs-dash-task-sub{font-size:10.5px;color:var(--dsw-alias-label-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.hs-dash-task-meta{display:flex;flex-direction:column;align-items:flex-end;gap:2px;flex:0 0 auto;max-width:42%;}
.hs-dash-task-title{font-size:10.5px;color:var(--dsw-alias-label-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%;}
.hs-dash-task-date{font-size:10px;color:var(--dsw-alias-label-secondary);white-space:nowrap;}
.hs-dash-task-row.is-danger .hs-dash-task-date{color:#dc2626;font-weight:600;}
.hs-dash-task-empty{display:flex;align-items:center;justify-content:center;min-height:100px;padding:16px;font-size:12px;color:var(--dsw-alias-label-secondary);text-align:center;}
.hs-dash-task-foot{padding-top:1px;font-size:10.5px;color:var(--dsw-alias-label-secondary);}
.hs-dash-funnel{display:flex;flex-direction:column;gap:8px;}
.hs-dash-funnel-row{display:flex;align-items:center;gap:8px;font-size:11.5px;}
.hs-dash-funnel-label{display:flex;align-items:center;gap:5px;width:68px;flex:0 0 auto;color:var(--dsw-alias-label-secondary);white-space:nowrap;}
.hs-dash-funnel-dot{width:6px;height:6px;border-radius:50%;flex:0 0 auto;}
.hs-dash-funnel-track{flex:1;height:6px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent);overflow:hidden;}
.hs-dash-funnel-bar{display:block;height:100%;border-radius:999px;}
.hs-dash-funnel-count{width:22px;text-align:right;font-size:11px;font-weight:650;}
.hs-dash-outcome{margin-top:11px;padding-top:8px;border-top:1px solid var(--dsw-alias-border-l1);font-size:10.5px;color:var(--dsw-alias-label-secondary);}
.hs-dash-sourcing-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;}
.hs-dash-sourcing-item{display:flex;align-items:center;gap:4px;flex-wrap:wrap;padding:6px 7px;border-radius:8px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 3%,transparent);font-size:10.5px;color:var(--dsw-alias-label-secondary);}
.hs-dash-sourcing-dot{width:5px;height:5px;border-radius:50%;flex:0 0 auto;}
.hs-dash-sourcing-item strong{margin-left:auto;font-size:12px;color:var(--dsw-alias-label-primary);}
.hs-dash-sourcing-foot{margin-top:8px;font-size:10.5px;color:var(--dsw-alias-label-secondary);}
.hs-dash-ready{margin-top:9px;padding-top:7px;border-top:1px solid var(--dsw-alias-border-l1);}
.hs-dash-ready-title{margin-bottom:3px;font-size:10.5px;color:var(--dsw-alias-label-secondary);}
.hs-dash-ready-row{display:flex;align-items:center;gap:5px;width:100%;border:0;background:transparent;padding:4px 0;font-family:inherit;font-size:11.5px;text-align:left;color:var(--dsw-alias-label-primary);cursor:pointer;}
.hs-dash-ready-row:hover{color:var(--hs-accent);}
.hs-dash-ready-row span:first-child{font-weight:600;white-space:nowrap;}
.hs-dash-ready-row span:nth-child(2),.hs-dash-ready-row span:last-child{color:var(--dsw-alias-label-secondary);}
.hs-dash-ready-row span:last-child{min-width:0;}
.hs-dash-jobs{margin-top:12px;}
.hs-dash-job-list{display:flex;flex-direction:column;}
.hs-dash-job-row{display:flex;align-items:center;gap:10px;width:100%;border:0;background:transparent;border-top:1px solid var(--dsw-alias-border-l1);padding:10px 2px;font-family:inherit;text-align:left;color:var(--dsw-alias-label-primary);cursor:pointer;}
.hs-dash-job-row:first-child{border-top:0;}
.hs-dash-job-row:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 2%,transparent);}
.hs-dash-job-main{display:flex;flex-direction:column;gap:2px;flex:1;min-width:150px;}
.hs-dash-job-main strong{font-size:12.5px;font-weight:650;}
.hs-dash-job-sub{font-size:10.5px;color:var(--dsw-alias-label-secondary);}
.hs-dash-job-stats{font-size:10.5px;color:var(--dsw-alias-label-secondary);white-space:nowrap;}
.hs-dash-job-row > svg{flex:0 0 auto;color:var(--dsw-alias-label-secondary);opacity:.6;}
.hs-dash-health{margin-top:12px;padding:12px 15px;}
.hs-dash-health .hs-dash-panel-head{margin-bottom:6px;}
.hs-dash-health h3{font-size:12.5px;}
.hs-dash-health-state{font-size:10.5px;color:var(--dsw-alias-label-secondary);padding:2px 7px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 5%,transparent);}
.hs-dash-health-state.is-good{color:#15803d;background:rgba(22,163,74,.09);}
.hs-dash-health-row{display:flex;align-items:center;gap:12px;flex-wrap:wrap;font-size:10.5px;color:var(--dsw-alias-label-secondary);}
.hs-dash-health-row strong{font-weight:650;color:var(--dsw-alias-label-primary);margin-left:2px;}
@media (max-width:980px){.hs-dash-grid{grid-template-columns:1fr;}.hs-dash-focus-grid{grid-template-columns:repeat(2,minmax(0,1fr));}}
@media (max-width:620px){.hs-dash-job-row{flex-wrap:wrap;gap:4px 10px;}.hs-dash-job-main{flex-basis:100%;}.hs-dash-resource-week{display:none;}}

/* Settings: Notion-like calm hierarchy */
.hs-settings-modal{width:min(1120px,94vw);max-width:1120px;height:min(820px,88vh);}
.hs-settings-modal .hs-settings-body{padding:0;}
.hs-settings-side{flex:0 0 230px;min-width:0;padding:14px 12px 12px;border-right:1px solid var(--dsw-alias-border-l1);background:color-mix(in srgb,var(--dsw-alias-label-primary) 2.5%,var(--dsw-alias-bg-base));display:flex;flex-direction:column;overflow:auto;}
.hs-settings-search{display:flex;align-items:center;gap:7px;height:32px;padding:0 9px;margin:0 2px 15px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:color-mix(in srgb,var(--dsw-alias-bg-base) 70%,transparent);color:var(--dsw-alias-label-secondary);}
.hs-settings-search:focus-within{border-color:var(--hs-accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--hs-accent) 12%,transparent);}
.hs-settings-search svg{flex:0 0 auto;opacity:.7;}
.hs-settings-search-input{flex:1;min-width:0;border:0;outline:none;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:12.5px;padding:0;}
.hs-settings-search-input::placeholder{color:var(--dsw-alias-label-secondary);opacity:.72;}
.hs-settings-empty{padding:20px 8px;font-size:12px;color:var(--dsw-alias-label-secondary);}
.hs-settings-group{margin-bottom:15px;}
.hs-settings-group-title{padding:4px 8px 5px;font-size:10.5px;font-weight:650;letter-spacing:.02em;text-transform:none;color:var(--dsw-alias-label-secondary);}
.hs-settings-item{padding:6px 9px;border-radius:7px;font-size:13px;line-height:1.45;color:var(--dsw-alias-label-primary);}
.hs-settings-item:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 4.5%,transparent);}
.hs-settings-item.is-active{background:color-mix(in srgb,var(--dsw-alias-label-primary) 7%,transparent);color:var(--dsw-alias-label-primary);font-weight:600;}
.hs-settings-side-foot{margin-top:auto;padding:12px 8px 0;border-top:1px solid var(--dsw-alias-border-l1);font-size:10.5px;line-height:1.5;color:var(--dsw-alias-label-secondary);overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;word-break:break-all;}
.hs-settings-content{padding:28px 42px 48px;flex:1;min-width:0;overflow:auto;}
.hs-settings-content > div{max-width:800px;margin:0 auto;}
.hs-settings-section{margin-bottom:30px;}
.hs-settings-section > h3{font-size:22px;line-height:1.3;font-weight:700;letter-spacing:-.025em;margin:0 0 5px;}
.hs-settings-section > .hs-sub{font-size:12.5px;line-height:1.55;color:var(--dsw-alias-label-secondary);margin:0 0 16px;}
.hs-settings-content .hs-settings-section > .hs-card{background:transparent;border:0;border-radius:0;box-shadow:none;padding:0;}
.hs-settings-content .hs-card + .hs-card{margin-top:22px;}
.hs-settings-content .hs-field{margin-bottom:14px;}
.hs-settings-content .hs-field > label{font-size:12.5px;font-weight:600;}
.hs-settings-content .hs-input,.hs-settings-content .hs-select{border-radius:8px;}
.hs-settings-content .hs-pill{border-radius:8px;}
.hs-settings-content .hs-field-editor{border-bottom:1px solid var(--dsw-alias-border-l1);border-radius:0;padding:10px 0;background:transparent;}
.hs-settings-subhead{margin:22px 0 10px;padding-top:16px;border-top:1px solid var(--dsw-alias-border-l1);font-size:12px;font-weight:650;color:var(--dsw-alias-label-secondary);}
.hs-settings-content .hs-pipeline-sla-grid{margin-top:4px;}
@media (max-width:760px){.hs-settings-side{flex-basis:180px;}.hs-settings-content{padding:20px 20px 32px;}.hs-settings-section > h3{font-size:19px;}}

/* Entity detail unified top bar and inline import */
.hs-page-head .hs-crumb{width:100%;}
.hs-page-head .hs-crumb .hs-icon-btn{margin-left:1px;}
.hs-import-panel.is-embedded{gap:10px;padding-top:2px;}
.hs-import-panel.is-embedded .hs-aside-tab{padding:4px 8px;font-size:11.5px;}
.hs-import-panel.is-embedded .hs-textarea{font-size:12.5px;line-height:1.6;}
.hs-import-panel.is-embedded .hs-small{line-height:1.5;}
.hs-import-panel.is-embedded .hs-card{padding:8px;border-radius:9px;}

/* Entity list drag columns */
.hs-table th.is-draggable{cursor:grab;user-select:none;}
.hs-table th.is-draggable:active{cursor:grabbing;}
.hs-table th.is-dragging{opacity:.45;}
.hs-table th.is-drag-over{box-shadow:inset 2px 0 0 var(--hs-accent);background:color-mix(in srgb,var(--hs-accent) 6%,var(--dsw-alias-bg-base));}
.hs-table th.is-draggable .hs-th-label{display:flex;align-items:center;gap:4px;overflow:hidden;}
.hs-th-grip{flex:0 0 auto;font-size:10px;line-height:1;letter-spacing:-2px;opacity:.35;color:var(--dsw-alias-label-secondary);white-space:nowrap;pointer-events:none;}

/* Settings: all-white surface and new content blocks */
.hs-settings-modal{background:var(--dsw-alias-bg-base);}
.hs-settings-modal .hs-modal-head{background:var(--dsw-alias-bg-base);}
.hs-settings-side{background:var(--dsw-alias-bg-base);}
.hs-settings-content{background:var(--dsw-alias-bg-base);}
.hs-settings-search{background:var(--dsw-alias-bg-base);}
.hs-settings-item:hover{background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);}
.hs-settings-item.is-active{background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font-weight:650;box-shadow:inset 2px 0 0 var(--hs-accent);}
.hs-settings-content .hs-card{background:var(--dsw-alias-bg-base);}
.hs-settings-content .hs-input,.hs-settings-content .hs-select,.hs-settings-content .hs-textarea{background-color:var(--dsw-alias-bg-base);}
.hs-settings-note{padding:13px 15px;border:1px solid var(--dsw-alias-border-l1);border-radius:12px;background:var(--dsw-alias-bg-base);margin-bottom:18px;}
.hs-settings-note strong{display:block;font-size:12.5px;font-weight:650;margin-bottom:4px;}
.hs-settings-note > div{font-size:11.5px;line-height:1.65;color:var(--dsw-alias-label-secondary);}
.hs-settings-block{margin-bottom:20px;}
.hs-settings-block > h4{margin:0 0 4px;font-size:12px;font-weight:650;color:var(--dsw-alias-label-secondary);letter-spacing:.01em;}
.hs-parse-rule-row{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:10px 0;border-bottom:1px solid var(--dsw-alias-border-l1);}
.hs-parse-rule-row:last-child{border-bottom:0;}
.hs-parse-rule-main{display:flex;flex-direction:column;gap:2px;min-width:0;}
.hs-parse-rule-main strong{font-size:12.5px;font-weight:650;}
.hs-parse-rule-actions{display:flex;gap:5px;flex:0 0 auto;flex-wrap:wrap;}
.hs-global-skills-empty{display:flex;align-items:center;justify-content:center;min-height:110px;padding:16px;border:1px dashed var(--dsw-alias-border-l1);border-radius:12px;font-size:12px;line-height:1.6;color:var(--dsw-alias-label-secondary);text-align:center;}
.hs-global-skills-list{border:1px solid var(--dsw-alias-border-l1);border-radius:12px;background:var(--dsw-alias-bg-base);overflow:hidden;}
.hs-global-skill-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:11px 13px;border-top:1px solid var(--dsw-alias-border-l1);}
.hs-global-skill-row:first-child{border-top:0;}
.hs-global-skill-main{display:flex;flex-direction:column;gap:2px;min-width:0;}
.hs-global-skill-main strong{font-size:12.5px;font-weight:650;}
.hs-global-skill-pinned{flex:0 0 auto;padding:2px 7px;border-radius:999px;background:color-mix(in srgb,var(--hs-accent) 9%,transparent);color:var(--hs-accent);font-size:10px;white-space:nowrap;}
.hs-skills-settings{display:flex;flex-direction:column;gap:0;}
.hs-skill-group{margin-bottom:18px;}
.hs-skill-group-head{display:flex;align-items:center;gap:7px;margin-bottom:5px;}
.hs-skill-group-head h4{margin:0;font-size:13px;font-weight:650;}
.hs-skill-count{display:inline-flex;align-items:center;justify-content:center;min-width:17px;height:17px;padding:0 5px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent);font-size:10px;font-weight:650;color:var(--dsw-alias-label-secondary);}
.hs-skill-group-hint{font-size:10.5px;color:var(--dsw-alias-label-secondary);}
.hs-skill-rows{border:1px solid var(--dsw-alias-border-l1);border-radius:11px;background:var(--dsw-alias-bg-base);overflow:hidden;}
.hs-skill-row{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;border:0;border-top:1px solid var(--dsw-alias-border-l1);background:transparent;padding:10px 12px;font-family:inherit;text-align:left;cursor:pointer;color:var(--dsw-alias-label-primary);}
.hs-skill-row:first-child{border-top:0;}
.hs-skill-row:hover .hs-skill-row-main strong{color:var(--hs-accent);}
.hs-skill-row-main{display:flex;flex-direction:column;gap:2px;min-width:0;}
.hs-skill-row-main strong{font-size:12.5px;font-weight:650;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.hs-skill-row-desc{font-size:11px;line-height:1.5;color:var(--dsw-alias-label-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.hs-skill-row > svg{flex:0 0 auto;color:var(--dsw-alias-label-secondary);opacity:.65;}
.hs-skill-empty{padding:5px 0 8px;font-size:11.5px;color:var(--dsw-alias-label-secondary);}
.hs-skill-editor{display:flex;flex-direction:column;gap:3px;}
.hs-skill-draft{border:1px solid color-mix(in srgb,var(--hs-accent) 30%,var(--dsw-alias-border-l1));border-radius:12px;padding:11px 12px;margin-bottom:12px;background:color-mix(in srgb,var(--hs-accent) 5%,var(--dsw-alias-bg-base));display:flex;flex-direction:column;gap:8px;}
.hs-skill-draft-title{display:flex;align-items:center;gap:6px;font-size:12.5px;font-weight:650;}
.hs-skill-draft-title svg{color:var(--hs-accent);flex:0 0 auto;}
.hs-skill-draft-actions{display:flex;align-items:center;gap:8px;min-width:0;flex-wrap:wrap;}
.hs-skill-draft-note{font-size:10.5px;line-height:1.45;color:var(--dsw-alias-label-secondary);min-width:0;}
.hs-skill-advanced{border-top:1px solid var(--dsw-alias-border-l1);padding-top:10px;margin-top:5px;}
.hs-skill-advanced summary{cursor:pointer;font-size:12px;font-weight:600;color:var(--dsw-alias-label-secondary);user-select:none;}

/* Sidebar grouped navigation */
.hs-nav-group{display:flex;flex-direction:column;gap:2px;}
.hs-nav-group + .hs-nav-group{margin-top:14px;}
.hs-nav-group.is-bottom{margin-top:auto;padding-top:12px;border-top:1px solid var(--dsw-alias-border-l1);}
.hs-nav-group-title{padding:0 12px 4px;font-size:10.5px;line-height:1.4;font-weight:650;letter-spacing:.03em;color:var(--dsw-alias-label-secondary);}
.hs-nav.is-collapsed .hs-nav-group-title{display:none;}
.hs-nav.is-collapsed .hs-nav-group + .hs-nav-group{margin-top:8px;}
.hs-nav.is-collapsed .hs-nav-group.is-bottom{padding-top:8px;}

/* Entity list fills available height; footer holds count and remaining spacing */
.hs-page.hs-list-page{height:100%;min-height:0;padding-bottom:20px;display:flex;flex-direction:column;}
.hs-list-page > .hs-table-wrap{flex:1 1 auto;min-height:180px;max-height:none;}
.hs-list-foot{display:flex;align-items:center;gap:10px;flex:0 0 auto;min-height:34px;padding:10px 4px 0;font-size:11.5px;line-height:1.4;color:var(--dsw-alias-label-secondary);}
.hs-list-count{white-space:nowrap;}
.hs-list-end{font-size:11px;color:var(--dsw-alias-label-secondary);opacity:.82;}
@media (max-width:980px){.hs-nav-group-title{display:none;}.hs-nav-group + .hs-nav-group{margin-top:8px;}.hs-nav-group.is-bottom{padding-top:8px;}}

/* Sidebar utility icon row */
.hs-nav-utility{margin-top:auto;display:flex;align-items:center;justify-content:space-between;gap:4px;padding:10px 4px 2px;border-top:1px solid var(--dsw-alias-border-l1);}
.hs-nav-utility-item{position:relative;display:inline-flex;align-items:center;justify-content:center;flex:1;height:30px;min-width:0;padding:0;border:0;border-radius:8px;background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer;}
.hs-nav-utility-item:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary);}
.hs-nav-utility-item.is-active{color:var(--hs-accent);}
.hs-nav-utility-count{position:absolute;top:0;right:1px;min-width:15px;height:15px;padding:0 4px;border-radius:999px;background:color-mix(in srgb,var(--hs-accent) 12%,transparent);color:var(--hs-accent);font-size:9px;font-weight:700;line-height:1;display:inline-flex;align-items:center;justify-content:center;}
.hs-nav.is-collapsed .hs-nav-utility{flex-direction:column;gap:4px;padding:8px 0 0;}
.hs-nav.is-collapsed .hs-nav-utility-item{flex:0 0 32px;width:32px;}
@media (max-width:980px){.hs-nav-utility{flex-direction:column;gap:4px;padding:8px 0 0;}.hs-nav-utility-item{flex:0 0 32px;width:32px;}}


`

let styleEl = null

function ensureStyle() {
  if (styleEl && styleEl.isConnected) return styleEl
  styleEl = document.createElement('style')
  styleEl.dataset.hiresynapse = '1'
  styleEl.textContent = CSS
  document.head.appendChild(styleEl)
  return styleEl
}

function removeStyle() {
  if (styleEl && styleEl.parentNode) styleEl.parentNode.removeChild(styleEl)
  styleEl = null
}

function createApi(ctx) {
  const connection = () => (ctx.get && ctx.get('connection')) || ctx.connection
  return {
    async call(endpoint, payload, signal) {
      const conn = connection()
      if (!conn || !conn.rpc || typeof conn.rpc.call !== 'function') throw new Error('HireSynapse 服务尚未连接')
      const result = await conn.rpc.call(CHANNEL, ENDPOINT, { endpoint, payload: payload || {} }, signal)
      if (!result || result.ok !== true) {
        const message = result && result.error && result.error.message ? result.error.message : '请求失败'
        throw new Error(message)
      }
      return result.value
    },
  }
}

function cls(...values) {
  return values.filter(Boolean).join(' ')
}

function formatDate(value) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return String(value)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

function formatDurationShort(ms) {
  const minutes = Math.max(0, Math.round(ms / 60000))
  if (minutes < 60) return `${minutes}m`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h${minutes % 60 ? ` ${minutes % 60}m` : ''}`
  const days = Math.floor(hours / 24)
  return `${days}天${hours % 24 ? ` ${hours % 24}h` : ''}`
}
function pipelineStageThreshold(rules, stage) {
  const specific = Number(rules && rules.pipelines && rules.pipelines.stageThresholds && rules.pipelines.stageThresholds[stage])
  if (Number.isFinite(specific) && specific > 0) return specific
  const global = Number(rules && rules.pipelines && rules.pipelines.overdueDays)
  return Number.isFinite(global) && global > 0 ? global : 3
}
function toLocalDateTimeInput(value) {
  const date = value ? new Date(value) : new Date()
  if (Number.isNaN(date.getTime())) return ''
  const pad = (number) => String(number).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`
}
function formatDateTime(value) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return String(value)
  return `${formatDate(value)} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
}

function timeAgo(value, t) {
  if (!value) return ''
  const time = new Date(value).getTime()
  if (!Number.isFinite(time)) return String(value)
  const diff = Date.now() - time
  if (diff < 60_000) return t('common.justNow')
  if (diff < 3_600_000) return t('common.minutesAgo', { n: Math.floor(diff / 60_000) })
  if (diff < 86_400_000) return t('common.hoursAgo', { n: Math.floor(diff / 3_600_000) })
  if (diff < 7 * 86_400_000) return t('common.daysAgo', { n: Math.floor(diff / 86_400_000) })
  return formatDate(value)
}

function initials(name) {
  const text = String(name || '').trim()
  if (!text) return '?'
  const latin = /^[A-Za-z]/.test(text)
  if (latin) {
    const parts = text.split(/\s+/).filter(Boolean)
    return (parts.length > 1 ? parts[0][0] + parts[parts.length - 1][0] : text.slice(0, 2)).toUpperCase()
  }
  return text.slice(0, 2)
}

const AVATAR_COLORS = ['#1D9BF0', '#7856FF', '#00BA7C', '#FF7A00', '#F91880', '#536471', '#0084B4', '#7C3AED']
function avatarColor(name) {
  const text = String(name || '')
  let hash = 0
  for (let index = 0; index < text.length; index += 1) hash = (hash * 31 + text.charCodeAt(index)) >>> 0
  return AVATAR_COLORS[hash % AVATAR_COLORS.length]
}

function valueLabel(value) {
  if (value === undefined || value === null) return ''
  if (typeof value === 'string') return value
  if (typeof value === 'number' || typeof value === 'boolean') return String(value)
  if (Array.isArray(value)) return value.map((item) => valueLabel(item)).filter(Boolean).join('、')
  if (typeof value === 'object') {
    if (typeof value.label === 'string') return value.label
    if (typeof value.value === 'string' || typeof value.value === 'number') return String(value.value)
    if (typeof value.id === 'string') return value.id
  }
  return ''
}

function formatFieldValue(field, value) {
  if (value === undefined || value === null || value === '') return ''
  if (field && field.type === 'bool') return value ? '是' : '否'
  if (field && field.type === 'tags') return Array.isArray(value) ? value.join('、') : String(value)
  if (field && field.type === 'taxonomy') return (Array.isArray(value) ? value : []).map((item) => (item && (item.label || item.id)) || '').filter(Boolean).join('、')
  if (field && (field.type === 'ref' || field.type === 'entity')) return valueLabel(value)
  if (field && field.type === 'date' && field.display === 'age') {
    const birth = new Date(String(value).slice(0, 10))
    if (Number.isNaN(birth.getTime())) return String(value)
    const today = new Date()
    let age = today.getFullYear() - birth.getFullYear()
    if (today.getMonth() < birth.getMonth() || (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate())) age -= 1
    return age >= 0 ? `${age} 岁` : String(value)
  }
  if (field && field.type === 'date') return String(value).slice(0, 10)
  if (field && field.type === 'number') return Number.isFinite(Number(value)) ? String(value) : String(value)
  if (field && field.type === 'range') return Array.isArray(value) ? value.join(' – ') : String(value)
  if (Array.isArray(value)) return value.map((item) => valueLabel(item)).filter(Boolean).join('、')
  if (typeof value === 'object') return valueLabel(value) || JSON.stringify(value)
  return String(value)
}

function copyText(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text)
  } catch {}
  try {
    const area = document.createElement('textarea')
    area.value = text
    document.body.appendChild(area)
    area.select()
    document.execCommand('copy')
    document.body.removeChild(area)
  } catch {}
  return Promise.resolve()
}

function base64ToBlob(base64, mime) {
  const binary = atob(base64)
  const bytes = new Uint8Array(binary.length)
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index)
  return new Blob([bytes], { type: mime || 'application/octet-stream' })
}

function renderInline(text) {
  const parts = String(text || '').split(/(\*\*[^*]+\*\*|`[^`]+`)/g)
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) return h('strong', { key: index }, part.slice(2, -2))
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) return h('code', { key: index }, part.slice(1, -1))
    return part
  })
}

function renderMarkdown(text, { rich = false } = {}) {
  const lines = String(text || '').split('\n')
  const blocks = []
  let list = null
  let code = null
  let quote = null
  const flushList = () => {
    if (list) {
      blocks.push(h('ul', { key: `ul${blocks.length}` }, list.map((item, index) => h('li', { key: index }, renderInline(item)))))
      list = null
    }
  }
  const flushQuote = () => {
    if (!quote) return
    const quoteLines = quote
    quote = null
    let kind = 'note'
    let title = ''
    let first = quoteLines[0] || ''
    const marker = /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i.exec(first)
    if (marker) {
      kind = marker[1].toLowerCase()
      title = marker[2] || ''
      quoteLines.shift()
    } else {
      const bold = /^\*\*([^*]+)\*\*\s*$/.exec(first)
      if (bold && quoteLines.length > 1) { title = bold[1]; quoteLines.shift() }
    }
    const body = quoteLines.filter((item) => item.trim())
    blocks.push(h('aside', { key: `callout${blocks.length}`, className: `hs-md-callout is-${kind}` },
      title ? h('div', { className: 'hs-md-callout-title' }, renderInline(title)) : null,
      body.length ? h('div', { className: 'hs-md-callout-body' }, body.map((item, index) => h('div', { key: index }, renderInline(item)))) : null,
    ))
  }
  for (const rawLine of lines) {
    const line = rawLine.replace(/\s+$/, '')
    if (/^```/.test(line)) {
      if (code === null) code = []
      else {
        blocks.push(h('pre', { key: `pre${blocks.length}` }, h('code', null, code.join('\n'))))
        code = null
      }
      continue
    }
    if (code !== null) {
      code.push(rawLine)
      continue
    }
    if (rich) {
      const quoted = /^>\s?(.*)$/.exec(line)
      if (quoted) {
        flushList()
        if (!quote) quote = []
        quote.push(quoted[1])
        continue
      }
      if (quote) flushQuote()
    }
    if (rich && /^(?:---+|\*\*\*+)$/.test(line.trim())) {
      flushList()
      blocks.push(h('hr', { key: `hr${blocks.length}` }))
      continue
    }
    if (rich && /^\s*-\s+#/.test(line)) {
      flushList()
      const tags = line.replace(/^\s*-\s+/, '').trim().split(/\s+/).filter((item) => item.startsWith('#') && item.length > 1)
      if (tags.length) {
        blocks.push(h('div', { key: `tags${blocks.length}`, className: 'hs-md-tags' }, tags.map((tag, index) => h('span', { key: index, className: 'hs-md-tag' }, tag))))
        continue
      }
    }
    const heading = /^(#{1,4})\s+(.*)$/.exec(line)
    if (heading) {
      flushList()
      blocks.push(h(`h${Math.min(4, heading[1].length)}`, { key: `h${blocks.length}` }, renderInline(heading[2])))
      continue
    }
    const bullet = /^\s*[-*]\s+(.*)$/.exec(line)
    if (bullet) {
      if (!list) list = []
      list.push(bullet[1])
      continue
    }
    if (!line.trim()) {
      flushList()
      continue
    }
    if (rich) {
      const lead = /^\*\*([^*]+?)([。：:])\*\*\s*(.*)$/.exec(line)
      if (lead) {
        flushList()
        blocks.push(h('div', { key: `lead${blocks.length}`, className: 'hs-md-section' }, h('h4', null, lead[1]), lead[3] ? h('p', null, renderInline(lead[3])) : null))
        continue
      }
    }
    flushList()
    blocks.push(h('p', { key: `p${blocks.length}` }, renderInline(line)))
  }
  if (quote) flushQuote()
  flushList()
  if (code !== null) blocks.push(h('pre', { key: 'pre-final' }, h('code', null, code.join('\n'))))
  return blocks
}

// ------------------------------------------------------------------ icons

const ICON_PATHS = {
  search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm10 2-4.35-4.35',
  plus: 'M12 5v14M5 12h14',
  star: 'm12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.86L12 17.77l-6.18 3.23L7 14.14 2 9.27l6.91-1.01L12 2Z',
  close: 'M18 6 6 18M6 6l12 12',
  check: 'm20 6-11 11-5-5',
  chevronDown: 'm6 9 6 6 6-6',
  chevronUp: 'm6 15 6-6 6 6',
  chevronRight: 'm9 6 6 6-6 6',
  chevronLeft: 'm15 6-6 6 6 6',
  more: 'M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm7 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2ZM5 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z',
  moreVertical: 'M12 5h.01M12 12h.01M12 19h.01',
  sparkles: 'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Zm7 11 .8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14Z',
  file: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Zm0 0v5h5',
  folder: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z',
  external: 'M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5',
  trash: 'M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m-9 0 1 13h10l1-13',
  edit: 'M4 20h4L20 8l-4-4L4 16v4Z',
  copy: 'M9 9h10v12H9V9Zm-4 6H3V3h12v2',
  alert: 'M12 3 2 21h20L12 3Zm0 6v5m0 3v.5',
  refresh: 'M20 12a8 8 0 1 1-2.34-5.66M20 4v4h-4',
  board: 'M4 4h5v16H4V4Zm7.5 0h5v10h-5V4ZM19 4h1.5v13H19V4Z',
  list: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
  settings: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm7.4-3a7.4 7.4 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7.6 7.6 0 0 0-2-1.2L14.5 3h-5l-.4 2.6a7.6 7.6 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6a7.4 7.4 0 0 0 0 2.4l-2 1.6 2 3.4 2.4-1a7.6 7.6 0 0 0 2 1.2l.4 2.6h5l.4-2.6a7.6 7.6 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2Z',
  dashboard: 'M4 13h6V4H4v9Zm10 7h6V4h-6v16ZM4 20h6v-4H4v4Z',
  people: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm13 10v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
  briefcase: 'M4 8h16v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8Zm5 0V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2',
  building: 'M5 21V4a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v17M15 9h3a1 1 0 0 1 1 1v11M8 7h4M8 11h4M8 15h4M8 19h4',
  flow: 'M1.522545 12.00015L8.5446 12.00015C9.628695 12.00015 10.170735 12.00015 10.681725 11.879265C11.1348 11.77206 11.568495 11.59521 11.967315 11.355C12.417135 11.084085 12.8046 10.705035 13.579545 9.946935L16.99215 6.60846 M1.518315 11.99985L8.5446 11.99985C9.628695 11.99985 10.170735 11.99985 10.681725 12.120735C11.1348 12.22794 11.568495 12.40479 11.967315 12.645C12.417135 12.915915 12.8046 13.294965 13.579545 14.053065L16.99215 17.3916 M18.6753 4.96185m-2.35443 0a2.35443 2.35443 0 1 0 4.70886 0a2.35443 2.35443 0 1 0 -4.70886 0 M18.6753 19.03815m-2.35443 0a2.35443 2.35443 0 1 0 4.70886 0a2.35443 2.35443 0 1 0 -4.70886 0',
  inbox: 'M4 13h4l2 3h4l2-3h4M4 13V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7m-16 0v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5',
  arrowLeft: 'M19 12H5m7-7-7 7 7 7',
  download: 'M12 3v12m0 0 4-4m-4 4-4-4M4 17v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3',
  eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  calendar: 'M7 3v3m10-3v3M4 8h16M5 5h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z',
  tag: 'm3 12 9-9h9v9l-9 9-9-9Zm13-4h.01',
  filter: 'M3 5h18l-7 8v6l-4 2v-8L3 5Z',
  sort: 'M7 4v16m0 0-3-3m3 3 3-3M17 20V4m0 0-3 3m3-3 3 3',
  columns: 'M4 4h16v16H4V4Zm5 0v16m6-16v16',
  panelLeft: 'M20.25 2.25H3.75C2.92158 2.25 2.25 2.92158 2.25 3.75V20.25C2.25 21.0784 2.92158 21.75 3.75 21.75H20.25C21.0784 21.75 21.75 21.0784 21.75 20.25V3.75C21.75 2.92158 21.0784 2.25 20.25 2.25Z M8.25 2.25V21.75',
  send: 'm22 2-7 20-4-9-9-4 20-7Z',
  link: 'M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1',
  clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-14v5l3 2',
  bell: 'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4',
  play: 'M8 5v14l11-7z',
  pause: 'M9 5v14M15 5v14',
  grip: 'M9 5h.01M9 12h.01M9 19h.01M15 5h.01M15 12h.01M15 19h.01',
  expand: 'M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5',
  shrink: 'M3 8h5V3M21 8h-5V3M3 16h5v5M21 16h-5v5',
  merge: 'M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M12 3v18M8 21H5a2 2 0 0 1-2-2v-3m13 5h3a2 2 0 0 0 2-2v-3',
  user: 'M20 21a8 8 0 1 0-16 0M12 13a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z',
  database: 'M12 3c4.4 0 8 1.1 8 2.5S16.4 8 12 8 4 6.9 4 5.5 7.6 3 12 3Zm8 2.5v13c0 1.4-3.6 2.5-8 2.5s-8-1.1-8-2.5v-13',
}

function Icon({ name, size = 16, strokeWidth = 1.8, className }) {
  if (name === 'agent') return h(DeepSeekMark, { size, className })
  const path = ICON_PATHS[name] || ICON_PATHS.file
  return h(
    'svg',
    {
      viewBox: '0 0 24 24',
      width: size,
      height: size,
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      className,
      'aria-hidden': 'true',
    },
    h('path', { d: path }),
  )
}

function Logo({ size = 28 }) {
  return h(
    'svg',
    { viewBox: '0 0 24 24', width: size, height: size, fill: 'currentColor', 'aria-hidden': 'true' },
    h('rect', { x: 3, y: 12.4, width: 4.4, height: 8.6, rx: 2.2 }),
    h('rect', { x: 9.8, y: 3, width: 4.4, height: 18, rx: 2.2 }),
    h('rect', { x: 16.6, y: 7.8, width: 4.4, height: 13.2, rx: 2.2 }),
  )
}

function SidebarIcon({ size = 20 }) {
  return h(Logo, { size: size + 2 })
}

// ------------------------------------------------------------- primitives

const ToastContext = React.createContext(() => {})
const useToast = () => React.useContext(ToastContext)

const GENERATION_ACTIVE = new Set(['running', 'cancelling'])

const generationStore = (() => {
  const tasks = new Map()
  const listeners = new Set()
  let apiRef = null
  let timer = null
  const emit = () => {
    for (const listener of listeners) listener()
  }
  const isActive = (task) => Boolean(task && GENERATION_ACTIVE.has(task.status))
  const schedule = () => {
    if (timer) return
    timer = setTimeout(async () => {
      timer = null
      const active = [...tasks.values()].filter(isActive)
      if (!active.length) return
      for (const task of active) {
        if (!apiRef) break
        try {
          const status = await apiRef.call('ai/jobs/status', { id: task.id })
          const current = tasks.get(task.id)
          if (current) {
            tasks.set(task.id, {
              ...current,
              status: status.status,
              error: status.error || '',
              outputId: status.outputId || null,
              finishedAt: status.finishedAt || null,
            })
          }
        } catch (error) {
          const current = tasks.get(task.id)
          if (current) {
            const errors = (current.pollErrors || 0) + 1
            tasks.set(task.id, errors >= 3
              ? { ...current, status: 'failed', error: String(error.message || error), pollErrors: errors }
              : { ...current, pollErrors: errors })
          }
        }
      }
      emit()
      if ([...tasks.values()].some(isActive)) schedule()
    }, 900)
  }
  const start = async ({ api, scopeType = 'entity', scopeId, kind, label }) => {
    apiRef = api
    const existing = [...tasks.values()].find((task) => task.scopeId === scopeId && task.kind === kind && isActive(task))
    if (existing) {
      schedule()
      return existing.id
    }
    try {
      const job = await api.call('ai/jobs/start', { scopeType, scopeId, kind })
      tasks.set(job.id, {
        id: job.id,
        scopeId,
        kind,
        label: label || kind,
        status: job.status || 'running',
        error: job.error || '',
        outputId: job.outputId || null,
        finishedAt: job.finishedAt || null,
        pollErrors: 0,
      })
      emit()
      schedule()
      return job.id
    } catch (error) {
      const id = `local-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
      tasks.set(id, {
        id,
        scopeId,
        kind,
        label: label || kind,
        status: 'failed',
        error: String(error.message || error),
        outputId: null,
        pollErrors: 0,
      })
      emit()
      return id
    }
  }
  const cancel = async (id) => {
    const task = tasks.get(id)
    if (!task || !isActive(task)) return
    tasks.set(id, { ...task, status: 'cancelling' })
    emit()
    try {
      if (apiRef) await apiRef.call('ai/jobs/cancel', { id })
    } catch (error) {
      const current = tasks.get(id)
      if (current) tasks.set(id, { ...current, error: String(error.message || error) })
      emit()
    }
    schedule()
  }
  const subscribe = (listener) => {
    listeners.add(listener)
    return () => listeners.delete(listener)
  }
  const taskFor = (scopeId, kind) => {
    const list = [...tasks.values()].filter((task) => task.scopeId === scopeId && task.kind === kind)
    return list.find(isActive) || list[list.length - 1] || null
  }
  const activeTasks = () => [...tasks.values()].filter(isActive)
  return { start, cancel, subscribe, taskFor, activeTasks }
})()

function useGenerationTask(scopeId, kind) {
  const [, bump] = useState(0)
  useEffect(() => generationStore.subscribe(() => bump((value) => value + 1)), [])
  return generationStore.taskFor(scopeId, kind)
}

function useRunningGenerations() {
  const [, bump] = useState(0)
  useEffect(() => generationStore.subscribe(() => bump((value) => value + 1)), [])
  return generationStore.activeTasks()
}

function GenerationIndicator({ t }) {
  const tasks = useRunningGenerations()
  if (!tasks.length) return null
  const task = tasks[0]
  return h(
    'div',
    { className: 'hs-gen-indicator' },
    h(Spinner, { size: 12 }),
    h('span', { className: 'hs-gen-label' }, `${task.label || t('detail.aiSummary')} · ${t('detail.generating')}${tasks.length > 1 ? ` +${tasks.length - 1}` : ''}`),
    h(IconBtn, { name: 'close', size: 12, label: t('detail.stopGeneration'), onClick: () => { void generationStore.cancel(task.id) } }),
  )
}

function Toasts({ toasts }) {
  return h('div', { className: 'hs-toasts' }, toasts.map((toast) => h('div', { key: toast.id, className: cls('hs-toast', toast.tone === 'error' && 'is-error') }, toast.text)))
}

function Btn({ children, variant = 'default', size, icon, onClick, disabled, title, type = 'button', className, ...rest }) {
  return h(
    'button',
    {
      ...rest,
      type,
      className: cls('hs-pill', variant === 'primary' && 'is-primary', variant === 'danger' && 'is-danger', variant === 'ghost' && 'is-ghost', size === 'small' && 'is-small', className),
      onClick,
      disabled,
      title,
    },
    icon ? h(Icon, { name: icon, size: size === 'small' ? 13 : 15 }) : null,
    children,
  )
}

function IconBtn({ name, label, onClick, active, disabled, size = 16, className, ...rest }) {
  const tip = label || ''
  return h(
    'button',
    {
      ...rest,
      type: 'button',
      className: cls('hs-iconbtn', active && 'is-active', tip && 'hs-tip', className),
      onClick,
      disabled,
      'aria-label': tip,
      ...(tip ? { 'data-tip': tip } : {}),
    },
    h(Icon, { name, size }),
  )
}

function useDebounced(value, delay = 240) {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])
  return debounced
}

function Popover({ anchor, onClose, children, width = 240, align = 'left' }) {
  const ref = useRef(null)
  const [position, setPosition] = useState({ left: -9999, top: -9999 })
  useEffect(() => {
    const rect = anchor && anchor.getBoundingClientRect ? anchor.getBoundingClientRect() : null
    const node = ref.current
    const height = node ? node.getBoundingClientRect().height : 200
    const viewportW = window.innerWidth
    const viewportH = window.innerHeight
    let left = rect ? (align === 'right' ? rect.right - width : rect.left) : 40
    left = Math.max(8, Math.min(left, viewportW - width - 8))
    let top = rect ? rect.bottom + 6 : 60
    if (top + height > viewportH - 8) top = Math.max(8, (rect ? rect.top : viewportH / 2) - height - 6)
    setPosition({ left, top })
    const onDown = (event) => {
      if (ref.current && ref.current.contains(event.target)) return
      if (anchor && anchor.contains && anchor.contains(event.target)) return
      onClose()
    }
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('pointerdown', onDown, true)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown, true)
      document.removeEventListener('keydown', onKey)
    }
  }, [anchor, onClose, width, align])
  return h(
    'div',
    { ref, className: 'hs-popover', style: { left: position.left, top: position.top, width } },
    children,
  )
}

const MODAL_STACK = []

function Modal({ title, children, onClose, footer, width, className, bodyClassName }) {
  const tokenRef = useRef(null)
  if (!tokenRef.current) tokenRef.current = {}
  useEffect(() => {
    const token = tokenRef.current
    MODAL_STACK.push(token)
    const onKey = (event) => {
      if (event.key !== 'Escape' || MODAL_STACK[MODAL_STACK.length - 1] !== token) return
      event.preventDefault()
      onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      const index = MODAL_STACK.lastIndexOf(token)
      if (index >= 0) MODAL_STACK.splice(index, 1)
    }
  }, [onClose])
  return h(
    'div',
    {
      className: 'hs-modal-backdrop',
      onPointerDown: (event) => {
        if (event.target === event.currentTarget) onClose()
      },
    },
    h(
      'div',
      { className: cls('hs-modal', className), style: width ? { width } : undefined, role: 'dialog', 'aria-modal': 'true', 'aria-label': title },
      h('div', { className: 'hs-modal-head' }, h('span', null, title), h('span', { className: 'hs-spacer' }), h(IconBtn, { name: 'close', label: 'close', onClick: onClose })),
      h('div', { className: cls('hs-modal-body', bodyClassName) }, children),
      footer ? h('div', { className: 'hs-modal-foot' }, footer) : null,
    ),
  )
}

function Confirm({ title, children, onCancel, onConfirm, confirmLabel, danger, t }) {
  const tr = t || ((key) => (key === 'common.cancel' ? '取消' : '确定'))
  return h(
    Modal,
    {
      title,
      onClose: onCancel,
      footer: [
        h(Btn, { key: 'cancel', onClick: onCancel }, tr('common.cancel')),
        h(Btn, { key: 'ok', variant: danger ? 'danger' : 'primary', onClick: onConfirm }, confirmLabel || tr('common.confirm')),
      ],
    },
    h('div', { className: 'hs-small' }, children),
  )
}

function Input({ value, onChange, placeholder, onKeyDown, autoFocus, type, disabled, className, ...rest }) {
  return h('input', {
    ...rest,
    className: cls('hs-input', className),
    value: value === undefined || value === null ? '' : value,
    placeholder,
    onChange: (event) => onChange(event.target.value),
    onKeyDown,
    autoFocus,
    type: type || 'text',
    disabled,
  })
}

function DraftInput({ value, onCommit, onKeyDown, ...rest }) {
  const [draft, setDraft] = useState(value === undefined || value === null ? '' : String(value))
  return h('input', {
    ...rest,
    className: cls('hs-input', rest.className),
    value: draft,
    onChange: (event) => setDraft(event.target.value),
    onBlur: () => onCommit(draft),
    onKeyDown: (event) => {
      if (onKeyDown) onKeyDown(event)
      if (event.key === 'Enter' && !event.shiftKey && !event.defaultPrevented) onCommit(draft)
    },
  })
}

function MultiValueInput({ value, onChange, placeholder, onKeyDown }) {
  const [draft, setDraft] = useState(Array.isArray(value) ? value.map((item) => valueLabel(item)).filter(Boolean).join('、') : valueLabel(value))
  return h('input', {
    className: 'hs-input',
    value: draft,
    placeholder,
    autoFocus: true,
    onChange: (event) => {
      setDraft(event.target.value)
      onChange(event.target.value.split(/[、,，;；]/).map((item) => item.trim()).filter(Boolean))
    },
    onKeyDown,
  })
}

function DraftArea({ value, onCommit, rows = 4, ...rest }) {
  const [draft, setDraft] = useState(value === undefined || value === null ? '' : String(value))
  return h('textarea', {
    ...rest,
    className: cls('hs-textarea', rest.className),
    rows,
    value: draft,
    onChange: (event) => setDraft(event.target.value),
    onBlur: () => onCommit(draft),
  })
}

function TextArea({ value, onChange, placeholder, rows = 4, onKeyDown, autoFocus, className, textareaRef, ...rest }) {
  return h('textarea', {
    ...rest,
    ref: textareaRef,
    className: cls('hs-textarea', className),
    value: value === undefined || value === null ? '' : value,
    placeholder,
    rows,
    onChange: (event) => onChange(event.target.value),
    onKeyDown,
    autoFocus,
  })
}

function Select({ value, onChange, options, placeholder, className, ...rest }) {
  return h(
    'select',
    { ...rest, className: cls('hs-select', className), value: value || '', onChange: (event) => onChange(event.target.value) },
    placeholder ? h('option', { value: '' }, placeholder) : null,
    (options || []).map((option) => {
      const entry = typeof option === 'string' ? { value: option, label: option } : option
      return h('option', { key: entry.value, value: entry.value }, entry.label)
    }),
  )
}

function Switch({ checked, onChange, label }) {
  return h('button', {
    type: 'button',
    className: 'hs-switch',
    role: 'switch',
    'aria-checked': checked ? 'true' : 'false',
    'aria-label': label,
    onClick: () => onChange(!checked),
  })
}

function Avatar({ name, size = 'normal' }) {
  return h(
    'span',
    {
      className: cls('hs-avatar', size === 'small' && 'is-small', size === 'large' && 'is-large'),
      style: { background: avatarColor(name) },
      'aria-hidden': 'true',
    },
    initials(name),
  )
}

function Chip({ children, tone, onRemove, title, onClick }) {
  return h(
    'span',
    { className: cls('hs-chip', tone && `is-${tone}`, onClick && 'is-clickable'), title, onClick, style: onClick ? { cursor: 'pointer' } : undefined },
    children,
    onRemove
      ? h('button', { type: 'button', onClick: onRemove, 'aria-label': '移除' }, h(Icon, { name: 'close', size: 11 }))
      : null,
  )
}

function Spinner({ size = 16 }) {
  return h(Icon, { name: 'refresh', size, className: 'hs-spin' })
}

function Empty({ title, hint, action }) {
  return h(
    'div',
    { className: 'hs-empty' },
    h('div', { style: { opacity: 0.6 } }, h(Logo, { size: 40 })),
    h('h3', null, title),
    hint ? h('div', { className: 'hs-small' }, hint) : null,
    action || null,
  )
}

function Section({ id, title, extra, children }) {
  return h(
    'section',
    { className: 'hs-section', id: id ? `hs-section-${id}` : undefined },
    h('h3', null, title, extra ? h('span', { className: 'hs-spacer' }) : null, extra || null),
    children,
  )
}

function PageHead({ title, sub, children }) {
  return h(
    'div',
    { className: 'hs-page-head' },
    h('div', null, h('h2', null, title), sub ? h('div', { className: 'hs-sub' }, sub) : null),
    h('span', { className: 'hs-spacer' }),
    children,
  )
}

function Tabs({ items, value, onChange }) {
  return h(
    'div',
    { className: 'hs-tabs', role: 'tablist' },
    items.map((item) =>
      h(
        'button',
        {
          key: item.value,
          type: 'button',
          role: 'tab',
          className: cls('hs-tab', value === item.value && 'is-active'),
          onClick: () => onChange(item.value),
        },
        item.label,
      ),
    ),
  )
}
/* Company archive waterfall + org chart */

    // ---------------------------------------------------------------- 05-deepseek-mark.js
// DeepSeek whale mark — geometry mirrors the installed DSH FishLogo icon.
const DEEPSEEK_LOGO_VIEWBOX = { width: 23.16, height: 17.04 }
const DEEPSEEK_LOGO_PATH = "M22.9168 1.43018C22.6713 1.31018 22.5658 1.53918 22.4223 1.65519C22.3733 1.69269 22.3318 1.74169 22.2903 1.78669C21.9317 2.1697 21.5127 2.42121 20.9657 2.39121C20.1657 2.34621 19.4827 2.59771 18.8787 3.20973C18.7502 2.45521 18.3236 2.0047 17.6746 1.71569C17.3351 1.56568 16.9916 1.41518 16.7536 1.08867C16.5876 0.856163 16.5421 0.597155 16.4591 0.341647C16.4061 0.187643 16.3536 0.0301382 16.1761 0.00363739C15.9836 -0.0263635 15.9081 0.135141 15.8326 0.270145C15.5306 0.822162 15.4136 1.43018 15.4251 2.0462C15.4516 3.43174 16.0366 4.53527 17.1991 5.3203C17.3311 5.4103 17.3651 5.5003 17.3236 5.63181C17.2441 5.90231 17.1501 6.16482 17.0671 6.43533C17.0141 6.60784 16.9351 6.64584 16.7501 6.57033C16.1121 6.30383 15.5611 5.90931 15.074 5.4328C14.2475 4.63328 13.5 3.75075 12.568 3.05973C12.349 2.89822 12.13 2.74822 11.9034 2.60522C10.9524 1.68169 12.028 0.923165 12.277 0.833162C12.5375 0.739159 12.3675 0.41615 11.5259 0.42015C10.6844 0.42365 9.91439 0.705658 8.93286 1.08117C8.78935 1.13767 8.63835 1.17867 8.48384 1.21267C7.59332 1.04367 6.66829 1.00617 5.70226 1.11517C3.88321 1.31768 2.43016 2.1777 1.36213 3.64575C0.0790928 5.4103 -0.222916 7.41536 0.146595 9.50642C0.535106 11.7105 1.66014 13.535 3.38869 14.9616C5.18125 16.4406 7.24581 17.1657 9.60138 17.0266C11.0319 16.9441 12.6245 16.7526 14.421 15.2321C14.874 15.4576 15.3496 15.5476 16.1381 15.6151C16.7456 15.6716 17.3306 15.5851 17.7836 15.4911C18.4931 15.3411 18.4441 14.6841 18.1876 14.5636C16.1081 13.595 16.5646 13.9891 16.1496 13.67C17.2061 12.42 18.8202 10.1979 19.3182 7.17235C19.3672 6.83834 19.4297 6.36783 19.4222 6.09732C19.4182 5.93231 19.4562 5.86831 19.6447 5.84931C20.1657 5.78931 20.6712 5.64681 21.1357 5.3913C22.4833 4.65528 23.0268 3.44624 23.1548 1.9972C23.1738 1.77569 23.1508 1.54668 22.9168 1.43018ZM11.1749 14.4736C9.15936 12.889 8.18184 12.3675 7.77832 12.39C7.40081 12.4125 7.46881 12.8445 7.55182 13.126C7.63882 13.404 7.75182 13.5955 7.91033 13.8396C8.01983 14.0011 8.09533 14.2411 7.80083 14.4216C7.15181 14.8231 6.02327 14.2866 5.97027 14.2601C4.65673 13.4865 3.5587 12.4655 2.78467 11.069C2.03715 9.72493 1.60314 8.28289 1.53164 6.74384C1.51264 6.37233 1.62214 6.24082 1.99215 6.17332C2.47916 6.08332 2.98118 6.06432 3.46769 6.13582C5.52476 6.43633 7.27581 7.35586 8.74385 8.8129C9.58188 9.64243 10.2159 10.634 10.8689 11.6025C11.5634 12.631 12.3105 13.611 13.262 14.4146C13.598 14.6961 13.866 14.9101 14.1225 15.0681C13.349 15.1546 12.058 15.1731 11.1749 14.4746L11.1749 14.4736ZM12.141 8.25988C12.141 8.09488 12.273 7.96338 12.439 7.96338C12.4765 7.96338 12.5105 7.97088 12.541 7.98188C12.5825 7.99688 12.6205 8.01938 12.6505 8.05338C12.7035 8.10588 12.7335 8.18088 12.7335 8.25988C12.7335 8.42489 12.6015 8.55639 12.4355 8.55639C12.2695 8.55639 12.141 8.42489 12.141 8.25988ZM15.1415 9.79893C14.949 9.87793 14.7565 9.94544 14.5715 9.95294C14.2845 9.96794 13.9715 9.85143 13.8015 9.70893C13.5375 9.48742 13.3485 9.36342 13.2695 8.97691C13.2355 8.8119 13.2545 8.55639 13.2845 8.40989C13.3525 8.09438 13.277 7.89187 13.0545 7.70787C12.8735 7.55786 12.643 7.51636 12.39 7.51636C12.2955 7.51636 12.209 7.47486 12.1445 7.44136C12.039 7.38886 11.9519 7.25735 12.035 7.09585C12.0615 7.04335 12.19 6.91584 12.22 6.89334C12.5635 6.69784 12.9595 6.76184 13.326 6.90834C13.6655 7.04735 13.9225 7.30236 14.292 7.66287C14.6695 8.09838 14.7375 8.21838 14.9525 8.54539C15.1225 8.8009 15.277 9.06341 15.3831 9.36392C15.4471 9.55142 15.3641 9.70493 15.1415 9.79893Z"

function DeepSeekMark({ size = 20, className }) {
  return h(
    'svg',
    {
      width: size,
      height: (size * DEEPSEEK_LOGO_VIEWBOX.height) / DEEPSEEK_LOGO_VIEWBOX.width,
      viewBox: `0 0 ${DEEPSEEK_LOGO_VIEWBOX.width} ${DEEPSEEK_LOGO_VIEWBOX.height}`,
      fill: 'none',
      className,
      'aria-hidden': 'true',
    },
    h('path', { d: DEEPSEEK_LOGO_PATH, fill: 'currentColor' }),
  )
}

    // ---------------------------------------------------------------- 10-list.js
/**
 * HireSynapse client — list pages, cell editing and the shared field editors.
 */

const FILTER_OPS = {
  text: ['contains', 'is', 'isNot', 'empty', 'notEmpty'],
  longtext: ['contains', 'empty', 'notEmpty'],
  phone: ['contains', 'is', 'empty', 'notEmpty'],
  email: ['contains', 'is', 'empty', 'notEmpty'],
  url: ['contains', 'is', 'empty', 'notEmpty'],
  number: ['is', 'gt', 'lt', 'empty', 'notEmpty'],
  date: ['is', 'gt', 'lt', 'empty', 'notEmpty'],
  select: ['is', 'isNot', 'empty', 'notEmpty'],
  tags: ['contains', 'anyOf', 'empty', 'notEmpty'],
  taxonomy: ['is', 'anyOf', 'empty', 'notEmpty'],
  taxonomy_domain: ['is', 'isNot', 'empty', 'notEmpty'],
  ref: ['is', 'isNot', 'empty', 'notEmpty'],
  entity: ['is', 'isNot', 'empty', 'notEmpty'],
  json: [],
  bool: ['is', 'empty', 'notEmpty'],
}

function opsForField(field) {
  if (field && field.type === 'ref' && field.multiple) return ['anyOf', 'is', 'isNot', 'empty', 'notEmpty']
  return FILTER_OPS[field && field.type] || ['contains', 'is', 'empty', 'notEmpty']
}

function opLabel(t, op) {
  if (op === 'empty') return t('list.emptyOp')
  if (op === 'notEmpty') return t('list.notEmpty')
  return t(`list.${op}`)
}

function JsonDraft({ value, onChange }) {
  const [text, setText] = useState(value ? JSON.stringify(value, null, 2) : '')
  const [error, setError] = useState('')
  return h(
    'div',
    { className: 'hs-col' },
    h(TextArea, {
      value: text,
      rows: 6,
      placeholder: '[{"company":"","title":""}]',
      onChange: (next) => {
        setText(next)
        if (!next.trim()) {
          setError('')
          onChange(null)
          return
        }
        try {
          onChange(JSON.parse(next))
          setError('')
        } catch {
          setError('JSON 格式尚未完成')
        }
      },
    }),
    error ? h('div', { className: 'hs-tiny hs-error' }, error) : null,
  )
}

function fieldOptions(field, rules) {
  if (!field) return []
  if (Array.isArray(field.options)) return field.options
  if (field.optionsFrom === 'stages') return (rules.stages || []).map((stage) => stage.label || stage.id)
  if (field.optionsFrom === 'failReasons') return rules.failReasons || []
  return []
}

function TaxonomyPicker({ taxonomy, value, max = 3, onChange }) {
  const map = taxNodeMap(taxonomy)
  const selected = (Array.isArray(value) ? value : []).map((item) => (typeof item === 'string' ? item : item && item.id)).filter(Boolean)
  const emit = (ids) => onChange(ids.map((id) => ({ id, label: map.get(id)?.node.label || id })))
  const toggle = (id) => {
    if (selected.includes(id)) emit(selected.filter((entry) => entry !== id))
    else if (selected.length < max) emit([...selected, id])
  }
  const domains = taxDomains(taxonomy)
  if (!domains.length) return h('div', { className: 'hs-small hs-muted' }, '还没有标签')
  return h(
    'div',
    { className: 'hs-taxonomy-picker' },
    domains.map((domain) =>
      h(
        'div',
        { key: domain.id },
        h('div', { className: 'domain-title', style: domain.color ? { color: domain.color } : undefined }, h('span', { className: 'dot' }), domain.label),
        (Array.isArray(domain.children) ? domain.children : []).filter((node) => !node.archived).map((node) =>
          h(
            'label',
            { key: node.id, className: 'hs-taxonomy-option' },
            h('input', {
              type: 'checkbox',
              checked: selected.includes(node.id),
              disabled: !selected.includes(node.id) && selected.length >= max,
              onChange: () => toggle(node.id),
            }),
            h('span', null, node.label),
          ),
        ),
      ),
    ),
    h('div', { className: 'hs-tiny hs-muted', style: { padding: '2px 2px 0' } }, `${selected.length}/${max}`),
  )
}

function toneForValue(fieldId, value) {
  const text = valueLabel(value)
  if (/开放|合作中|进行中|已入职|入职|通过|成功|active|won/.test(text)) return 'good'
  if (/暂停|关闭|淘汰|放弃|失败|黑名单|lost|已过保/.test(text)) return 'bad'
  if (/待沟通|新入库|潜客|试单|Offer|面试中|推荐中|沟通中/.test(text)) return 'warn'
  return ''
}

function statusChip(fieldId, value) {
  const tone = toneForValue(fieldId, value)
  return h(Chip, { tone: tone || undefined }, valueLabel(value))
}

const REF_PALETTE = ['#1D9BF0', '#7856FF', '#00BA7C', '#FF7A00', '#F91880', '#0084B4', '#7C3AED', '#0E7490', '#D97706', '#0F766E', '#BE185D']

function refColor(value) {
  const seed = String((value && (value.id || value.label)) || valueLabel(value) || '')
  let hash = 0
  for (let index = 0; index < seed.length; index += 1) hash = (hash * 31 + seed.charCodeAt(index)) >>> 0
  return REF_PALETTE[hash % REF_PALETTE.length]
}

function refBackground(value) {
  return `color-mix(in srgb, ${refColor(value)} 18%, transparent)`
}

function CellRef({ value }) {
  const label = valueLabel(value)
  if (!label) return null
  return h('span', { className: 'hs-cell-ref', style: { background: refBackground(value) }, title: label }, label)
}

function defaultColumnWidth(column) {
  const field = column.field
  if (!field) return 200
  if (field.type === 'phone' || field.type === 'email') return 160
  if (field.type === 'tags') return 200
  if (field.type === 'taxonomy_domain') return 150
  if (field.type === 'taxonomy') return 240
  if (field.type === 'select') return 120
  if (field.type === 'number') return 100
  if (field.type === 'ref' || field.type === 'entity') return 160
  return 140
}

function useColumnWidths(storageKey, columns, widthFor = defaultColumnWidth) {
  const [widths, setWidths] = useState(() => {
    let stored = {}
    try {
      stored = JSON.parse(localStorage.getItem(`hiresynapse.colWidths.${storageKey}`) || '{}') || {}
    } catch {}
    const next = {}
    for (const column of columns) {
      const saved = Number(stored[column.id])
      let width = saved > 0 ? Math.max(72, saved) : widthFor(column)
      if (column.field && column.field.type === 'taxonomy' && width < 220) width = 220
      if (column.field && column.field.type === 'taxonomy_domain' && width < 150) width = 150
      next[column.id] = width
    }
    return next
  })
  useEffect(() => {
    try {
      localStorage.setItem(`hiresynapse.colWidths.${storageKey}`, JSON.stringify(widths))
    } catch {}
  }, [widths, storageKey])
  const widthOf = (column) => widths[column.id] || widthFor(column)
  const resize = (column, width) => {
    const minimum = column.field && column.field.type === 'taxonomy_domain' ? 150 : 72
    setWidths((prev) => ({ ...prev, [column.id]: Math.max(minimum, Math.round(width)) }))
  }
  const reset = (column) => setWidths((prev) => ({ ...prev, [column.id]: widthFor(column) }))
  return { widthOf, resize, reset }
}

function ResizableTh({ width, label, hint, onResize, onReset, draggable = false, dragging = false, dragOver = false, onDragStart, onDragOver, onDrop, onDragEnd }) {
  const start = useRef(null)
  const begin = (event) => {
    event.preventDefault()
    event.stopPropagation()
    start.current = { x: event.clientX, width }
    const move = (moveEvent) => {
      if (start.current) onResize(start.current.width + moveEvent.clientX - start.current.x)
    }
    const end = () => {
      start.current = null
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', end)
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', end)
    document.body.style.cursor = 'col-resize'
    document.body.style.userSelect = 'none'
  }
  return h(
    'th',
    {
      style: { width },
      className: cls(draggable && 'is-draggable', dragging && 'is-dragging', dragOver && 'is-drag-over'),
      draggable: draggable || undefined,
      onDragStart, onDragOver, onDrop, onDragEnd,
    },
    h('span', { className: 'hs-th-label', title: label }, draggable ? h('span', { className: 'hs-th-grip', 'aria-hidden': 'true' }, '⋮⋮') : null, label),
    h('span', {
      className: 'hs-col-resize',
      title: hint,
      onPointerDown: begin,
      onDragStart: (event) => event.preventDefault(),
      onDoubleClick: (event) => {
        event.preventDefault()
        event.stopPropagation()
        onReset()
      },
    }),
  )
}

function CellStatus({ fieldId, value, tone }) {
  const label = valueLabel(value)
  if (!label) return null
  const resolved = tone || toneForValue(fieldId, value)
  return h('span', { className: cls('hs-cell-status', resolved && `is-${resolved}`) }, h('span', { className: 'dot' }), label)
}

function SearchBox({ value, onChange, placeholder, t }) {
  return h(
    'div',
    { className: 'hs-search' },
    h('span', { className: 'hs-search-icon' }, h(Icon, { name: 'search', size: 15 })),
    h('input', {
      className: 'hs-input',
      value: value || '',
      placeholder: placeholder || t('list.search'),
      'aria-label': placeholder || t('list.search'),
      onChange: (event) => onChange(event.target.value),
    }),
  )
}

function EntityRefPicker({ api, type, value, onChange, t, autoFocus }) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(autoFocus || false)
  const [results, setResults] = useState([])
  const debounced = useDebounced(query, 220)
  const anchorRef = useRef(null)
  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])
  useEffect(() => {
    if (!open) return undefined
    const onDown = (event) => {
      if (anchorRef.current && !anchorRef.current.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', onDown, true)
    return () => document.removeEventListener('pointerdown', onDown, true)
  }, [open])
  useEffect(() => {
    let cancelled = false
    if (!open) return undefined
    api
      .call('entities/search', { type, query: debounced, limit: 12 })
      .then((rows) => {
        if (!cancelled) setResults(rows || [])
      })
      .catch(() => {
        if (!cancelled) setResults([])
      })
    return () => {
      cancelled = true
    }
  }, [api, type, debounced, open])
  const current = value && value.label ? value.label : ''
  return h(
    'div',
    { style: { position: 'relative' }, ref: anchorRef },
    h(Input, {
      value: open ? query : current,
      placeholder: t(`nav.${type}`) || type,
      autoFocus,
      onFocus: () => {
        setOpen(true)
        setQuery('')
      },
      onChange: (next) => {
        setQuery(next)
        setOpen(true)
        if (!next) onChange(null)
      },
    }),
    open
      ? h(
          'div',
          {
            className: 'hs-popover',
            style: { position: 'absolute', left: 0, right: 0, top: 'calc(100% + 4px)', width: 'auto', maxHeight: 260 },
          },
          results.length === 0
            ? h('div', { className: 'hs-empty-small' }, t('common.none'))
            : results.map((row) =>
                h(
                  'button',
                  {
                    key: row.id,
                    type: 'button',
                    className: 'hs-menu-item',
                    onClick: () => {
                      onChange({ id: row.id, label: row.title })
                      setOpen(false)
                      setQuery('')
                    },
                  },
                  h('span', { className: 'hs-ellipsis' }, row.title),
                ),
              ),
        )
      : null,
  )
}

function FieldEditor({ field, value, onChange, rules, api, t, onEnter }) {
  const options = fieldOptions(field, rules)
  if (field.derived) return h('div', { className: 'hs-input', style: { opacity: 0.7 } }, value === undefined || value === null || value === '' ? '—' : String(value))
  if (field.type === 'longtext') {
    return h(TextArea, { value: value || '', rows: 4, onChange, onKeyDown: onEnter, autoFocus: true })
  }
  if (field.type === 'number') {
    return h(Input, { value: value === undefined || value === null ? '' : value, type: 'number', onChange: (next) => onChange(next === '' ? null : Number(next)), onKeyDown: onEnter })
  }
  if (field.type === 'date') {
    return h(Input, { value: value ? String(value).slice(0, 10) : '', type: 'date', onChange, onKeyDown: onEnter })
  }
  if (field.type === 'select') {
    return h(Select, { value: value || '', options, placeholder: t('common.select'), onChange: (next) => {
      onChange(next)
      if (onEnter) onEnter({ key: 'Enter' })
    } })
  }
  if (field.type === 'taxonomy_domain') {
    const domains = taxDomains(rules && rules.taxonomy)
    return h(Select, {
      value: value || '',
      options: domains.map((domain) => ({ value: domain.id, label: domain.label })),
      placeholder: t('common.select'),
      onChange: (next) => onChange(next || null),
    })
  }
  if (field.type === 'taxonomy') {
    return h(TaxonomyPicker, { taxonomy: rules && rules.taxonomy, value, max: Number(field.max || 3), onChange })
  }
  if (field.type === 'tags' || field.type === 'multiselect') {
    return h(MultiValueInput, { value, onChange, placeholder: t('common.separatorHint'), onKeyDown: onEnter })
  }
  if (field.type === 'bool') {
    return h(Switch, { checked: Boolean(value), onChange, label: field.label })
  }
  if (field.type === 'json') {
    return h(JsonDraft, { value, onChange })
  }
  if (field.type === 'entity') {
    return h(EntityRefPicker, {
      api,
      type: field.entity,
      value: value && value.id ? value : null,
      onChange,
      t,
      autoFocus: true,
    })
  }
  if (field.type === 'ref') {
    if (field.multiple) return h(RefMultiPicker, { api, t, field, value, onChange })
    const listId = `hs-dict-${field.dict}`
    return h(
      'div',
      null,
      h('input', {
        className: 'hs-input',
        list: listId,
        value: valueLabel(value),
        onKeyDown: onEnter,
        onChange: (event) => onChange(event.target.value),
        autoFocus: true,
      }),
      h(RefDatalist, { api, dict: field.dict, listId }),
    )
  }
  return h(Input, { value: value === undefined || value === null ? '' : value, onChange, onKeyDown: onEnter, autoFocus: true })
}

function RefMultiPicker({ api, t, field, value, onChange }) {
  const [entries, setEntries] = useState([])
  const [query, setQuery] = useState('')
  const [busy, setBusy] = useState(false)
  const toast = useToast()
  const selected = (Array.isArray(value) ? value : value ? [value] : []).filter(Boolean)
  useEffect(() => {
    let cancelled = false
    api
      .call('dict/entries', { dict: field.dict, limit: 500 })
      .then((rows) => { if (!cancelled) setEntries(rows || []) })
      .catch(() => {})
    return () => { cancelled = true }
  }, [api, field.dict])
  const selectedLabels = [...new Set(selected.map((item) => valueLabel(item)).filter(Boolean))]
  const selectedLabelSet = new Set(selectedLabels)
  const needle = query.trim().toLowerCase()
  const options = entries
    .filter((entry) => !selectedLabelSet.has(entry.canonical))
    .filter((entry) => !needle || String(entry.canonical).toLowerCase().includes(needle))
    .slice(0, 30)
  const exact = entries.find((entry) => String(entry.canonical).toLowerCase() === needle)
  const add = (entry) => {
    if (!entry || selectedLabelSet.has(entry.canonical)) return
    onChange([...selected, { dict: field.dict, id: entry.id, label: entry.canonical }])
    setQuery('')
  }
  const remove = (label) => {
    onChange(selected.filter((item) => valueLabel(item) !== label))
  }
  const create = async () => {
    const valueText = query.trim()
    if (!valueText || busy) return
    if (exact) {
      add(exact)
      return
    }
    setBusy(true)
    try {
      const entry = await api.call('dict/upsert', { dict: field.dict, canonical: valueText, status: 'verified' })
      setEntries((prev) => prev.some((item) => item.id === entry.id) ? prev : [...prev, entry])
      add(entry)
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setBusy(false)
    }
  }
  return h(
    'div',
    { className: 'hs-ref-picker' },
    h(
      'div',
      { className: 'hs-ref-picker-values' },
      selectedLabels.length
        ? selectedLabels.map((label) => h(Chip, { key: label, onRemove: () => remove(label) }, label))
        : h('span', { className: 'hs-ref-picker-hint' }, field.label),
    ),
    h(Input, {
      value: query,
      onChange: setQuery,
      placeholder: `${t('common.search')} / ${t('common.create')}`,
      onKeyDown: (event) => {
        if (event.key !== 'Enter') return
        event.preventDefault()
        if (exact) add(exact)
        else void create()
      },
    }),
    query.trim()
      ? h(
          'div',
          { className: 'hs-ref-picker-options' },
          options.length
            ? options.map((entry) => h(
                'button',
                { key: entry.id, type: 'button', className: 'hs-ref-picker-option', onClick: () => add(entry) },
                h(Icon, { name: 'plus', size: 13 }),
                h('span', null, entry.canonical),
              ))
            : null,
          !exact
            ? h(
                'button',
                { type: 'button', className: 'hs-ref-picker-option is-create', onClick: () => void create(), disabled: busy },
                h(Icon, { name: busy ? 'refresh' : 'plus', size: 13, className: busy ? 'hs-spin' : undefined }),
                h('span', null, `${t('common.create')} “${query.trim()}”`),
              )
            : null,
        )
      : null,
  )
}

function RefDatalist({ api, dict, listId }) {
  const [entries, setEntries] = useState([])
  useEffect(() => {
    let cancelled = false
    api
      .call('dict/entries', { dict, limit: 300 })
      .then((rows) => {
        if (!cancelled) setEntries(rows || [])
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [api, dict])
  return h('datalist', { id: listId }, entries.map((entry) => h('option', { key: entry.id, value: entry.canonical })))
}

function CellEditor({ anchor, field, value, api, rules, t, onSave, onCancel }) {
  const [draft, setDraft] = useState(value === undefined ? null : value)
  const save = () => onSave(draft)
  return h(
    Popover,
    { anchor, onClose: onCancel, width: 300 },
    h('h4', null, field.label),
    h(
      'div',
      { className: 'hs-inline-editor' },
      h(FieldEditor, {
        field,
        value: draft,
        onChange: setDraft,
        rules,
        api,
        t,
        onEnter: (event) => {
          if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault()
            save()
          }
        },
      }),
      h(
        'div',
        { className: 'hs-row' },
        h(Btn, { size: 'small', variant: 'ghost', onClick: onCancel }, t('detail.cancel')),
        h(Btn, { size: 'small', variant: 'primary', onClick: save }, t('detail.save')),
      ),
    ),
  )
}

function ColumnsPicker({ anchor, fields, columns, onChange, onClose, t }) {
  const visible = columns.filter((id) => fields.some((field) => field.id === id))
  const hidden = fields.filter((field) => !visible.includes(field.id) && !field.hidden)
  const toggle = (id) => {
    if (visible.includes(id)) {
      if (visible.length <= 1) return
      onChange(visible.filter((entry) => entry !== id))
    } else {
      onChange([...visible, id])
    }
  }
  const move = (id, direction) => {
    const index = visible.indexOf(id)
    const next = [...visible]
    const target = index + direction
    if (target < 0 || target >= next.length) return
    ;[next[index], next[target]] = [next[target], next[index]]
    onChange(next)
  }
  return h(
    Popover,
    { anchor, onClose, width: 280 },
    h('h4', null, t('list.columns')),
    h('div', { className: 'hs-tiny hs-muted', style: { marginBottom: 5 } }, '拖动表格表头可以调整列顺序'),
    visible.map((id) =>
      h(
        'div',
        { key: id, className: 'hs-row', style: { padding: '3px 2px' } },
        h('input', { type: 'checkbox', checked: true, onChange: () => toggle(id) }),
        h('span', { className: 'hs-small hs-spacer' }, (fields.find((field) => field.id === id) || {}).label || id),
        h(IconBtn, { name: 'chevronLeft', label: t('common.moveUp'), size: 13, onClick: () => move(id, -1) }),
        h(IconBtn, { name: 'chevronRight', label: t('common.moveDown'), size: 13, onClick: () => move(id, 1) }),
      ),
    ),
    hidden.length ? h('div', { style: { borderTop: '1px solid var(--dsw-alias-border-l1)', margin: '6px 0', paddingTop: 6 } }) : null,
    hidden.map((field) =>
      h(
        'label',
        { key: field.id, className: 'hs-row', style: { padding: '3px 2px', cursor: 'pointer' } },
        h('input', { type: 'checkbox', checked: false, onChange: () => toggle(field.id) }),
        h('span', { className: 'hs-small' }, field.label),
      ),
    ),
  )
}

function FilterPicker({ anchor, fields, rules, api, t, onAdd, onClose }) {
  const first = fields[0]
  const [fieldId, setFieldId] = useState(first ? first.id : '')
  const field = fields.find((entry) => entry.id === fieldId) || first
  const [op, setOp] = useState(opsForField(field)[0])
  const [value, setValue] = useState('')
  useEffect(() => {
    setOp(opsForField(field)[0])
    setValue('')
  }, [fieldId])
  const options = fieldOptions(field, rules)
  return h(
    Popover,
    { anchor, onClose, width: 300 },
    h('h4', null, t('list.addFilter')),
    h(
      'div',
      { className: 'hs-col' },
      h(Select, { value: fieldId, onChange: setFieldId, options: fields.map((entry) => ({ value: entry.id, label: entry.label })) }),
      h(Select, { value: op, onChange: setOp, options: opsForField(field).map((entry) => ({ value: entry, label: opLabel(t, entry) })) }),
      op === 'empty' || op === 'notEmpty'
        ? null
        : options.length
          ? h(Select, { value: value, onChange: setValue, options, placeholder: t('common.select') })
          : h(FieldEditor, {
              field,
              value,
              onChange: (next) => setValue(Array.isArray(next) ? next.map((item) => (item && item.id) || item) : next && next.label ? next.label : next),
              rules,
              api,
              t,
            }),
      h(
        'div',
        { className: 'hs-row' },
        h(Btn, { size: 'small', onClick: onClose, variant: 'ghost' }, t('common.cancel')),
        h(Btn, {
          size: 'small',
          variant: 'primary',
          onClick: () => {
            if (!field) return
            if (op !== 'empty' && op !== 'notEmpty' && (value === '' || value === null || value === undefined)) return
            onAdd({ field: field.id, op, value: op === 'empty' || op === 'notEmpty' ? '' : value })
            onClose()
          },
        }, t('common.add')),
      ),
    ),
  )
}

function SortPicker({ anchor, fields, sort, onChange, onClose, t }) {
  return h(
    Popover,
    { anchor, onClose, width: 260 },
    h('h4', null, t('list.sort')),
    h(Select, {
      value: sort && sort.field ? sort.field : 'updated_at',
      onChange: (field) => onChange({ field, dir: sort && sort.dir === 'asc' ? 'asc' : 'desc' }),
      options: [{ value: 'updated_at', label: t('list.sortUpdated') }, { value: 'created_at', label: t('list.sortCreated') }, { value: 'title', label: t('list.sortTitle') }, ...fields.map((field) => ({ value: field.id, label: field.label }))],
    }),
    h(
      'div',
      { style: { marginTop: 8 } },
      h(Select, {
        value: sort && sort.dir ? sort.dir : 'desc',
        onChange: (dir) => onChange({ field: (sort && sort.field) || 'updated_at', dir }),
        options: [{ value: 'desc', label: t('list.desc') }, { value: 'asc', label: t('list.asc') }],
      }),
    ),
  )
}

function useListPage({ api, t, type, rules, initialView, onTotal }) {
  const fields = (rules.fields && rules.fields[type]) || []
  const firstFieldId = fields.find((field) => field.list)?.id || 'name'
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebounced(query, 260)
  const [filters, setFilters] = useState(initialView && Array.isArray(initialView.config.filters) ? initialView.config.filters : [])
  const [sort, setSort] = useState(initialView && initialView.config.sort ? initialView.config.sort : { field: 'updated_at', dir: 'desc' })
  const [columns, setColumns] = useState(
    initialView && Array.isArray(initialView.config.columns) && initialView.config.columns.length
      ? initialView.config.columns
      : fields.filter((field) => field.list).map((field) => field.id),
  )
  const [rows, setRows] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const requestRef = useRef(0)
  const [error, setError] = useState('')
  const [offset, setOffset] = useState(0)
  const limit = 50
  const load = useCallback(
    async (nextOffset = 0, append = false) => {
      const requestId = ++requestRef.current
      setLoading(true)
      setError('')
      try {
        const page = await api.call('entities/list', { type, query: debouncedQuery, filters, sort, limit, offset: nextOffset })
        if (requestId !== requestRef.current) return
        setRows((prev) => (append ? [...prev, ...page.items] : page.items))
        setTotal(page.total)
        setOffset(nextOffset)
        if (onTotal) onTotal(page.total)
      } catch (err) {
        if (requestId !== requestRef.current) return
        setError(String(err.message || err))
      } finally {
        if (requestId === requestRef.current) setLoading(false)
      }
    },
    [api, type, debouncedQuery, filters, sort],
  )
  useEffect(() => {
    void load(0, false)
  }, [load])
  useEffect(() => () => { requestRef.current += 1 }, [])
  return {
    fields,
    query,
    setQuery,
    filters,
    setFilters,
    sort,
    setSort,
    columns,
    setColumns,
    rows,
    setRows,
    total,
    loading,
    error,
    load,
    offset,
    limit,
    firstFieldId,
  }
}

function EntityCell({ field, value, t, taxonomy, primaryDomain = '' }) {
  if (field.type === 'taxonomy_domain') {
    return value ? h(DomainPill, { taxonomy, value }) : null
  }
  if (field.type === 'taxonomy') {
    return h(TaxonomyPills, { taxonomy, value, primaryDomain, max: 3 })
  }
  if (field.type === 'tags') {
    const items = Array.isArray(value) ? value : []
    if (!items.length) return null
    const shown = items.slice(0, 3)
    return h(
      'span',
      { className: 'hs-cell-tags', title: items.join('、') },
      shown.map((item) => h('span', { key: item, className: 'hs-cell-ref', style: { background: refBackground(item) } }, item)),
      items.length > shown.length ? h('span', { className: 'hs-cell-ref', style: { background: refBackground('more') } }, `+${items.length - shown.length}`) : null,
    )
  }
  if (field.type === 'ref' || field.type === 'entity') {
    return h(CellRef, { value })
  }
  if (field.id === 'status' || field.id === 'stage' || field.id === 'urgency') {
    return valueLabel(value) ? h(CellStatus, { fieldId: field.id, value }) : null
  }
  const text = formatFieldValue(field, value)
  return text ? h('span', { className: 'hs-cell-line', title: text }, text) : null
}

function EntityListPage({ api, t, type, rules, views, onOpen, onChanged }) {
  const initialView = (views || []).find((view) => view.type === type) || null
  const list = useListPage({ api, t, type, rules, initialView })
  const savedView = useRef(null)
  if (savedView.current === null && initialView) savedView.current = initialView
  const saveChain = useRef(Promise.resolve())
  const persistView = (patch) => {
    saveChain.current = saveChain.current.then(async () => {
      try {
        const view = savedView.current
        const config = { ...((view && view.config) || {}), ...patch }
        const saved = await api.call(
          'views/save',
          view
            ? { id: view.id, name: view.name, config }
            : { type, name: t('list.defaultView'), config },
        )
        if (saved) {
          let nextConfig = {}
          try {
            nextConfig = typeof saved.config === 'string' ? JSON.parse(saved.config) : saved.config || {}
          } catch {}
          savedView.current = { id: saved.id, name: saved.name, config: nextConfig }
          if (onChanged) void onChanged()
        }
      } catch (error) {
        toast(String(error.message || error), 'error')
      }
    })
    return saveChain.current
  }
  const updateFilters = (next) => {
    list.setFilters(next)
    void persistView({ filters: next })
  }
  const updateSort = (next) => {
    list.setSort(next)
    void persistView({ sort: next })
  }
  const [dragColumnId, setDragColumnId] = useState('')
  const [dragOverColumnId, setDragOverColumnId] = useState('')
  const reorderColumns = (source, target) => {
    if (!source || !target || source === target) return
    const next = list.columns.slice()
    const from = next.indexOf(source)
    const to = next.indexOf(target)
    if (from < 0 || to < 0) return
    const [moved] = next.splice(from, 1)
    next.splice(to, 0, moved)
    list.setColumns(next)
    void persistView({ columns: next })
  }
  const [anchor, setAnchor] = useState(null)
  const [editor, setEditor] = useState(null)
  const [newOpen, setNewOpen] = useState(false)
  const [importOpen, setImportOpen] = useState(false)
  const toast = useToast()
  const openCell = (event, row, field) => {
    event.stopPropagation()
    setAnchor(event.currentTarget)
    setEditor({ row, field, value: row.data ? row.data[field.id] : undefined })
  }
  const saveCell = async (value) => {
    if (!editor) return
    try {
      const payload = { [editor.field.id]: value === undefined ? null : value }
      await api.call('entities/update', { id: editor.row.id, data: payload })
      setEditor(null)
      setAnchor(null)
      await list.load(0, false)
      if (onChanged) onChanged()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  const createFields = list.fields.filter((field) => !field.hidden && !field.derived && !field.archiveOnly)
  const visibleFields = list.columns.map((id) => list.fields.find((field) => field.id === id)).filter((field) => field && field.id !== list.firstFieldId && !field.archiveOnly)
  const tableColumns = [
    { id: list.firstFieldId, label: list.fields.find((field) => field.id === list.firstFieldId)?.label || '' },
    ...visibleFields.map((field) => ({ id: field.id, label: field.label, field })),
  ]
  const { widthOf, resize, reset } = useColumnWidths(`entity.${type}`, tableColumns)
  return h(
    'div',
    { className: 'hs-page hs-list-page' },
    h(
      'div',
      { className: 'hs-toolbar' },
      h(SearchBox, { value: list.query, onChange: list.setQuery, t }),
      h(Btn, {
        size: 'small',
        icon: 'filter',
        onClick: (event) => setAnchor({ kind: 'filter', el: event.currentTarget }),
      }, t('list.filter')),
      h(Btn, { size: 'small', icon: 'columns', onClick: (event) => setAnchor({ kind: 'columns', el: event.currentTarget }) }, t('list.columns')),
      h(Btn, { size: 'small', icon: 'sort', onClick: (event) => setAnchor({ kind: 'sort', el: event.currentTarget }) }, t('list.sort')),
      list.filters.length ? h(Btn, { size: 'small', variant: 'ghost', icon: 'close', onClick: () => updateFilters([]) }, t('list.clearFilters')) : null,
      list.sort && (list.sort.field !== 'updated_at' || list.sort.dir !== 'desc') ? h(Btn, { size: 'small', variant: 'ghost', icon: 'refresh', onClick: () => updateSort({ field: 'updated_at', dir: 'desc' }) }, t('list.clearSort')) : null,
      h('span', { className: 'hs-spacer' }),
      h(Btn, { size: 'small', icon: 'sparkles', onClick: () => setImportOpen(true) }, t('company.import')),
      h(Btn, { size: 'small', icon: 'plus', variant: 'primary', onClick: () => setNewOpen(true) }, t('list.add')),
    ),
    list.filters.length
      ? h(
          'div',
          { className: 'hs-row hs-wrap', style: { marginBottom: 10 } },
          list.filters.map((filter, index) => {
            const field = list.fields.find((entry) => entry.id === filter.field)
            return h(
              Chip,
              {
                key: `${filter.field}-${index}`,
                tone: 'accent',
                onRemove: () => updateFilters(list.filters.filter((_, i) => i !== index)),
              },
              `${field ? field.label : filter.field} ${opLabel(t, filter.op)}${
                filter.op === 'empty' || filter.op === 'notEmpty'
                  ? ''
                  : ` ${
                      field && field.type === 'taxonomy'
                        ? (Array.isArray(filter.value) ? filter.value : []).map((id) => taxPath(rules.taxonomy, id)).join('、')
                        : field && field.type === 'taxonomy_domain'
                          ? (taxDomains(rules.taxonomy).find((domain) => domain.id === filter.value) || {}).label || filter.value
                          : valueLabel(filter.value)
                    }`
              }`,
            )
          }),
        )
      : null,
    list.error ? h('div', { className: 'hs-error', style: { marginBottom: 10 } }, list.error) : null,
    h(
      'div',
      { className: 'hs-table-wrap' },
      list.loading && list.rows.length === 0
        ? h('div', { className: 'hs-empty-small' }, t('list.loading'))
        : list.rows.length === 0
          ? h(Empty, { title: t('list.empty'), hint: t('list.emptyHint'), action: h(Btn, { size: 'small', variant: 'primary', icon: 'plus', onClick: () => setNewOpen(true) }, t('list.add')) })
          : h(
              'table',
              { className: 'hs-table', style: { minWidth: tableColumns.reduce((sum, column) => sum + widthOf(column), 0) } },
              h('colgroup', null, tableColumns.map((column) => h('col', { key: column.id, style: { width: widthOf(column) } }))),
              h(
                'thead',
                null,
                h(
                  'tr',
                  null,
                  tableColumns.map((column) => {
                    const movable = column.id !== list.firstFieldId
                    return h(ResizableTh, {
                      key: column.id,
                      width: widthOf(column),
                      label: column.label,
                      hint: t('list.resizeHint'),
                      draggable: movable,
                      dragging: dragColumnId === column.id,
                      dragOver: dragOverColumnId === column.id,
                      onDragStart: movable ? (event) => { try { event.dataTransfer.effectAllowed = 'move'; event.dataTransfer.setData('text/plain', column.id) } catch {}; setDragColumnId(column.id) } : undefined,
                      onDragOver: movable ? (event) => { if (!dragColumnId || dragColumnId === column.id) return; event.preventDefault(); try { event.dataTransfer.dropEffect = 'move' } catch {}; setDragOverColumnId(column.id) } : undefined,
                      onDrop: movable ? (event) => { event.preventDefault(); reorderColumns(dragColumnId, column.id); setDragColumnId(''); setDragOverColumnId('') } : undefined,
                      onDragEnd: movable ? () => { setDragColumnId(''); setDragOverColumnId('') } : undefined,
                      onResize: (width) => resize(column, width),
                      onReset: () => reset(column),
                    })
                  }),
                ),
              ),
              h(
                'tbody',
                null,
                list.rows.map((row) =>
                  h(
                    'tr',
                    { key: row.id, tabIndex: 0, onClick: () => onOpen({ name: 'detail', type, id: row.id }), onKeyDown: (event) => { if (event.key === 'Enter') onOpen({ name: 'detail', type, id: row.id }) } },
                    h(
                      'td',
                      { className: 'hs-cell-title' },
                      h('span', { className: 'hs-ellipsis', style: { fontWeight: 600 }, title: row.title }, row.title),
                    ),
                    visibleFields.map((field) =>
                      h(
                        'td',
                        {
                          key: field.id,
                          style: { minWidth: field.id === list.firstFieldId ? 140 : 110 },
                          onClick: (event) => openCell(event, row, field),
                          title: field.label,
                        },
                        h(EntityCell, { field, value: row.data ? row.data[field.id] : undefined, t, taxonomy: rules.taxonomy, primaryDomain: row.data ? row.data.domain : '' }) || h('span', { className: 'hs-cell-empty' }, '—'),
                      ),
                    ),
                  ),
                ),
              ),
            ),
    ),
    h('div', { className: 'hs-list-foot' },
      h('span', { className: 'hs-list-count' }, list.loading && list.rows.length === 0 ? t('list.loading') : t('list.foot', { total: list.total, shown: list.rows.length })),
      h('span', { className: 'hs-spacer' }),
      list.rows.length < list.total
        ? h(Btn, { size: 'small', onClick: () => list.load(list.rows.length, true), disabled: list.loading }, t('list.more'))
        : list.total > 0 ? h('span', { className: 'hs-list-end' }, t('list.shownAll')) : null,
    ),
    anchor && anchor.kind === 'columns' ? h(ColumnsPicker, { anchor: anchor.el, fields: list.fields.filter((field) => !field.hidden && !field.archiveOnly), columns: list.columns, onChange: (next) => { list.setColumns(next); void persistView({ columns: next }) }, onClose: () => setAnchor(null), t }) : null,
    anchor && anchor.kind === 'sort' ? h(SortPicker, { anchor: anchor.el, fields: list.fields.filter((field) => !field.archiveOnly), sort: list.sort, onChange: updateSort, onClose: () => setAnchor(null), t }) : null,
    anchor && anchor.kind === 'filter'
      ? h(FilterPicker, {
          anchor: anchor.el,
          fields: list.fields.filter((field) => field.type !== 'json' && !field.archiveOnly),
          rules,
          api,
          t,
          onAdd: (filter) => updateFilters([...list.filters, filter]),
          onClose: () => setAnchor(null),
        })
      : null,
    editor ? h(CellEditor, { anchor, field: editor.field, value: editor.value, api, rules, t, onSave: saveCell, onCancel: () => { setEditor(null); setAnchor(null) } }) : null,
    importOpen
      ? h(ImportPanel, {
          api, t, rules, targetType: type,
          onClose: () => setImportOpen(false),
          onApplied: async () => { await list.load(0, false); if (onChanged) onChanged() },
        })
      : null,
    newOpen
      ? h(EditFieldsModal, {
          api,
          t,
          entity: {},
          fields: createFields,
          rules,
          createType: type,
          onClose: () => setNewOpen(false),
          onSaved: (created) => {
            setNewOpen(false)
            void list.load(0, false)
            if (onChanged) onChanged()
            if (created && created.id) onOpen({ name: 'detail', type, id: created.id })
          },
        })
      : null,
  )
}

    // ---------------------------------------------------------------- 20-detail.js
/**
 * HireSynapse client — record detail pages, notes, AI outputs and files.
 */

function currentFields(rules, type, fallback) {
  const fields = rules && rules.fields && rules.fields[type]
  return Array.isArray(fields) && fields.length ? fields : fallback || []
}

function recordTimesEnabled(settings) {
  return !(settings && settings.display && settings.display.showRecordTimes === false)
}

function RecordTimestamps({ t, createdAt, updatedAt, className }) {
  if (!createdAt && !updatedAt) return null
  return h(
    'div',
    { className: cls('hs-record-times', className) },
    createdAt
      ? h('span', { title: new Date(createdAt).toLocaleString() }, h(Icon, { name: 'clock', size: 11 }), t('detail.created', { value: formatDateTime(createdAt) }))
      : null,
    createdAt && updatedAt ? h('span', { className: 'hs-record-times-sep' }, '·') : null,
    updatedAt
      ? h('span', { title: new Date(updatedAt).toLocaleString() }, h(Icon, { name: 'clock', size: 11 }), t('detail.updated', { value: formatDateTime(updatedAt) }))
      : null,
  )
}

function changeValue(value) {
  if (value === undefined || value === null) return '—'
  if (typeof value === 'object') return valueLabel(value) || JSON.stringify(value)
  return String(value)
}

function EntityActivityTimeline({ api, t, entityId, fields, version }) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const toast = useToast()
  useEffect(() => {
    let cancelled = false
    setLoading(true)
    api.call('entities/changes', { id: entityId })
      .then((value) => { if (!cancelled) setItems((value && value.items) || []) })
      .catch((error) => { if (!cancelled) toast(String(error.message || error), 'error') })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [api, entityId, version])
  const labelOf = (fieldId) => {
    const field = (fields || []).find((entry) => entry.id === fieldId)
    return field ? field.label : fieldId
  }
  const sourceLabel = (source) => t(`detail.source.${source}`)
  const sourceTone = (source) => ({ file: 'accent', manual: 'warn', ai: 'accent', note: 'good', merge: 'warn', pipeline: 'accent', import: 'accent', wiki: 'accent' }[source] || undefined)
  const changesOf = (item) => (Array.isArray(item.changes) ? item.changes : [])
  const renderChanges = (item) => {
    const changes = changesOf(item)
    if (changes.length) {
      return changes.map((change) =>
        h(
          'div',
          { key: change.field, className: 'hs-change-field' },
          h('span', { className: 'k' }, `${labelOf(change.field)}：`),
          h('span', { className: 'v' }, `${changeValue(change.before)} → ${changeValue(change.after)}`),
        ),
      )
    }
    if (item.action === 'entity.update' && Array.isArray(item.fields) && item.fields.length) {
      return h('div', { className: 'hs-change-field' }, h('span', { className: 'k' }, `${t('detail.logFields')}：`), h('span', { className: 'v' }, item.fields.map(labelOf).join('、')))
    }
    return null
  }
  const renderBody = (item) => {
    if (item.action === 'note.add' || item.action === 'note.delete') {
      return h('div', { className: 'hs-change-field' }, h('span', { className: 'v' }, item.body || item.reason || '—'))
    }
    if (item.action === 'note.update') {
      return h(
        'div',
        { className: 'hs-change-field' },
        h('span', { className: 'v' }, `${item.before || ''} → ${item.after || ''}`),
      )
    }
    if (item.action === 'entity.ai.merge') return renderChanges(item)
    if (item.action === 'entity.ai.create') {
      return h('div', { className: 'hs-change-field' }, h('span', { className: 'k' }, `${t('detail.logFields')}：`), h('span', { className: 'v' }, (item.fields || []).map(labelOf).join('、')))
    }
    if (item.action === 'entity.update') return renderChanges(item)
    if (item.action === 'entity.merge') return h('div', { className: 'hs-change-meta' }, '已合并另一个记录')
    if (item.action === 'company.wiki.update') return h('div', { className: 'hs-change-field' }, h('span', { className: 'v' }, item.title || ''))
    if (item.action === 'entity.import') return h('div', { className: 'hs-change-field' }, h('span', { className: 'v' }, item.source || ''))
    if (item.action === 'document.analyzed') {
      return h('div', { className: 'hs-change-meta' }, `生成 ${item.entities || 0} 个实体${item.model ? ` · ${item.model}` : ''}`)
    }
    if (item.action === 'document.organize') {
      return h('div', { className: 'hs-change-field' }, h('span', { className: 'v' }, item.location || ''))
    }
    if (item.action === 'pipeline.event') {
      const stages = [item.fromStage || '创建', item.toStage || ''].filter(Boolean).join(' → ')
      return h(
        'div',
        { className: 'hs-change-body' },
        item.pipelineLabel ? h('div', { className: 'hs-change-meta' }, item.pipelineLabel) : null,
        h('div', { className: 'hs-change-field' }, h('span', { className: 'v' }, stages)),
        item.note ? h('div', { className: 'hs-change-field' }, h('span', { className: 'v' }, item.note)) : null,
      )
    }
    return null
  }
  if (loading) return h(Spinner, { size: 18 })
  if (!items.length) return h('div', { className: 'hs-empty-small' }, t('detail.activityEmpty'))
  return h(
    'div',
    { className: 'hs-change-log' },
    items.map((item) => {
      const source = item.source || 'system'
      return h(
        'div',
        { key: item.id, className: 'hs-change-item' },
        h(
          'div',
          { className: 'hs-change-head' },
          h(Chip, { tone: sourceTone(source) }, sourceLabel(source)),
          h('span', { className: 'hs-change-title' }, t(`detail.action.${item.action}`)),
          h('span', { className: 'hs-spacer' }),
          h('span', { className: 'hs-change-meta' }, formatDateTime(item.at)),
        ),
        item.documentName
          ? h('div', { className: 'hs-change-meta', style: { marginTop: 3 } }, t('detail.activityDocument', { name: item.documentName }))
          : item.documentPath
            ? h('div', { className: 'hs-change-meta', style: { marginTop: 3 } }, t('detail.activityDocument', { name: item.documentPath }))
            : null,
        h('div', { className: 'hs-change-body' }, renderBody(item)),
      )
    }),
  )
}

function DetailShell({ api, t, type, data, onBack, onOpen, onChanged, titleNode, hero, toc, children, aside, actions, error, showRecordTimes = true }) {
  const [asideOpen, setAsideOpen] = useState(true)
  return h(
    'div',
    { className: 'hs-page' },
    h(
      'div',
      { className: 'hs-page-head' },
      h(IconBtn, { name: 'arrowLeft', label: t('detail.back'), onClick: onBack }),
      titleNode ? h('div', { style: { minWidth: 0 } }, titleNode) : null,
      h('span', { className: 'hs-spacer' }),
      aside ? h(Btn, { size: 'small', icon: 'columns', variant: asideOpen ? 'primary' : 'default', onClick: () => setAsideOpen((value) => !value), title: t('detail.aside') }, t('detail.aside')) : null,
      actions,
    ),
    error ? h('div', { className: 'hs-error', style: { marginBottom: 10 } }, error) : null,
    hero,
    showRecordTimes
      ? h(RecordTimestamps, {
          t,
          createdAt: data && data.entity ? data.entity.created_at : data && data.pipeline ? data.pipeline.created_at : null,
          updatedAt: data && data.entity ? data.entity.updated_at : data && data.pipeline ? data.pipeline.updated_at : null,
        })
      : null,
    h(
      'div',
      { className: 'hs-detail', style: { marginTop: 20 } },
      toc && toc.length
        ? h(
            'nav',
            { className: 'hs-detail-toc', 'aria-label': 'sections' },
            toc.map((item) =>
              h(
                'a',
                {
                  key: item.id,
                  href: `#hs-section-${item.id}`,
                  onClick: (event) => {
                    event.preventDefault()
                    document.getElementById(`hs-section-${item.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  },
                },
                item.label,
              ),
            ),
          )
        : null,
      h('div', { className: 'hs-detail-main' }, children),
      aside && asideOpen ? h('div', { className: 'hs-detail-aside' }, aside) : null,
    ),
  )
}

function HeroCard({ name, subtitle, chips, actions, children }) {
  return h(
    'div',
    { className: 'hs-card', style: { marginBottom: 18, padding: '18px 20px' } },
    h(
      'div',
      { className: 'hs-hero' },
      h(
        'div',
        { className: 'hs-hero-main' },
        h('h2', null, name),
        subtitle ? h('div', { className: 'hs-hero-sub' }, subtitle) : null,
        chips && chips.length ? h('div', { className: 'hs-chips' }, chips) : null,
        children,
      ),
      h('div', { className: 'hs-row', style: { gap: 6, alignItems: 'flex-start' } }, actions),
    ),
  )
}

function FieldGrid({ fields, data, t, onOpen, related, taxonomy }) {
  const visible = fields.filter((field) => !field.hidden && field.type !== 'json' && field.type !== 'longtext')
  if (!visible.length) return h('div', { className: 'hs-muted hs-small' }, t('detail.emptyFields'))
  return h(
    'div',
    { className: 'hs-grid' },
    visible.map((field) => {
      const value = data ? data[field.id] : undefined
      const text = formatFieldValue(field, value)
      let display = text || h('span', { className: 'hs-faint' }, '—')
      if (field.type === 'taxonomy_domain') display = value ? h(DomainPill, { taxonomy, value }) : h('span', { className: 'hs-faint' }, '—')
      if (field.type === 'taxonomy') display = value && value.length ? h(TaxonomyPills, { taxonomy, value, showDomain: false, primaryDomain: data && data.domain }) : h('span', { className: 'hs-faint' }, '—')
      if (field.type === 'entity' && value && value.id && onOpen) {
        display = h('a', { className: 'hs-clickable', style: { color: 'var(--hs-accent)' }, onClick: () => onOpen({ name: 'detail', type: field.entity, id: value.id }) }, text)
      }
      return h('div', { key: field.id, className: 'hs-kv' }, h('span', { className: 'k' }, field.label), h('span', { className: 'v' }, display))
    }),
  )
}

function LongText({ value }) {
  if (!value) return null
  return h('div', { className: 'hs-prose' }, renderMarkdown(String(value)))
}

function ExperienceList({ items, t }) {
  if (!Array.isArray(items) || items.length === 0) return h('div', { className: 'hs-empty-small' }, t('common.none'))
  return h(
    'div',
    { className: 'hs-timeline' },
    items.map((item, index) => {
      if (typeof item === 'string') return h('div', { key: index, className: 'hs-small' }, item)
      const title = item.company || item.school || item.name || item.title || ''
      const sub = [item.title, item.major, item.role].filter(Boolean).join(' · ')
      const period = [item.start, item.end].filter(Boolean).join(' – ')
      return h(
        'div',
        { key: index, className: 'hs-timeline-item' },
        h('span', { className: 'dot' }),
        h(
          'div',
          { style: { minWidth: 0 } },
          h(
            'div',
            { className: 'hs-row', style: { flexWrap: 'wrap', gap: 6 } },
            h('strong', { className: 'hs-small' }, title),
            sub ? h('span', { className: 'hs-small hs-muted' }, sub) : null,
            h('span', { className: 'hs-spacer' }),
            period ? h('span', { className: 'hs-tiny hs-muted hs-nowrap' }, period) : null,
          ),
          item.summary ? h('div', { className: 'hs-small', style: { marginTop: 3 } }, item.summary) : null,
          item.description ? h('div', { className: 'hs-small', style: { marginTop: 3 } }, item.description) : null,
        ),
      )
    }),
  )
}

function NoteComposer({ api, t, scopeType, scopeId, onAdded, hideKind = false }) {
  const [kind, setKind] = useState('communication')
  const [body, setBody] = useState('')
  const [saving, setSaving] = useState(false)
  const toast = useToast()
  const submit = async () => {
    const text = body.trim()
    if (!text || saving) return
    setSaving(true)
    try {
      await api.call('notes/add', { scopeType, scopeId, kind, body: text })
      setBody('')
      toast(t('settings.saved'))
      onAdded()
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setSaving(false)
    }
  }
  return h(
    'div',
    { className: 'hs-col' },
    hideKind ? null : h(Select, {
      value: kind,
      onChange: setKind,
      options: UI.noteKinds.map((entry) => ({ value: entry, label: t(`detail.noteKind.${entry}`) })),
      className: 'is-small',
    }),
    h(TextArea, {
      value: body,
      onChange: setBody,
      rows: 3,
      placeholder: t('detail.notePlaceholder'),
      onKeyDown: (event) => {
        if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
          event.preventDefault()
          void submit()
        }
      },
    }),
    h(
      'div',
      { className: 'hs-row' },
      h('span', { className: 'hs-tiny hs-faint' }, '⌘/Ctrl + Enter'),
      h('span', { className: 'hs-spacer' }),
      h(Btn, { size: 'small', variant: 'primary', onClick: submit, disabled: saving || !body.trim() }, saving ? t('common.loading') : t('detail.addNote')),
    ),
  )
}

function NotesPanel({ api, t, scopeType, scopeId, notes, onChanged, hideTitle = false, unified = false }) {
  const [editing, setEditing] = useState(null)
  const [draft, setDraft] = useState('')
  const [confirmNote, setConfirmNote] = useState(null)
  const toast = useToast()
  const remove = async (note) => {
    try {
      await api.call('notes/delete', { id: note.id })
      onChanged()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  const save = async () => {
    try {
      await api.call('notes/update', { id: editing.id, body: draft })
      setEditing(null)
      onChanged()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  return h(
    'div',
    { className: 'hs-card' },
    hideTitle ? null : h('h3', null, t('detail.notes')),
    h(NoteComposer, { api, t, scopeType, scopeId, onAdded: onChanged, hideKind: unified }),
    h('div', { style: { marginTop: 12 } }, notes && notes.length
      ? notes.map((note) =>
          h(
            'div',
            { key: note.id, className: 'hs-note' },
            h(
              'div',
              { className: 'hs-note-head' },
              unified ? null : h(Chip, null, note.kind === 'other' ? t('detail.noteKind.other') : t('detail.noteKind.communication')),
              h('span', null, formatDate(note.created_at)),
              h('span', { className: 'hs-spacer' }),
              h(IconBtn, { name: 'edit', size: 13, label: t('common.rename'), onClick: () => { setEditing(note); setDraft(note.body) } }),
              h(IconBtn, { name: 'trash', size: 13, label: t('common.delete'), onClick: () => setConfirmNote(note) }),
            ),
            h('div', { className: 'hs-note-body' }, note.body),
          ),
        )
      : h('div', { className: 'hs-empty-small' }, t('detail.noNotes'))),
    editing
      ? h(
          Modal,
          {
            title: t('detail.notes'),
            onClose: () => setEditing(null),
            footer: [
              h(Btn, { key: 'c', onClick: () => setEditing(null) }, t('common.cancel')),
              h(Btn, { key: 's', variant: 'primary', onClick: save }, t('detail.save')),
            ],
          },
          h(TextArea, { value: draft, onChange: setDraft, rows: 5, autoFocus: true }),
        )
      : null,
    confirmNote
      ? h(Confirm, {
          title: t('common.delete'),
          danger: true,
          t,
          onCancel: () => setConfirmNote(null),
          onConfirm: () => { remove(confirmNote); setConfirmNote(null) },
          children: t('detail.deleteNoteConfirm'),
        })
      : null,
  )
}

function AiPanel({ api, t, scopeType, scopeId, skills, outputs, onChanged }) {
  const [skillId, setSkillId] = useState(skills[0] ? skills[0].id : '')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [confirmOutput, setConfirmOutput] = useState(null)
  const toast = useToast()
  const skill = skills.find((entry) => entry.id === skillId) || null
  useEffect(() => {
    if (skills.some((entry) => entry.id === skillId)) return
    setSkillId(skills[0] ? skills[0].id : '')
  }, [skills, skillId])
  const skillLabel = (id) => {
    const found = skills.find((entry) => entry.id === id)
    if (found) return found.title || found.id
    return UI.aiLabels[id] ? t(UI.aiLabels[id]) : id
  }
  const generate = async () => {
    if (!skillId) return
    setBusy(true)
    setError('')
    try {
      await api.call('ai/generate', { scopeType, scopeId, kind: skillId })
      await onChanged()
    } catch (err) {
      setError(String(err.message || err))
    } finally {
      setBusy(false)
    }
  }
  const remove = async (output) => {
    try {
      await api.call('ai/output/delete', { id: output.id })
      await onChanged()
    } catch (err) {
      toast(String(err.message || err), 'error')
    }
  }
  const copy = (output) => {
    void copyText(output.content)
    toast(t('detail.copied'))
  }
  if (!skills.length) {
    return h('div', { className: 'hs-card' },
      h('h3', null, t('detail.skill')),
      h('div', { className: 'hs-empty-small' }, '还没有流程快捷技能。请到「设置 → 快捷技能」新建，并把分类选为「流程」。'),
    )
  }
  return h(
    'div',
    { className: 'hs-card' },
    h('h3', null, t('detail.skill')),
    h(
      'div',
      { className: 'hs-row', style: { marginBottom: 10 } },
      h(Select, { value: skillId, onChange: setSkillId, options: skills.map((entry) => ({ value: entry.id, label: entry.title || entry.id })), className: 'is-small' }),
      h(Btn, { size: 'small', variant: 'primary', icon: 'sparkles', onClick: generate, disabled: busy || !skillId }, busy ? t('detail.generating') : t('detail.generate')),
    ),
    skill && skill.description ? h('div', { className: 'hs-small hs-muted', style: { marginBottom: 10 } }, skill.description) : null,
    error ? h('div', { className: 'hs-error', style: { marginBottom: 8 } }, error) : null,
    outputs && outputs.length
      ? outputs.map((output) =>
          h(
            'div',
            { key: output.id, className: 'hs-ai-output' },
            h(
              'div',
              { className: 'hs-ai-meta' },
              h(Chip, { tone: 'accent' }, skillLabel(output.kind)),
              h('span', null, formatDate(output.created_at)),
              output.model ? h('span', { className: 'hs-faint hs-ellipsis' }, output.model) : null,
              h('span', { className: 'hs-spacer' }),
              h(IconBtn, { name: 'copy', size: 13, label: t('detail.copy'), onClick: () => copy(output) }),
              h(IconBtn, { name: 'trash', size: 13, label: t('common.delete'), onClick: () => setConfirmOutput(output) }),
            ),
            h('div', { className: 'hs-prose' }, renderMarkdown(output.content)),
          ),
        )
      : h('div', { className: 'hs-empty-small' }, t('detail.noOutput')),
    confirmOutput
      ? h(Confirm, {
          title: t('common.delete'),
          danger: true,
          t,
          onCancel: () => setConfirmOutput(null),
          onConfirm: () => { remove(confirmOutput); setConfirmOutput(null) },
          children: t('detail.deleteOutputConfirm'),
        })
      : null,
  )
}

function useFilePreview(api, documentId, enabled) {
  const [state, setState] = useState({ loading: false, url: '', mime: '', text: '', error: '' })
  useEffect(() => {
    let cancelled = false
    let url = ''
    if (!enabled || !documentId) return undefined
    setState({ loading: true, url: '', mime: '', text: '', error: '' })
    api
      .call('documents/bytes', { id: documentId, variant: 'preview' })
      .then((result) => {
        if (cancelled) return
        if (!result) throw new Error('empty')
        if (result.mime && result.mime.startsWith('text/')) {
          const binary = atob(result.base64)
          const bytes = new Uint8Array(binary.length)
          for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index)
          const text = new TextDecoder('utf-8').decode(bytes)
          setState({ loading: false, url: '', mime: result.mime, text, error: '' })
          return
        }
        const blob = base64ToBlob(result.base64, result.mime)
        url = URL.createObjectURL(blob)
        setState({ loading: false, url, mime: result.mime, text: '', error: '' })
      })
      .catch((error) => {
        if (!cancelled) setState({ loading: false, url: '', mime: '', text: '', error: String(error.message || error) })
      })
    return () => {
      cancelled = true
      if (url) URL.revokeObjectURL(url)
    }
  }, [api, documentId, enabled])
  return state
}

const OFFICE_PREVIEW_EXT = new Set(['doc', 'docx', 'odt', 'rtf', 'xls', 'xlsx', 'ods', 'ppt', 'pptx', 'odp'])

function FilePreview({ api, t, document, documents = null, onSelect = null, onInvalid = null }) {
  const state = useFilePreview(api, document ? document.id : '', Boolean(document))
  const toast = useToast()
  const invalidNotifiedRef = useRef(false)
  useEffect(() => { invalidNotifiedRef.current = false }, [document && document.id])
  useEffect(() => {
    if (!state.error || invalidNotifiedRef.current) return
    invalidNotifiedRef.current = true
    if (typeof onInvalid === 'function') onInvalid()
  }, [state.error, onInvalid])
  const rootRef = useRef(null)
  const [fullscreen, setFullscreen] = useState(false)
  const [textMode, setTextMode] = useState(false)
  const [textLoading, setTextLoading] = useState(false)
  const [text, setText] = useState('')
  const [downloading, setDownloading] = useState(false)
  useEffect(() => {
    const onChange = () => setFullscreen(window.document.fullscreenElement === rootRef.current)
    window.document.addEventListener('fullscreenchange', onChange)
    return () => window.document.removeEventListener('fullscreenchange', onChange)
  }, [])
  useEffect(() => {
    setTextMode(false)
    setText('')
    setTextLoading(false)
  }, [document && document.id])
  if (!document) return null
  const ext = String(document.ext || '').toLowerCase()
  const canText = state.mime === 'application/pdf' || OFFICE_PREVIEW_EXT.has(ext)
  const open = async () => {
    try {
      await api.call('documents/open', { id: document.id })
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  const download = async () => {
    setDownloading(true)
    try {
      const result = await api.call('documents/bytes', { id: document.id, variant: 'original' })
      const blob = base64ToBlob(result.base64, result.mime)
      const url = URL.createObjectURL(blob)
      const link = window.document.createElement('a')
      link.href = url
      link.download = result.name || document.name
      window.document.body.appendChild(link)
      link.click()
      link.remove()
      window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setDownloading(false)
    }
  }
  const toggleFullscreen = async () => {
    try {
      if (window.document.fullscreenElement) await window.document.exitFullscreen()
      else if (rootRef.current) await rootRef.current.requestFullscreen()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  const loadText = async () => {
    if (textMode) {
      setTextMode(false)
      return
    }
    if (text) {
      setTextMode(true)
      return
    }
    setTextLoading(true)
    try {
      const result = await api.call('documents/text', { id: document.id })
      const value = String((result && result.text) || '')
      if (!value.trim()) {
        toast(t('detail.noText'))
        return
      }
      setText(value)
      setTextMode(true)
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setTextLoading(false)
    }
  }
  let body
  if (state.loading) body = h('div', { className: 'hs-empty-small' }, h(Spinner, null))
  else if (state.error) body = h('div', { className: 'hs-empty-small' }, state.error)
  else if (textMode) body = textLoading ? h('div', { className: 'hs-empty-small' }, h(Spinner, null)) : h('div', { className: 'hs-preview-text' }, text || t('detail.noText'))
  else if (state.mime === 'application/pdf' && state.url) body = h('iframe', { src: `${state.url}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`, title: document.name })
  else if (state.mime && state.mime.startsWith('image/') && state.url) body = h('img', { src: state.url, alt: document.name })
  else body = h('div', { className: 'hs-preview-text' }, state.text || t('detail.previewUnavailable'))
  return h(
    'div',
    { ref: rootRef, className: 'hs-doc-preview' },
    h(
      'div',
      { className: 'hs-doc-toolbar' },
      h(
        'div',
        { className: 'hs-doc-name' },
        h(Icon, { name: 'file', size: 13 }),
        h('span', { title: document.name }, document.name),
      ),
      Array.isArray(documents) && documents.length > 1 && onSelect
        ? h(Select, {
            value: document.id,
            onChange: onSelect,
            options: documents.map((entry) => ({ value: entry.id, label: entry.name })),
            className: 'is-small',
            title: t('detail.switchPreview'),
          })
        : null,
      canText
        ? h(IconBtn, {
            name: 'eye',
            label: textMode ? t('detail.originalView') : t('detail.textView'),
            active: textMode,
            onClick: loadText,
            disabled: textLoading,
          })
        : null,
      h(IconBtn, { name: 'external', label: t('detail.open'), onClick: open }),
      h(IconBtn, { name: 'download', label: t('detail.download'), onClick: download, disabled: downloading }),
      h(IconBtn, {
        name: fullscreen ? 'shrink' : 'expand',
        label: fullscreen ? t('detail.exitFullscreen') : t('detail.fullscreen'),
        onClick: toggleFullscreen,
      }),
    ),
    h('div', { className: 'hs-doc-body' }, body),
  )
}

function FilesSection({ api, t, detail, onChanged, allowPreview = true, scopeType, scopeId }) {
  const documents = detail.documents || []
  const [previewId, setPreviewId] = useState('')
  const [expandedOthers, setExpandedOthers] = useState(() => new Set())
  const toast = useToast()
  const ownerType = scopeType || (detail.entity && detail.entity.type) || (detail.pipeline && 'pipeline') || ''
  const ownerId = scopeId || (detail.entity && detail.entity.id) || (detail.pipeline && detail.pipeline.id) || ''
  useEffect(() => {
    if (allowPreview && documents.length && !previewId) setPreviewId(documents[0].id)
  }, [documents, previewId, allowPreview])
  const previewDoc = documents.find((doc) => doc.id === previewId) || documents[0] || null
  const locationsFor = (doc) => (detail.locations && detail.locations[doc.id]) || []
  const act = async (endpoint, payload) => {
    try {
      await api.call(endpoint, payload)
      await onChanged()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  const toggleOthers = (docId) => {
    setExpandedOthers((prev) => {
      const next = new Set(prev)
      if (next.has(docId)) next.delete(docId); else next.add(docId)
      return next
    })
  }
  return h(
    'div',
    null,
    documents.length === 0
      ? h('div', { className: 'hs-empty-small' }, t('detail.noFiles'))
      : documents.map((doc) => {
          const locations = locationsFor(doc)
          let primary = locations.find((location) => location.kind === 'primary') || (doc.primary_path ? { rel_path: doc.primary_path, kind: 'primary' } : null)
          const own = ownerId ? locations.filter((location) => location.scope_type === ownerType && location.scope_id === ownerId) : []
          const ownPrimary = own.find((location) => location.kind === 'primary') || null
          const ownDistributed = own.filter((location) => location.kind === 'distributed')
          const otherDistributed = locations.filter((location) => location.kind === 'distributed' && !own.includes(location))
          const expanded = expandedOthers.has(doc.id)
          return h(
            'div',
            { key: doc.id, style: { marginBottom: 10 } },
            h(
              'div',
              { className: 'hs-file-card' },
              h(Icon, { name: 'file', size: 18 }),
              h(
                'div',
                { className: 'hs-file-main' },
                h('div', { className: 'hs-file-name' }, doc.name),
                h(
                  'div',
                  { className: 'hs-file-sub' },
                  [primary ? primary.rel_path : doc.rel_path, doc.status !== 'ready' ? t(`files.status.${doc.status}`) : ''].filter(Boolean).join(' · '),
                ),
              ),
              allowPreview ? h(IconBtn, { name: 'eye', label: t('detail.preview'), onClick: () => setPreviewId(doc.id), active: previewDoc && previewDoc.id === doc.id }) : null,
              h(IconBtn, { name: 'folder', label: t('detail.reveal'), onClick: () => act('documents/reveal', { id: doc.id }) }),
              h(IconBtn, { name: 'external', label: t('detail.open'), onClick: () => act('documents/open', { id: doc.id }) }),
              h(IconBtn, { name: 'copy', label: t('detail.copyPath'), onClick: () => void copyText(primary ? primary.rel_path : doc.rel_path).then(() => toast(t('detail.copied'))) }),
              doc.organized ? h(IconBtn, { name: 'arrowLeft', label: t('detail.undoOrganize'), onClick: () => act('documents/undoOrganize', { id: doc.id }) }) : h(IconBtn, { name: 'folder', label: t('detail.organize'), onClick: () => act('documents/organize', { id: doc.id }) }),
              h(IconBtn, { name: 'refresh', label: t('detail.reprocess'), onClick: () => act('documents/reprocess', { id: doc.id }) }),
            ),
            (own.length || primary || otherDistributed.length)
              ? h(
                  'div',
                  { className: 'hs-col', style: { marginTop: 6, gap: 5 } },
                  own.length || primary
                    ? h(
                        'div',
                        { className: 'hs-row hs-wrap', style: { gap: 6 } },
                        ownPrimary ? h(Chip, { tone: 'accent' }, `${t('detail.primary')} · ${ownPrimary.rel_path}`) : null,
                        !ownPrimary && primary ? h(Chip, { tone: 'accent' }, `${t('detail.primary')} · ${primary.rel_path}`) : null,
                        ownDistributed.map((location) => h(Chip, { key: location.id || location.rel_path }, `${t('detail.ownLocation')} · ${location.rel_path}`)),
                      )
                    : null,
                  otherDistributed.length
                    ? h(
                        'div',
                        null,
                        h('button', { type: 'button', className: 'hs-pill is-small', onClick: () => toggleOthers(doc.id) }, `${expanded ? '收起' : '查看'}其他关联位置 ${otherDistributed.length} 处`),
                        expanded ? h(
                          'div',
                          { className: 'hs-row hs-wrap', style: { gap: 6, marginTop: 5 } },
                          otherDistributed.map((location) => h(Chip, { key: location.id || location.rel_path }, `${t('detail.relatedLocation')} · ${location.rel_path}`)),
                        ) : null,
                      )
                    : null,
                )
              : null,
          )
        }),
    allowPreview && previewDoc ? h(FilePreview, { api, t, document: previewDoc, onInvalid: onChanged }) : null,
  )
}

const PIPELINE_LIST_STAGE_COLORS = { screening: '#64748b', recommended: '#0ea5e9', interview: '#8b5cf6', offer: '#d97706', onboarding: '#059669' }

function ProcessList({ api, t, pipelines, onOpen, rules, context = 'job' }) {
  const allRows = Array.isArray(pipelines) ? pipelines : []
  const stages = (rules && rules.stages) || []
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('smart')
  const parseTalentData = (row) => {
    const data = row.talent_data
    if (data && typeof data === 'object') return data
    if (typeof data === 'string') { try { return JSON.parse(data) } catch {} }
    return {}
  }
  const enriched = allRows.map((row) => {
    const data = row.data && typeof row.data === 'object' ? row.data : {}
    const talentData = parseTalentData(row)
    const since = data.stage_since || row.stage_since || row.created_at || row.updated_at
    const sinceTime = Date.parse(since)
    const stayDays = Number.isFinite(sinceTime) ? Math.max(0, Math.floor((Date.now() - sinceTime) / 86400000)) : 0
    const threshold = pipelineStageThreshold(rules || {}, row.stage)
    const ball = data.ball || ''
    const stageOverdue = (ball === '等客户反馈' && stayDays >= threshold) || stayDays > threshold
    const nextReminder = row.next_reminder && row.next_reminder.due_at ? row.next_reminder : null
    const reminderOverdue = Boolean(nextReminder && Date.parse(nextReminder.due_at) < Date.now())
    const domainLabel = valueLabel(talentData.domain)
    const tagsText = Array.isArray(talentData.tags) ? talentData.tags.map((tag) => valueLabel(tag)).join(' ') : ''
    const searchText = [row.talent_title, row.job_title, row.client_title, ...(context === 'job' ? [domainLabel, tagsText] : [])].filter(Boolean).join(' ').toLowerCase()
    return { ...row, data, talentData, stayDays, threshold, stageOverdue, nextReminder, reminderOverdue, searchText }
  })
  const activeRows = enriched.filter((row) => row.status !== 'archived')
  const archivedRows = enriched.filter((row) => row.status === 'archived')
  const needle = query.trim().toLowerCase()
  const stageOrder = new Map(stages.map((stage, index) => [stage.id, index]))
  const sortRows = (rows) => rows.slice().sort((left, right) => {
    if (sort === 'stage') {
      const diff = (stageOrder.get(left.stage) ?? 99) - (stageOrder.get(right.stage) ?? 99)
      if (diff) return diff
      return right.stayDays - left.stayDays
    }
    if (sort === 'stay') return right.stayDays - left.stayDays
    if (sort === 'updated') return Date.parse(right.updated_at || '') - Date.parse(left.updated_at || '')
    const leftUrgent = left.reminderOverdue || left.stageOverdue ? 0 : 1
    const rightUrgent = right.reminderOverdue || right.stageOverdue ? 0 : 1
    if (leftUrgent !== rightUrgent) return leftUrgent - rightUrgent
    const leftDue = left.nextReminder ? Date.parse(left.nextReminder.due_at) : Number.POSITIVE_INFINITY
    const rightDue = right.nextReminder ? Date.parse(right.nextReminder.due_at) : Number.POSITIVE_INFINITY
    if (leftDue !== rightDue) return leftDue - rightDue
    return right.stayDays - left.stayDays
  })
  const filtered = (filter === 'archived' ? archivedRows : (filter === 'all' ? activeRows : activeRows.filter((row) => row.stage === filter)))
    .filter((row) => !needle || row.searchText.includes(needle))
  const visible = sortRows(filtered)
  const stageItems = [{ value: 'all', label: '全部', count: activeRows.length, color: '#64748b' }, ...stages.map((stage) => ({ value: stage.id, label: stage.label || stage.id, count: activeRows.filter((row) => row.stage === stage.id).length, color: PIPELINE_LIST_STAGE_COLORS[stage.id] || '#64748b' }))]
  if (archivedRows.length) stageItems.push({ value: 'archived', label: '已归档', count: archivedRows.length, color: '#94a3b8' })
  const stageLabel = (row) => stages.find((stage) => stage.id === row.stage)?.label || row.stage || ''
  const subLabel = (row) => (row.data && row.data.substage) || ''
  const personInfo = (row) => {
    if (context === 'job') {
      const data = row.talentData || {}
      const parts = [valueLabel(data.current_title), valueLabel(data.current_company), valueLabel(data.city)].filter(Boolean)
      return { title: row.talent_title || '未命名人才', subtitle: parts.join(' · '), data }
    }
    return { title: row.job_title || '未命名职位', subtitle: [row.client_title].filter(Boolean).join(' · ') }
  }
  return h('div', { className: 'hs-pipe-list' },
    h('div', { className: 'hs-pipe-list-toolbar' },
      h('div', { className: 'hs-pipe-stage-filter' }, stageItems.map((item) => h('button', {
        key: item.value, type: 'button', className: cls('hs-pipe-stage-filter-btn', filter === item.value && 'is-active'), onClick: () => setFilter(item.value),
      }, h('span', { className: 'hs-pipe-stage-filter-dot', style: { background: item.color } }), item.label, h('span', { className: 'hs-pipe-stage-filter-count' }, item.count)))),
      h('span', { className: 'hs-spacer' }),
      h(Input, { value: query, onChange: setQuery, placeholder: context === 'job' ? '搜索人选' : '搜索职位', className: 'hs-pipe-list-search', 'aria-label': '搜索流程' }),
      h(Select, { value: sort, onChange: setSort, options: [
        { value: 'smart', label: '优先处理' },
        { value: 'stage', label: '按阶段' },
        { value: 'stay', label: '按停留时间' },
        { value: 'updated', label: '按更新时间' },
      ], className: 'is-small hs-pipe-list-sort' }),
    ),
    visible.length === 0
      ? h('div', { className: 'hs-pipe-list-empty' }, allRows.length === 0 ? '还没有流程人选' : (needle ? '没有匹配的流程人选' : '该阶段暂无流程人选'))
      : h('div', { className: 'hs-pipe-list-rows' }, visible.map((row) => {
          const info = personInfo(row)
          const stageColor = PIPELINE_LIST_STAGE_COLORS[row.stage] || '#64748b'
          const tags = context === 'job' && Array.isArray(row.talentData.tags) ? row.talentData.tags.slice(0, 3) : []
          return h('article', {
            key: row.id, className: cls('hs-pipe-list-row', (row.stageOverdue || row.reminderOverdue) && 'is-attention'), role: 'button', tabIndex: 0,
            onClick: () => onOpen({ name: 'pipeline', id: row.id }),
            onKeyDown: (event) => { if (event.key === 'Enter' || event.key === ' ') onOpen({ name: 'pipeline', id: row.id }) },
          },
            h('div', { className: 'hs-pipe-list-person' },
              h('strong', { className: 'hs-pipe-list-name' }, info.title),
              h('span', { className: 'hs-pipe-list-sub' }, info.subtitle || '—'),
              context === 'job' ? h('div', { className: 'hs-pipe-list-chips' },
                row.talentData.domain ? h(DomainPill, { taxonomy: rules && rules.taxonomy, value: row.talentData.domain }) : null,
                tags.length ? h(TaxonomyPills, { taxonomy: rules && rules.taxonomy, value: tags, showDomain: false, primaryDomain: row.talentData.domain, max: 3 }) : null,
              ) : null,
            ),
            h('div', { className: 'hs-pipe-list-stage' },
              h('span', { className: 'hs-pipe-stage-badge', style: { '--stage-color': stageColor } }, stageLabel(row)),
              subLabel(row) ? h('span', { className: 'hs-pipe-substage' }, subLabel(row)) : null,
            ),
            h('div', { className: 'hs-pipe-list-status' },
              h('span', { className: 'hs-pipe-ball' }, row.data.ball || '待我动作'),
              h('span', { className: cls('hs-pipe-stay', row.stageOverdue && 'is-overdue') }, `停留 ${row.stayDays} 天`),
            ),
            h('div', { className: 'hs-pipe-list-reminder' },
              row.nextReminder
                ? h('span', { className: cls('hs-pipe-reminder', row.reminderOverdue && 'is-overdue'), title: row.nextReminder.title || '' }, h(Icon, { name: 'clock', size: 12 }), `${formatDateTime(row.nextReminder.due_at)}${row.nextReminder.title ? ` · ${row.nextReminder.title}` : ''}`)
                : h('span', { className: 'hs-pipe-no-reminder' }, '无提醒'),
              h('span', { className: 'hs-pipe-list-updated' }, `更新 ${formatDate(row.updated_at)}`),
            ),
            h(Icon, { name: 'chevronRight', size: 14 }),
          )
        })),
  )
}

function useDetail(api, kind, id) {
  const [state, setState] = useState({ loading: true, error: '', data: null })
  const requestRef = useRef(0)
  const load = useCallback(async () => {
    const requestId = ++requestRef.current
    setState((prev) => ({ ...prev, loading: !prev.data, error: '' }))
    try {
      const data = kind === 'pipeline' ? await api.call('pipelines/get', { id }) : await api.call('entities/get', { id })
      if (requestId !== requestRef.current) return false
      if (!data) {
        setState({ loading: false, error: '记录不存在或已被删除', data: null })
        return false
      }
      setState({ loading: false, error: '', data })
      return true
    } catch (error) {
      if (requestId !== requestRef.current) return false
      setState((prev) => ({ loading: false, error: String(error.message || error), data: prev.data }))
      return false
    }
  }, [api, kind, id])
  useEffect(() => {
    void load()
    const refresh = () => { if (!document.hidden) void load() }
    window.addEventListener('focus', refresh)
    document.addEventListener('visibilitychange', refresh)
    return () => { requestRef.current += 1; window.removeEventListener('focus', refresh); document.removeEventListener('visibilitychange', refresh) }
  }, [load])
  return { ...state, reload: load }
}

function EditFieldsModal({ api, t, entity, fields, rules, onClose, onSaved, createType }) {
  const creating = Boolean(createType)
  const [draft, setDraft] = useState(() => {
    const initial = {}
    for (const field of fields) initial[field.id] = entity && entity.data ? entity.data[field.id] : undefined
    return initial
  })
  const [busy, setBusy] = useState(false)
  const toast = useToast()
  const save = async () => {
    const visibleFields = fields.filter((field) => !field.hidden)
    const missing = visibleFields.filter((field) => {
      if (!field.required) return false
      const value = draft[field.id]
      return value === undefined || value === null || (typeof value === 'string' && value.trim() === '') || (Array.isArray(value) && value.length === 0)
    })
    if (missing.length) { toast(t('list.requiredMissing', { fields: missing.map((field) => field.label).join('、') }), 'error'); return }
    setBusy(true)
    try {
      const payload = {}
      for (const field of visibleFields) {
        payload[field.id] = draft[field.id] === undefined ? null : draft[field.id]
      }
      if (creating) {
        const created = await api.call('entities/create', { type: createType, data: payload })
        onSaved(created)
      } else {
        await api.call('entities/update', { id: entity.id, data: payload })
        onSaved()
      }
      onClose()
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setBusy(false)
    }
  }
  return h(
    Modal,
    {
      title: creating ? t('list.createTitle', { type: t(`nav.${createType}`) }) : t('detail.editFields'),
      onClose,
      width: creating ? 720 : 640,
      footer: [
        h(Btn, { key: 'c', onClick: onClose }, t('detail.cancel')),
        h(Btn, { key: 's', variant: 'primary', onClick: save, disabled: busy }, busy ? t('detail.saving') : creating ? t('list.createSave') : t('detail.save')),
      ],
    },
    creating ? h('div', { className: 'hs-small hs-muted', style: { marginBottom: 12 } }, t('list.createHint')) : null,
    h(
      'div',
      { className: 'hs-grid', style: { gridTemplateColumns: '1fr 1fr' } },
      fields.filter((field) => !field.hidden).map((field) =>
        h(
          'div',
          { key: field.id, className: 'hs-field' },
          h('label', null, field.label),
          h(FieldEditor, {
            field,
            value: draft[field.id],
            onChange: (value) => setDraft((prev) => ({ ...prev, [field.id]: value })),
            rules: rules || {},
            api,
            t,
          }),
        ),
      ),
    ),
  )
}

function MergeModal({ api, t, type, currentId, currentTitle = '', onClose, onMerged }) {
  const [query, setQuery] = useState('')
  const [rows, setRows] = useState([])
  const [busy, setBusy] = useState(false)
  const [selected, setSelected] = useState(null)
  const debounced = useDebounced(query, 240)
  const toast = useToast()
  useEffect(() => {
    let cancelled = false
    api
      .call('entities/search', { type, query: debounced, limit: 12 })
      .then((list) => {
        if (!cancelled) setRows((list || []).filter((row) => row.id !== currentId))
      })
      .catch(() => {})
    return () => { cancelled = true }
  }, [api, type, debounced, currentId])
  const merge = async (target) => {
    setBusy(true)
    try {
      await api.call('entities/merge', { fromId: currentId, intoId: target.id })
      onMerged(target)
      onClose()
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setBusy(false)
    }
  }
  const subtitleOf = (row) => {
    const data = row.data || {}
    if (type === 'talent') return [valueLabel(data.current_company), valueLabel(data.current_title), valueLabel(data.city)].filter(Boolean).join(' · ')
    if (type === 'job') return [valueLabel(data.client), valueLabel(data.city)].filter(Boolean).join(' · ')
    return [valueLabel(data.industry), valueLabel(data.city)].filter(Boolean).join(' · ')
  }
  const footer = selected
    ? [
        h(Btn, { key: 'back', onClick: () => setSelected(null), disabled: busy }, '返回'),
        h(Btn, { key: 'confirm', variant: 'danger', onClick: () => void merge(selected), disabled: busy }, busy ? '合并中…' : '确认合并'),
      ]
    : [h(Btn, { key: 'c', onClick: onClose, disabled: busy }, t('detail.cancel'))]
  return h(
    Modal,
    { title: selected ? '确认合并记录' : t('detail.merge'), onClose, footer },
    selected
      ? h('div', { className: 'hs-col', style: { gap: 12 } },
          h('div', { style: { lineHeight: 1.7 } }, h('span', null, '将 '), h('strong', null, currentTitle || '当前记录'), h('span', null, ' 合并到 '), h('strong', null, selected.title), h('span', null, '。')),
          subtitleOf(selected) ? h('div', { className: 'hs-small hs-muted' }, `目标记录：${subtitleOf(selected)}`) : null,
          h('div', { className: 'hs-small', style: { color: 'var(--dsw-alias-state-error-primary)', lineHeight: 1.65 } }, '合并会把原记录的备注、文档、流程等关联迁移到目标记录，并永久删除原记录，无法从回收站恢复。'),
        )
      : h('div', null,
          h('div', { className: 'hs-small hs-muted', style: { marginBottom: 8 } }, t('detail.mergeHint')),
          h(Input, { value: query, onChange: setQuery, placeholder: t('common.search'), autoFocus: true }),
          h('div', { style: { marginTop: 10 } },
            rows.length === 0
              ? h('div', { className: 'hs-empty-small' }, t('detail.mergeEmpty'))
              : rows.map((row) => h('button', {
                  key: row.id, type: 'button', className: 'hs-menu-item', onClick: () => setSelected(row), disabled: busy,
                  style: { alignItems: 'flex-start', textAlign: 'left' },
                },
                  h('span', { className: 'hs-col', style: { gap: 2, alignItems: 'flex-start', minWidth: 0 } },
                    h('strong', null, row.title),
                    subtitleOf(row) ? h('span', { className: 'hs-small hs-muted' }, subtitleOf(row)) : null,
                  ),
                  h(Icon, { name: 'merge', size: 14 }),
                )),
          ),
        ),
  )
}

function AddPipelineModal({ api, t, rules, mode, fixed, onClose, onCreated }) {
  const [talent, setTalent] = useState(mode === 'talent' ? fixed : null)
  const [job, setJob] = useState(mode === 'job' ? fixed : null)
  const [stage, setStage] = useState((rules.stages[0] || {}).id || 'screening')
  const [generateReport, setGenerateReport] = useState(true)
  const [reportName, setReportName] = useState('')
  const [templateId, setTemplateId] = useState((rules.reports?.templates?.[0] || {}).id || 'resume')
  const [nameTemplateId, setNameTemplateId] = useState('')
  const [sourceDocumentId, setSourceDocumentId] = useState('')
  const [reportOptions, setReportOptions] = useState(null)
  const [optionsLoading, setOptionsLoading] = useState(false)
  const [optionsError, setOptionsError] = useState('')
  const [busy, setBusy] = useState(false)
  const toast = useToast()
  const nameTouched = useRef(false)
  const templates = (reportOptions && reportOptions.templates) || rules.reports?.templates || []
  const usableTemplates = templates.filter((entry) => entry.kind !== 'file' || entry.exists !== false)
  const sourceDocuments = reportOptions?.sourceDocuments || []
  const nameTemplates = reportOptions?.nameTemplates || []
  const selectedTemplate = usableTemplates.find((entry) => entry.id === templateId) || usableTemplates[0] || null
  useEffect(() => {
    if (!talent || !job) { setReportOptions(null); return undefined }
    let cancelled = false
    setOptionsLoading(true); setOptionsError(''); nameTouched.current = false
    api.call('pipelines/report/options', { talentId: talent.id, jobId: job.id }).then((options) => {
      if (cancelled) return
      setReportOptions(options || null)
      setNameTemplateId((options && (options.defaultNameTemplateId || (options.nameTemplates?.[0] && options.nameTemplates[0].id))) || '')
      if (options && options.name !== undefined) setReportName(options.name)
      const usable = ((options && options.templates) || []).filter((entry) => entry.kind !== 'file' || entry.exists !== false)
      setTemplateId((prev) => usable.some((entry) => entry.id === prev) ? prev : ((usable[0] && usable[0].id) || 'resume'))
      setSourceDocumentId((options && (options.defaultSourceDocumentId || (options.sourceDocuments?.[0] && options.sourceDocuments[0].id))) || '')
      if (options && !options.sourceDocuments?.length) setOptionsError('该人才还没有可用的原简历文件')
    }).catch((error) => { if (!cancelled) setOptionsError(String(error.message || error)) }).finally(() => { if (!cancelled) setOptionsLoading(false) })
    return () => { cancelled = true }
  }, [api, talent && talent.id, job && job.id])
  const create = async () => {
    if (!talent || !job) return
    if (generateReport && !sourceDocuments.length) { toast('请先为该人才能添加可用的原简历文件', 'error'); return }
    setBusy(true)
    try {
      const created = await api.call('pipelines/create', { talentId: talent.id, jobId: job.id, stage })
      if (generateReport) {
        try {
          await api.call('pipelines/report/generate', { pipelineId: created.pipeline?.id, talentId: talent.id, jobId: job.id, templateId: selectedTemplate ? selectedTemplate.id : templateId, name: reportName.trim() || (reportOptions && reportOptions.name) || '', sourceDocumentId })
        } catch (error) {
          toast(`流程已创建，但推荐报告生成失败：${error.message || error}`, 'error')
        }
      }
      toast(t('board.created'))
      onCreated()
      onClose()
    } catch (error) { toast(String(error.message || error), 'error') } finally { setBusy(false) }
  }
  return h(Modal, { title: t('detail.addToPipeline'), onClose, width: 560, footer: [h(Btn, { key: 'c', onClick: onClose }, t('detail.cancel')), h(Btn, { key: 's', variant: 'primary', onClick: create, disabled: busy || !talent || !job || (generateReport && optionsLoading) }, t('detail.save'))] },
    h('div', { className: 'hs-col', style: { gap: 9 } },
      h('div', { className: 'hs-field' }, h('label', null, t('board.pickTalent')), talent ? h(Chip, { onRemove: () => setTalent(null) }, talent.label) : h(EntityRefPicker, { api, type: 'talent', value: talent, onChange: setTalent, t, autoFocus: true })),
      h('div', { className: 'hs-field' }, h('label', null, t('board.pickJob')), job ? h(Chip, { onRemove: () => setJob(null) }, job.label) : h(EntityRefPicker, { api, type: 'job', value: job, onChange: setJob, t })),
      h('div', { className: 'hs-field' }, h('label', null, '阶段'), h(Select, { value: stage, onChange: setStage, options: rules.stages.map((entry) => ({ value: entry.id, label: entry.label })) })),
      h('label', { className: 'hs-row', style: { gap: 7 } }, h('input', { type: 'checkbox', checked: generateReport, onChange: (event) => setGenerateReport(event.target.checked) }), h('span', { className: 'hs-small' }, '生成推荐报告')),
      generateReport ? h('div', { className: 'hs-col', style: { gap: 8 } },
        h('div', { className: 'hs-field' },
          h('label', null, '1. 原始简历（用于生成推荐报告）'),
          sourceDocuments.length
            ? h(Select, { value: sourceDocumentId || sourceDocuments[0].id, onChange: setSourceDocumentId, options: sourceDocuments.map((doc) => ({ value: doc.id, label: `${doc.id === (reportOptions && reportOptions.defaultSourceDocumentId) ? '默认 · ' : ''}${doc.name || doc.id}` })) })
            : h('div', { className: 'hs-small hs-muted' }, optionsLoading ? '正在读取可用简历…' : '没有可用的原简历文件'),
        ),
        h('div', { className: 'hs-field' },
          h('label', null, '2. 推荐模版'),
          usableTemplates.length > 1
            ? h(Select, { value: templateId, onChange: setTemplateId, options: usableTemplates.map((entry) => ({ value: entry.id, label: `${entry.title || entry.id}${entry.kind === 'file' ? '（按模版生成）' : '（复制原文件）'}` })) })
            : h(Input, { value: selectedTemplate ? `${selectedTemplate.title || selectedTemplate.id}${selectedTemplate.kind === 'file' ? '' : '（默认：复制原文件）'}` : '复制原简历（默认）', disabled: true }),
          h('div', { className: 'hs-small hs-muted', style: { marginTop: 3 } }, usableTemplates.length > 1 ? '选择原简历模版则直接复制原文件；选择自定义模版则结合简历和模版重新生成文档。' : '当前只有默认模版：直接复制原简历，不重新生成内容。'),
        ),
        h('div', { className: 'hs-field' },
          h('label', null, '3. 命名模板'),
          nameTemplates.length > 1
            ? h(Select, { value: nameTemplateId, onChange: (next) => { setNameTemplateId(next); const picked = nameTemplates.find((entry) => entry.id === next); if (picked) { nameTouched.current = false; setReportName(picked.sample || '') } }, options: nameTemplates.map((entry) => ({ value: entry.id, label: `${entry.title || entry.id} · ${entry.template || ''}` })) })
            : h(Input, { value: nameTemplates[0] ? `${nameTemplates[0].title || '默认命名'}：${nameTemplates[0].template || ''}` : '默认命名', disabled: true }),
          h('div', { className: 'hs-small hs-muted', style: { marginTop: 3 } }, '命名模板来自后台「推荐报告命名模板」配置。'),
        ),
        h('div', { className: 'hs-field' },
          h('label', null, '4. 推荐报告文件名'),
          h(Input, { value: reportName, onChange: (value) => { nameTouched.current = true; setReportName(value) }, placeholder: '客户-职位-姓名-日期' }),
          h('div', { className: 'hs-small hs-muted', style: { marginTop: 3 } }, `默认命名：客户-职位-姓名-日期；日期示例：${reportOptions && reportOptions.date || '2026.12.21'}。可自行修改。`),
        ),
        optionsError ? h('div', { className: 'hs-small hs-error' }, optionsError) : null,
        optionsLoading ? h('div', { className: 'hs-small hs-muted' }, '正在载入简历与推荐模版…') : null,
      ) : null,
    ))
}

function PipelineReportDialog({ api, rules, pipeline, onClose, onSaved }) {
  const toast = useToast()
  const [options, setOptions] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [sourceDocumentId, setSourceDocumentId] = useState('')
  const [templateId, setTemplateId] = useState((rules.reports?.templates?.[0] || {}).id || 'resume')
  const [nameTemplateId, setNameTemplateId] = useState('')
  const [name, setName] = useState('')
  const [busy, setBusy] = useState(false)
  const nameTouched = useRef(false)
  useEffect(() => {
    let cancelled = false
    api.call('pipelines/report/options', { talentId: pipeline.talent_id, jobId: pipeline.job_id }).then((value) => {
      if (cancelled) return
      setOptions(value || null); setSourceDocumentId(value?.defaultSourceDocumentId || value?.sourceDocuments?.[0]?.id || '')
      setNameTemplateId(value?.defaultNameTemplateId || value?.nameTemplates?.[0]?.id || '')
      setName(value?.name || '')
      const usable = (value?.templates || []).filter((entry) => entry.kind !== 'file' || entry.exists !== false)
      setTemplateId((prev) => usable.some((entry) => entry.id === prev) ? prev : (usable[0]?.id || 'resume'))
      if (value && !value.sourceDocuments?.length) setError('该人才还没有可用的原简历文件')
    }).catch((err) => { if (!cancelled) setError(String(err.message || err)) }).finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [api, pipeline.talent_id, pipeline.job_id])
  const templates = (options?.templates || []).filter((entry) => entry.kind !== 'file' || entry.exists !== false)
  const docs = options?.sourceDocuments || []
  const nameTemplates = options?.nameTemplates || []
  const submit = async () => {
    if (!docs.length) { toast('请先添加可用的原简历文件', 'error'); return }
    setBusy(true)
    try {
      await api.call('pipelines/report/generate', { pipelineId: pipeline.id, talentId: pipeline.talent_id, jobId: pipeline.job_id, sourceDocumentId, templateId: templates.find((entry) => entry.id === templateId)?.id || templateId, name: name.trim() || options?.name || '' })
      await onSaved(); onClose(); toast('推荐报告已生成')
    } catch (err) { toast(String(err.message || err), 'error') } finally { setBusy(false) }
  }
  return h(Modal, { title: '生成推荐报告', onClose: busy ? () => {} : onClose, width: 560, footer: [h(Btn, { key: 'c', onClick: onClose, disabled: busy }, '取消'), h(Btn, { key: 's', variant: 'primary', onClick: submit, disabled: busy || loading || !docs.length }, '生成')] },
    h('div', { className: 'hs-col', style: { gap: 9 } },
      h('div', { className: 'hs-field' }, h('label', null, '1. 原始简历'), docs.length ? h(Select, { value: sourceDocumentId || docs[0].id, onChange: setSourceDocumentId, options: docs.map((doc) => ({ value: doc.id, label: `${doc.id === options?.defaultSourceDocumentId ? '默认 · ' : ''}${doc.name || doc.id}` })) }) : h('div', { className: 'hs-small hs-muted' }, loading ? '正在读取…' : '没有可用简历')),
      h('div', { className: 'hs-field' }, h('label', null, '2. 推荐模板'),
        templates.length > 1 ? h(Select, { value: templateId, onChange: setTemplateId, options: templates.map((entry) => ({ value: entry.id, label: `${entry.title || entry.id}${entry.kind === 'file' ? '（按模板生成）' : '（复制原文件）'}` })) }) : h(Input, { value: templates[0] ? `${templates[0].title || templates[0].id}（默认：复制原文件）` : '复制原简历（默认）', disabled: true }),
        h('div', { className: 'hs-small hs-muted', style: { marginTop: 3 } }, templates.length > 1 ? '选择原简历模板直接复制原文件；选择自定义模板则结合简历和模板生成新文档。' : '当前只有默认模板：直接复制原简历，不重新生成内容。'),
      ),
      h('div', { className: 'hs-field' }, h('label', null, '3. 命名模板'),
        nameTemplates.length > 1
          ? h(Select, { value: nameTemplateId, onChange: (next) => { setNameTemplateId(next); const picked = nameTemplates.find((entry) => entry.id === next); if (picked) { nameTouched.current = false; setName(picked.sample || '') } }, options: nameTemplates.map((entry) => ({ value: entry.id, label: `${entry.title || entry.id} · ${entry.template || ''}` })) })
          : h(Input, { value: nameTemplates[0] ? `${nameTemplates[0].title || '默认命名'}：${nameTemplates[0].template || ''}` : '默认命名', disabled: true }),
        h('div', { className: 'hs-small hs-muted', style: { marginTop: 3 } }, '命名模板来自后台「推荐报告命名模板」配置。'),
      ),
      h('div', { className: 'hs-field' }, h('label', null, '4. 推荐报告文件名'), h(Input, { value: name, onChange: (value) => { nameTouched.current = true; setName(value) }, placeholder: '客户-职位-姓名-日期' })),
      error ? h('div', { className: 'hs-small hs-error' }, error) : null,
      loading ? h('div', { className: 'hs-small hs-muted' }, '正在载入简历与推荐模板…') : null,
    ))
}

function profileHasValue(value) {
  if (value === undefined || value === null) return false
  if (typeof value === 'string') return value.trim() !== ''
  if (Array.isArray(value)) return value.length > 0
  if (typeof value === 'object') return Object.keys(value).length > 0
  return true
}

function splitProfileSections(markdown) {
  const lines = String(markdown || '').split('\n')
  const sections = []
  let current = null
  const preamble = []
  for (const line of lines) {
    const heading = /^##\s+(.+?)\s*$/.exec(line)
    if (heading) {
      current = { title: heading[1].trim(), lines: [] }
      sections.push(current)
    } else if (current) {
      current.lines.push(line)
    } else {
      preamble.push(line)
    }
  }
  const result = []
  const intro = preamble.join('\n').replace(/^#\s+.*$/m, '').trim()
  if (intro) result.push({ title: '个人简介', content: intro })
  for (const section of sections) {
    const content = section.lines.join('\n').trim()
    if (content) result.push({ title: section.title, content })
  }
  return result
}

const TALENT_CARD_SECTIONS = [
  { key: 'self', titleKey: 'profile.self' },
  { key: 'education', titleKey: 'profile.education' },
  { key: 'work', titleKey: 'profile.work' },
  { key: 'projects', titleKey: 'profile.projects' },
  { key: 'other', titleKey: 'profile.other' },
]

const TALENT_SELF_TITLE = /自我评价|个人评价|个人简介|自我介绍|个人总结|个人陈述|个人简述|总结|概述|简介|核心优势|个人优势|个人亮点|个人能力|个人特征|个人特点|个人标签|个人概况|职业概况|职业总结|职业优势|能力优势|核心竞争力|优势|亮点|竞争力|关于我|自我描述|自我认知|综合素质|综合能力|整体评价|综合评价|self|summary|profile|about|strength/i

function talentSectionKey(title) {
  const text = String(title || '').trim()
  if (/^(基本信息|联系方式|联系信息)(?:$|\s)/i.test(text)) return null
  if (/教育|学历|education/i.test(text)) return 'education'
  if (/工作经历|工作经验|职业经历|工作背景|工作简介|experience/i.test(text)) return 'work'
  if (/项目经历|项目经验|项目简介|项目|project/i.test(text)) return 'projects'
  if (/技能|证书|语言|获奖|其他信息|补充|other|skill/i.test(text)) return 'other'
  if (TALENT_SELF_TITLE.test(text)) return 'self'
  return 'other'
}

function talentBasicFieldIds(fields) {
  return (fields || [])
    .filter((field) => !field.hidden && !['default_resume', 'profile_cards'].includes(field.id))
    .map((field) => field.id)
}

function talentBasicCard(t, fields) {
  return { id: 'talent-basic', type: 'facts', title: t('profile.basic'), fields: talentBasicFieldIds(fields), origin: 'system' }
}

function talentNarrativeCards(sections, t) {
  const buckets = new Map()
  for (const section of sections || []) {
    const key = talentSectionKey(section.title)
    const content = String(section.content || '').trim()
    if (!key || !content) continue
    const current = buckets.get(key) || { content: '', origin: 'ai' }
    current.content = current.content ? `${current.content}\n\n${content}` : content
    if (section.origin === 'user') current.origin = 'user'
    buckets.set(key, current)
  }
  const cards = []
  for (const section of TALENT_CARD_SECTIONS) {
    const bucket = buckets.get(section.key)
    if (!bucket || !bucket.content) continue
    cards.push({
      id: `talent-${section.key}`,
      type: 'markdown',
      title: t(section.titleKey),
      content: bucket.content,
      origin: bucket.origin,
    })
  }
  return cards
}

function normalizeTalentCards(stored, fields, profileMarkdown, t) {
  if (!Array.isArray(stored) || stored.length === 0) return stored
  const newIds = new Set(['talent-basic', ...TALENT_CARD_SECTIONS.map((section) => `talent-${section.key}`)])
  if (stored.some((card) => newIds.has(card.id))) return stored
  const sections = stored
    .filter((card) => card.type === 'markdown' || card.type === 'field')
    .map((card) => ({ title: card.title, content: card.type === 'field' ? '' : card.content, origin: card.origin }))
    .filter((section) => section.content)
  if (!sections.length) {
    sections.push(...splitProfileSections(profileMarkdown).map((section) => ({ ...section, origin: 'ai' })))
  }
  return [talentBasicCard(t, fields), ...talentNarrativeCards(sections, t)]
}

function talentTemplateCards(sections, template, t) {
  if (!Array.isArray(template) || template.length === 0) return []
  const source = Array.isArray(sections) ? sections : []
  const cards = []
  for (const section of template) {
    if (!section || !section.title) continue
    const found = source.find((item) => String(item.title || '').trim() === String(section.title).trim())
      || source.find((item) => String(item.title || '').includes(String(section.title).trim()))
    const content = found ? String(found.content || '').trim() : ''
    if (!content) continue
    cards.push({
      id: `talent-${section.slug || section.title}`,
      type: 'markdown',
      title: section.title,
      content,
      origin: 'ai',
    })
  }
  return cards
}

function defaultProfileCards({ type, entity, fields, data, outputs, profileMarkdown, rules, t }) {
  const fieldMap = new Map((fields || []).map((field) => [field.id, field]))
  const factCard = (id, title, ids) => ({
    id,
    type: 'facts',
    title,
    fields: ids.filter((fieldId) => fieldMap.has(fieldId)),
    origin: 'system',
  })
  const markdownCard = (id, title, content, origin = 'user') => ({
    id,
    type: 'markdown',
    title,
    content: String(content || ''),
    origin,
  })
  const fieldCard = (id, title, fieldId) => ({ id, type: 'field', title, fieldId, origin: 'system' })
  const summary = (kind) => (outputs || []).find((output) => output.kind === kind)
  if (type === 'talent') {
    const profileSections = splitProfileSections(profileMarkdown).map((section) => ({ ...section, origin: 'ai' }))
    const templates = rules && rules.contentTemplates && Array.isArray(rules.contentTemplates.talent)
      ? rules.contentTemplates.talent
      : null
    return [
      talentBasicCard(t, fields),
      ...(templates ? talentTemplateCards(profileSections, templates, t) : talentNarrativeCards(profileSections, t)),
    ]
  }
  if (type === 'job') {
    const templates = (rules && rules.contentTemplates && Array.isArray(rules.contentTemplates.job))
      ? rules.contentTemplates.job
      : []
    const storedCards = Array.isArray(data.profile_cards) ? data.profile_cards : null
    if (storedCards && storedCards.length) return storedCards
    return [
      factCard('job-basic', t('profile.jobInfo'), ['client', 'base_location', 'status', 'urgency', 'domain', 'tags']),
      ...templates.map((section, index) => markdownCard(`job-${section.slug || index}`, section.title || '未命名章节', '', 'system')),
    ]
  }
  return [
    factCard('facts-client', t('profile.clientInfo'), ['name', 'industry', 'relationship', 'website', 'funding_stage', 'headquarters']),
    markdownCard('client-overview', t('profile.overview'), (summary('summary_client') || {}).content || '', 'ai'),
    factCard('facts-contacts', t('profile.contacts'), ['contacts']),
    fieldCard('client-note', t('profile.note'), 'note'),
  ]
}

function profileHeaderFieldIds(type, rules) {
  if (type === 'talent') {
    const configured = (rules && rules.headerFields && rules.headerFields.talent) || ['domain', 'tags', 'city']
    return new Set(['name', 'current_company', 'current_title', ...configured])
  }
  if (type === 'job') {
    const configured = (rules && rules.headerFields && rules.headerFields.job) || ['domain', 'tags', 'base_location', 'status', 'urgency']
    return new Set(['title', 'client', ...configured])
  }
  if (type === 'client') return new Set(['name', 'industry', 'relationship', 'website', 'funding_stage', 'headquarters'])
  return new Set()
}

function profileCardHasContent(card, data, excluded = new Set()) {
  if (!card) return false
  if (card.type === 'facts') return (card.fields || []).some((fieldId) => !excluded.has(fieldId) && profileHasValue(data[fieldId]))
  if (card.type === 'field') return profileHasValue(data[card.fieldId])
  return String(card.content || '').trim().length > 0
}

function ProfileFactsBody({ fields, data, taxonomy, single = false, excluded = new Set() }) {
  const rows = (fields || []).filter((field) => !excluded.has(field.id) && profileHasValue(data[field.id]))
  if (!rows.length) return h('div', { className: 'hs-profile-card-empty' }, '—')
  return h(
    'div',
    { className: cls('hs-profile-facts', single && 'is-single') },
    rows.map((field) => {
      const value = data[field.id]
      let display
      if (field.type === 'taxonomy_domain') display = h(DomainPill, { taxonomy, value })
      else if (field.type === 'taxonomy') display = h(TaxonomyPills, { taxonomy, value: Array.isArray(value) ? value : [], showDomain: false, primaryDomain: data && data.domain, max: 3 })
      else if (field.type === 'json') display = h('pre', null, JSON.stringify(value, null, 2))
      else display = formatFieldValue(field, value)
      return h(
        'div',
        { key: field.id, className: 'hs-profile-fact' },
        h('span', { className: 'label' }, field.label),
        h('div', { className: 'value' }, display || '—'),
      )
    }),
  )
}

function CardMarkdownModal({ t, title, content, onSave, onClose }) {
  const [draftTitle, setDraftTitle] = useState(title || '')
  const [draft, setDraft] = useState(content || '')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const toast = useToast()
  const save = async () => {
    if (!draftTitle.trim()) {
      setError(t('profile.cardTitle'))
      return
    }
    setBusy(true)
    setError('')
    try {
      await onSave({ title: draftTitle.trim(), content: draft })
      onClose()
    } catch (err) {
      setError(String(err.message || err))
      toast(String(err.message || err), 'error')
    } finally {
      setBusy(false)
    }
  }
  return h(
    Modal,
    {
      title: t('profile.editCard'),
      onClose,
      width: 960,
      footer: [
        h(Btn, { key: 'c', onClick: onClose }, t('detail.cancel')),
        h(Btn, { key: 's', variant: 'primary', onClick: save, disabled: busy }, t('detail.save')),
      ],
    },
    h(
      'div',
      { className: 'hs-col', style: { gap: 8 } },
      h('div', { className: 'hs-field' }, h('label', null, t('profile.cardTitle')), h(Input, { value: draftTitle, onChange: setDraftTitle, autoFocus: true })),
      error ? h('div', { className: 'hs-error' }, error) : null,
      h(
        'div',
        { className: 'hs-profile-editor' },
        h('div', { className: 'hs-col' }, h('span', { className: 'hs-small hs-muted' }, t('profile.cardContent')), h(TextArea, { value: draft, onChange: setDraft, rows: 18 })),
        h('div', { className: 'hs-col' }, h('span', { className: 'hs-small hs-muted' }, t('profile.preview')), h('div', { className: 'hs-profile-preview hs-prose' }, renderMarkdown(draft) || h('span', { className: 'hs-faint' }, '—'))),
      ),
    ),
  )
}

function CardInlineEditor({ t, card, title, content, isNew, onSave, onCancel }) {
  const [draftTitle, setDraftTitle] = useState(title || '')
  const [draftContent, setDraftContent] = useState(content || '')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const save = async () => {
    if (card.type !== 'field' && !draftTitle.trim()) {
      setError(t('profile.cardTitle'))
      return
    }
    if (isNew && !draftContent.trim()) {
      setError('内容不能为空')
      return
    }
    setBusy(true)
    setError('')
    try {
      await onSave({ title: draftTitle.trim() || card.title, content: draftContent })
    } catch (err) {
      setError(String(err.message || err))
    } finally {
      setBusy(false)
    }
  }
  const onKeyDown = (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
      event.preventDefault()
      void save()
    } else if (event.key === 'Escape') {
      event.preventDefault()
      onCancel()
    }
  }
  return h(
    'div',
    { className: 'hs-profile-inline-editor' },
    card.type !== 'field'
      ? h(
          'div',
          { className: 'hs-field' },
          h('label', null, t('profile.cardTitle')),
          h(Input, { value: draftTitle, onChange: setDraftTitle }),
        )
      : null,
    error ? h('div', { className: 'hs-error' }, error) : null,
    h(
      'div',
      { className: 'hs-profile-inline-panes' },
      h(
        'div',
        { className: 'hs-col', style: { minWidth: 0 } },
        h('span', { className: 'hs-small hs-muted' }, t('profile.cardContent')),
        h(TextArea, { value: draftContent, onChange: setDraftContent, onKeyDown, rows: 10, autoFocus: true }),
      ),
      h(
        'div',
        { className: 'hs-col', style: { minWidth: 0 } },
        h('span', { className: 'hs-small hs-muted' }, t('profile.preview')),
        h('div', { className: 'hs-profile-inline-preview hs-prose' }, renderMarkdown(draftContent) || h('span', { className: 'hs-faint' }, '—')),
      ),
    ),
    h(
      'div',
      { className: 'hs-profile-inline-actions' },
      h('span', { className: 'hs-profile-inline-hint' }, '⌘/Ctrl + Enter 保存 · Esc 取消'),
      h('span', { className: 'hs-spacer' }),
      h(Btn, { size: 'small', onClick: onCancel }, t('detail.cancel')),
      h(Btn, { size: 'small', variant: 'primary', onClick: save, disabled: busy }, t('detail.save')),
    ),
  )
}

function ProfileCards({ api, t, type, entity, fields, data, outputs, profileMarkdown, rules, onChanged }) {
  const rawStored = Array.isArray(data.profile_cards) ? data.profile_cards : null
  const stored = rawStored && type === 'talent' ? normalizeTalentCards(rawStored, fields, profileMarkdown, t) : rawStored
  const defaultCards = defaultProfileCards({ type, entity, fields, data, outputs, profileMarkdown, rules, t })
  let cards = stored !== null ? stored : defaultCards
  if (type === 'job' && stored !== null) {
    const byId = new Map(stored.map((card) => [card.id, card]))
    const merged = defaultCards.map((card) => byId.get(card.id) || card)
    for (const card of stored) {
      if (!defaultCards.some((entry) => entry.id === card.id) && (card.origin === 'user' || card.origin === 'ai' || !card.origin)) merged.push(card)
    }
    cards = merged
  }
  const excluded = profileHeaderFieldIds(type, rules)
  const jobSystemCardIds = new Set(type === 'job' ? defaultCards.filter((card) => card.origin === 'system').map((card) => card.id) : [])
  const visibleCards = cards.filter((card) => {
    if (card.type === 'field' && excluded.has(card.fieldId)) return false
    if (profileCardHasContent(card, data, excluded)) return true
    return type === 'job' && card.origin === 'system' && jobSystemCardIds.has(card.id)
  })
  const [inlineEdit, setInlineEdit] = useState(null)
  const [editingFacts, setEditingFacts] = useState(null)
  const [deleteCard, setDeleteCard] = useState(null)
  const [dragId, setDragId] = useState('')
  const [overId, setOverId] = useState('')
  const toast = useToast()
  const saveCards = async (next) => {
    await api.call('entities/update', { id: entity.id, data: { profile_cards: next } })
    await onChanged()
  }
  const startInline = (card) => {
    setInlineEdit({
      card,
      isNew: false,
      title: card.title,
      content: card.type === 'field' ? String(data[card.fieldId] || '') : card.content || '',
    })
  }
  const openEdit = (card) => {
    if (card.type === 'facts') setEditingFacts(card)
    else startInline(card)
  }
  const addCard = () => {
    setInlineEdit({
      isNew: true,
      card: { id: `custom-${Date.now()}`, type: 'markdown', title: t('profile.addContent'), content: '', origin: 'user' },
      title: t('profile.addContent'),
      content: '',
    })
  }
  const saveInline = async ({ title, content }) => {
    const card = inlineEdit.card
    if (card.type === 'field') {
      await api.call('entities/update', { id: entity.id, data: { [card.fieldId]: content } })
      await onChanged()
      setInlineEdit(null)
      return
    }
    const nextCard = { ...card, title, content, origin: 'user', updatedAt: new Date().toISOString() }
    const next = inlineEdit.isNew ? [...cards, nextCard] : cards.map((item) => (item.id === card.id ? nextCard : item))
    await saveCards(next)
    setInlineEdit(null)
  }
  const reorder = async (sourceId, targetId) => {
    if (!sourceId || !targetId || sourceId === targetId) return
    const next = cards.slice()
    const from = next.findIndex((card) => card.id === sourceId)
    const to = next.findIndex((card) => card.id === targetId)
    if (from < 0 || to < 0) return
    const [moved] = next.splice(from, 1)
    next.splice(to, 0, moved)
    try {
      await saveCards(next)
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  const cardFields = (card) => (card.fields || []).map((id) => (fields || []).find((field) => field.id === id)).filter(Boolean)
  const draft = inlineEdit && inlineEdit.isNew ? inlineEdit : null
  return h(
    'div',
    { className: 'hs-profile' },
    h(
      'div',
      { className: 'hs-profile-grid' },
      visibleCards.map((card) => {
        const wide = card.type === 'markdown' || card.type === 'field' || (type === 'talent' && card.id === 'talent-basic') || (type === 'job' && card.id === 'job-basic')
        const isEditing = inlineEdit && !inlineEdit.isNew && inlineEdit.card.id === card.id
        const body = isEditing
          ? h(CardInlineEditor, {
              t,
              card,
              title: inlineEdit.title,
              content: inlineEdit.content,
              isNew: false,
              onSave: saveInline,
              onCancel: () => setInlineEdit(null),
            })
          : card.type === 'facts'
            ? h(ProfileFactsBody, { fields: cardFields(card), data, taxonomy: rules && rules.taxonomy, single: type === 'talent' && card.id === 'talent-basic', excluded })
            : card.type === 'field'
              ? (data[card.fieldId]
                  ? card.fieldId === 'original_jd'
                    ? h('div', { className: 'hs-job-jd' }, String(data[card.fieldId]))
                    : h('div', { className: 'hs-prose' }, renderMarkdown(String(data[card.fieldId])))
                  : h('div', { className: 'hs-profile-card-empty' }, t('profile.emptyCard')))
              : card.content
                ? h('div', { className: 'hs-prose' }, renderMarkdown(card.content))
                : h('div', { className: 'hs-profile-card-empty' }, t('profile.emptyCard'))
        return h(
          'article',
          {
            key: card.id,
            className: cls('hs-profile-card', wide && 'is-wide', dragId === card.id && 'is-dragging', overId === card.id && 'is-drag-over'),
            onDragOver: (event) => {
              event.preventDefault()
              setOverId(card.id)
            },
            onDragLeave: () => setOverId((value) => (value === card.id ? '' : value)),
            onDrop: (event) => {
              event.preventDefault()
              let source = ''
              try {
                source = event.dataTransfer.getData('text/plain')
              } catch {}
              void reorder(source || dragId, card.id)
              setDragId('')
              setOverId('')
            },
          },
          h(
            'div',
            { className: 'hs-profile-card-head' },
            h(
              'span',
              {
                className: 'hs-profile-card-grip',
                title: t('profile.dragHint'),
                draggable: true,
                onDragStart: (event) => {
                  setDragId(card.id)
                  try {
                    event.dataTransfer.effectAllowed = 'move'
                    event.dataTransfer.setData('text/plain', card.id)
                  } catch {}
                },
                onDragEnd: () => {
                  setDragId('')
                  setOverId('')
                },
              },
              h(Icon, { name: 'grip', size: 14 }),
            ),
            h('span', { className: 'hs-profile-card-title', title: card.title }, card.title),
            card.origin === 'ai' || card.origin === 'user'
              ? h('span', { className: 'hs-profile-card-origin' }, card.origin === 'ai' ? t('profile.ai') : t('profile.manual'))
              : null,
            h(
              'div',
              { className: 'hs-profile-card-actions' },
              h(IconBtn, { name: 'edit', size: 13, label: t('profile.editCard'), onClick: () => openEdit(card) }),
              h(IconBtn, { name: 'trash', size: 13, label: t('profile.deleteCard'), onClick: () => setDeleteCard(card) }),
            ),
          ),
          h(
            'div',
            {
              className: 'hs-profile-card-body',
              onClick: (event) => {
                if (isEditing || card.type === 'facts') return
                if (event.target.closest('button, a, input, textarea')) return
                const selection = window.getSelection && window.getSelection()
                if (selection && !selection.isCollapsed && String(selection).trim()) return
                startInline(card)
              },
            },
            body,
          ),
        )
      }),
    ),
    draft
      ? h(
          'article',
          { className: 'hs-profile-card is-wide', style: { marginTop: 12 } },
          h(
            'div',
            { className: 'hs-profile-card-head' },
            h('span', { className: 'hs-profile-card-title' }, t('profile.addContent')),
          ),
          h(
            'div',
            { className: 'hs-profile-card-body' },
            h(CardInlineEditor, {
              t,
              card: draft.card,
              title: draft.title,
              content: draft.content,
              isNew: true,
              onSave: saveInline,
              onCancel: () => setInlineEdit(null),
            }),
          ),
        )
      : null,
    !draft
      ? h(
          'div',
          { className: 'hs-profile-footer' },
          h(Btn, { size: 'small', icon: 'plus', onClick: addCard }, t('profile.addContent')),
        )
      : null,
    editingFacts
      ? h(EditFieldsModal, {
          api,
          t,
          entity,
          fields: cardFields(editingFacts).filter((field) => !field.hidden && !excluded.has(field.id)),
          rules,
          onClose: () => setEditingFacts(null),
          onSaved: () => {
            setEditingFacts(null)
            onChanged()
          },
        })
      : null,
    deleteCard
      ? h(Confirm, {
          title: t('profile.deleteCard'),
          danger: true,
          t,
          onCancel: () => setDeleteCard(null),
          onConfirm: async () => {
            const target = deleteCard
            setDeleteCard(null)
            try {
              await saveCards(cards.filter((card) => card.id !== target.id))
            } catch (error) {
              toast(String(error.message || error), 'error')
            }
          },
          children: t('profile.confirmDeleteCard'),
        })
      : null,
  )
}

const RESUME_EXTS = new Set(['pdf', 'doc', 'docx', 'odt', 'rtf'])

function isResumeDocument(document) {
  return Boolean(document) && document.role !== 'report' && RESUME_EXTS.has(String(document.ext || '').toLowerCase())
}

function isResumeSourceDocument(document) {
  return Boolean(document) && document.role !== 'report'
}

function defaultResumeFor(documents, data) {
  const list = (Array.isArray(documents) ? documents : []).filter(isResumeSourceDocument)
  const saved = data && data.default_resume ? list.find((document) => document.id === data.default_resume) : null
  if (saved) return saved
  const resumes = list.filter(isResumeDocument)
  return resumes[0] || list[0] || null
}

function TalentResumeTab({ api, t, detail, data, onChanged }) {
  const documents = (detail.documents || []).filter(isResumeSourceDocument)
  const preferred = defaultResumeFor(documents, data)
  const [selectedId, setSelectedId] = useState(preferred ? preferred.id : '')
  useEffect(() => {
    if (selectedId && documents.some((document) => document.id === selectedId)) return
    setSelectedId(preferred ? preferred.id : '')
  }, [detail.documents, data && data.default_resume])
  const document = documents.find((entry) => entry.id === selectedId) || preferred
  if (!document) return h('div', { className: 'hs-empty-small' }, t('detail.noFiles'))
  return h(FilePreview, {
    key: document.id,
    api,
    t,
    document,
    documents,
    onSelect: setSelectedId,
    onInvalid: onChanged,
  })
}

function TalentAttachmentsTab({ api, t, entity, detail, onChanged }) {
  const documents = detail.documents || []
  const data = (entity && entity.data) || {}
  const [busyId, setBusyId] = useState('')
  const toast = useToast()
  const current = defaultResumeFor(documents, data)
  const act = async (endpoint, payload) => {
    try {
      await api.call(endpoint, payload)
      await onChanged()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  const setDefault = async (document) => {
    setBusyId(document.id)
    try {
      await api.call('documents/setDefaultResume', { entityId: entity.id, documentId: document.id })
      await onChanged()
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setBusyId('')
    }
  }
  if (!documents.length) return h('div', { className: 'hs-empty-small' }, t('detail.noFiles'))
  return h(
    'div',
    { className: 'hs-col', style: { gap: 8 } },
    h(
      'div',
      { className: 'hs-row', style: { gap: 8 } },
      h('h3', { style: { margin: 0 } }, t('detail.attachments')),
      h('span', { className: 'hs-spacer' }),
      h('span', { className: 'hs-tiny hs-muted' }, t('detail.resumeCount', { n: documents.length })),
    ),
    documents.map((document) => {
      const path = document.primary_path || document.rel_path
      const isDefault = current && current.id === document.id
      const isReport = document.role === 'report'
      return h(
        'div',
        { key: document.id, className: 'hs-file-card' },
        h(
          'div',
          { className: 'hs-file-main' },
          h('div', { className: 'hs-file-name', title: document.name }, document.name),
          h('div', { className: 'hs-file-sub', title: path }, path),
          h(
            'div',
            { className: 'hs-row hs-wrap', style: { gap: 4, marginTop: 3 } },
            document.status && document.status !== 'ready' ? h(Chip, { tone: 'warn' }, t(`files.status.${document.status}`)) : null,
            isDefault ? h(Chip, { tone: 'accent' }, t('detail.defaultResume')) : null,
          ),
        ),
        h(
          'div',
          { className: 'hs-row', style: { gap: 2 } },
          !isDefault && !isReport
            ? h(Btn, { size: 'small', icon: 'check', onClick: () => void setDefault(document), disabled: busyId === document.id }, t('detail.setDefaultResume'))
            : null,
          h(IconBtn, { name: 'external', label: t('detail.open'), onClick: () => act('documents/open', { id: document.id }) }),
          h(IconBtn, { name: 'folder', label: t('detail.reveal'), onClick: () => act('documents/reveal', { id: document.id }) }),
        ),
      )
    }),
  )
}

function basicHasValue(value) {
  if (value === undefined || value === null) return false
  if (typeof value === 'string') return value.trim() !== ''
  if (Array.isArray(value)) return value.length > 0
  if (typeof value === 'object') return Boolean(value.id || value.label || Object.keys(value).length)
  return true
}

function TalentBasicInfo({ t, fields, data, entity }) {
  const ignored = new Set(['name', 'domain', 'tags', 'default_resume', 'profile_cards'])
  const groupDefs = [
    { id: 'contact', label: t('detail.groupContact'), ids: ['phone', 'email'] },
    { id: 'career', label: t('detail.groupCareer'), ids: ['current_title', 'current_company', 'city'] },
    { id: 'education', label: t('detail.groupEducation'), ids: ['highest_degree', 'top_school'] },
    { id: 'personal', label: '年龄', ids: ['birthday', 'guessed_age'] },
  ]
  const byId = new Map((fields || []).map((field) => [field.id, field]))
  const known = new Set(groupDefs.flatMap((group) => group.ids))
  const extras = (fields || []).filter(
    (field) =>
      !field.hidden &&
      !ignored.has(field.id) &&
      !known.has(field.id) &&
      field.type !== 'json' &&
      field.type !== 'longtext' &&
      field.type !== 'taxonomy' &&
      field.type !== 'taxonomy_domain',
  )
  if (extras.length) groupDefs.push({ id: 'other', label: t('detail.groupOther'), ids: extras.map((field) => field.id) })
  const groups = groupDefs
    .map((group) => ({
      ...group,
      fields: group.ids.map((id) => byId.get(id)).filter(Boolean).filter((field) => basicHasValue(data[field.id])),
    }))
    .filter((group) => group.fields.length > 0)
  const meta = []
  if (entity.created_at) meta.push(t('detail.created', { value: formatDate(entity.created_at) }))
  if (entity.updated_at) meta.push(t('detail.updated', { value: formatDate(entity.updated_at) }))
  if (!groups.length) {
    return h('div', { className: 'hs-empty-small' }, t('detail.emptyFields'))
  }
  return h(
    'div',
    { className: 'hs-basic-groups' },
    groups.map((group) =>
      h(
        'section',
        { key: group.id, className: 'hs-basic-group' },
        h('h4', null, group.label),
        h(
          'div',
          { className: 'hs-basic-grid' },
          group.fields.map((field) =>
            h(
              'div',
              { key: field.id, className: 'hs-basic-item' },
              h('span', { className: 'hs-basic-label' }, field.label),
              h('div', { className: 'hs-basic-value' }, formatFieldValue(field, data[field.id]) || '—'),
            ),
          ),
        ),
      ),
    ),
    meta.length ? h('div', { className: 'hs-basic-meta' }, meta.join(' · ')) : null,
  )
}

function TalentProfileTab({ api, t, entity, fields, data, rules, outputs, onChanged }) {
  const profile = (outputs || []).find((output) => output.kind === 'profile_talent' && String(output.content || '').trim()) || null
  const task = useGenerationTask(entity.id, 'profile_talent')
  const handled = useRef('')
  useEffect(() => {
    if (task && task.status === 'done' && handled.current !== task.id) {
      handled.current = task.id
      onChanged()
    }
  }, [task, onChanged])
  const running = Boolean(task && ['running', 'cancelling'].includes(task.status))
  const taskError = task && task.status === 'failed' ? task.error : ''
  const start = () => {
    void generationStore.start({ api, scopeId: entity.id, kind: 'profile_talent', label: t('detail.profile') })
  }
  const stop = () => {
    if (task) void generationStore.cancel(task.id)
  }
  const storedCards = Boolean(data && Array.isArray(data.profile_cards) && data.profile_cards.length)
  const hasStructuredValues = (fields || []).some((field) => !field.hidden && profileHasValue(data[field.id]))
  if (profile || storedCards || hasStructuredValues) {
    return h(ProfileCards, {
      api,
      t,
      type: 'talent',
      entity,
      fields,
      data,
      outputs,
      profileMarkdown: profile ? profile.content : '',
      rules,
      onChanged,
    })
  }
  return h(
    'div',
    { className: 'hs-empty-center' },
    running
      ? h(Btn, { size: 'small', variant: 'danger', icon: 'close', onClick: stop }, t('detail.stopGeneration'))
      : task && task.status === 'done'
        ? h(Spinner, null)
        : h(Btn, { size: 'small', variant: 'primary', icon: 'sparkles', onClick: start }, t('detail.generateContent')),
    taskError ? h('div', { className: 'hs-error', style: { marginTop: 8 } }, taskError) : null,
  )
}

function InlineHeaderField({ api, t, entity, field, value, rules, onChanged, children }) {
  const [anchor, setAnchor] = useState(null)
  const [draft, setDraft] = useState(value)
  const draftRef = useRef(value)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const toast = useToast()
  const open = (event) => {
    setDraft(value)
    draftRef.current = value
    setError('')
    setAnchor(event.currentTarget)
  }
  const change = (next) => {
    draftRef.current = next
    setDraft(next)
  }
  const close = () => {
    if (!busy) setAnchor(null)
  }
  const save = async () => {
    if (busy) return
    setBusy(true)
    setError('')
    try {
      await api.call('entities/update', { id: entity.id, data: { [field.id]: draftRef.current === undefined ? null : draftRef.current } })
      setAnchor(null)
      await onChanged()
    } catch (err) {
      const message = String(err.message || err)
      setError(message)
      toast(message, 'error')
    } finally {
      setBusy(false)
    }
  }
  return h(
    'span',
    { className: 'hs-inline-field-wrap' },
    h(
      'button',
      {
        type: 'button',
        className: 'hs-inline-field',
        title: `${field.label} · 点击修改`,
        onClick: open,
      },
      children,
    ),
    anchor
      ? h(
          Popover,
          { anchor, onClose: close, width: 340 },
          h(
            'div',
            { className: 'hs-col', style: { gap: 8 } },
            h('div', { className: 'hs-small hs-muted' }, field.label),
            h(FieldEditor, {
              field,
              value: draft,
              onChange: change,
              rules: rules || {},
              api,
              t,
              onEnter: (event) => { if (!event || event.key === 'Enter') void save() },
            }),
            error ? h('div', { className: 'hs-error hs-small' }, error) : null,
            h(
              'div',
              { className: 'hs-row', style: { gap: 6, justifyContent: 'flex-end' } },
              h(Btn, { size: 'small', onClick: close, disabled: busy }, t('detail.cancel')),
              h(Btn, { size: 'small', variant: 'primary', onClick: save, disabled: busy }, busy ? t('detail.saving') : t('detail.save')),
            ),
          ),
        )
      : null,
  )
}

function HeaderFieldsModal({ api, t, type = 'talent', rules, fields, onSaved, onClose }) {
  const defaults = (rules.headerFields && rules.headerFields[type]) || (type === 'job' ? ['domain', 'tags', 'location'] : ['domain', 'tags', 'city'])
  const candidates = (fields || []).filter(
    (field) =>
      !field.hidden &&
      !['name', 'title', 'default_resume'].includes(field.id) &&
      !field.archiveOnly &&
      field.type !== 'json' &&
      field.type !== 'longtext',
  )
  const [selected, setSelected] = useState(() => new Set(defaults))
  const subtitleDefaults = (rules.headerSubtitles && rules.headerSubtitles[type]) || []
  const [subtitleSelected, setSubtitleSelected] = useState(() => new Set(subtitleDefaults))
  const [busy, setBusy] = useState(false)
  const toast = useToast()
  const toggle = (id, checked) => {
    setSelected((prev) => {
      const next = new Set(prev)
      if (checked) next.add(id)
      else next.delete(id)
      return next
    })
    if (checked) setSubtitleSelected((prev) => { const next = new Set(prev); next.delete(id); return next })
  }
  const toggleSubtitle = (id, checked) => {
    setSubtitleSelected((prev) => {
      const next = new Set(prev)
      if (checked) next.add(id)
      else next.delete(id)
      return next
    })
    if (checked) setSelected((prev) => { const next = new Set(prev); next.delete(id); return next })
  }
  const save = async () => {
    setBusy(true)
    try {
      const next = JSON.parse(JSON.stringify(rules))
      next.headerFields = { ...(next.headerFields || {}), [type]: candidates.filter((field) => selected.has(field.id)).map((field) => field.id) }
      next.headerSubtitles = { ...(next.headerSubtitles || {}), [type]: candidates.filter((field) => subtitleSelected.has(field.id) && !selected.has(field.id)).map((field) => field.id) }
      const result = await api.call('rules/save', { rules: next })
      if (!result.ok) throw new Error((result.errors || []).join('\n'))
      if (typeof onSaved === 'function') await onSaved(next.headerFields[type])
      onClose()
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setBusy(false)
    }
  }
  return h(
    Modal,
    {
      title: t('detail.titleFields'),
      onClose,
      width: 560,
      footer: [
        h(Btn, { key: 'c', onClick: onClose }, t('detail.cancel')),
        h(Btn, { key: 's', variant: 'primary', onClick: save, disabled: busy }, t('detail.save')),
      ],
    },
    h('div', { className: 'hs-small hs-muted', style: { marginBottom: 8 } }, t('detail.titleFieldsHint')),
    h(
      'div',
      { className: 'hs-title-field-grid' },
      candidates.map((field) =>
        h(
          'label',
          { key: field.id, className: 'hs-title-field-item' },
          h('input', { type: 'checkbox', checked: selected.has(field.id), onChange: (event) => toggle(field.id, event.target.checked) }),
          h('span', null, field.label),
        ),
      ),
    ),
    h('div', { className: 'hs-small hs-muted', style: { marginTop: 14, marginBottom: 6 } }, '副标题字段（已选入标题字段的不能重复）'),
    h(
      'div',
      { className: 'hs-title-field-grid' },
      candidates.filter((field) => !selected.has(field.id)).map((field) =>
        h(
          'label',
          { key: `subtitle-${field.id}`, className: 'hs-title-field-item' },
          h('input', { type: 'checkbox', checked: subtitleSelected.has(field.id), onChange: (event) => toggleSubtitle(field.id, event.target.checked) }),
          h('span', null, field.label),
        ),
      ),
    ),
  )
}

const TALENT_TAB_DEFAULT_ORDER = ['resume', 'basic', 'pipelines', 'attachments', 'records', 'log']

function readTalentTabOrder() {
  try {
    if (typeof window === 'undefined') return TALENT_TAB_DEFAULT_ORDER
    const stored = JSON.parse(window.localStorage.getItem('hiresynapse.talentTabOrder') || 'null')
    if (!Array.isArray(stored)) return TALENT_TAB_DEFAULT_ORDER
    const order = stored.filter((id) => TALENT_TAB_DEFAULT_ORDER.includes(id))
    for (const id of TALENT_TAB_DEFAULT_ORDER) {
      if (!order.includes(id)) order.push(id)
    }
    return order
  } catch {
    return TALENT_TAB_DEFAULT_ORDER
  }
}

function saveTalentTabOrder(order) {
  try {
    window.localStorage.setItem('hiresynapse.talentTabOrder', JSON.stringify(order))
  } catch {}
}

function headerFactColor(field) {
  const colors = {
    phone: '#0EA5E9',
    email: '#0EA5E9',
    wechat: '#0EA5E9',
    current_title: '#1D9BF0',
    current_company: '#1D9BF0',
    city: '#14B8A6',
    years: '#8B5CF6',
    highest_degree: '#F59E0B',
    top_school: '#F59E0B',
    major: '#F59E0B',
    salary_current: '#10B981',
    salary_expected: '#10B981',
    availability: '#F59E0B',
    status: '#F91880',
    source: '#64748B',
  }
  if (colors[field.id]) return colors[field.id]
  if (field.type === 'number') return '#8B5CF6'
  if (field.type === 'date') return '#14B8A6'
  if (field.type === 'select' || field.type === 'multiselect') return '#F59E0B'
  if (field.type === 'phone' || field.type === 'email' || field.type === 'url') return '#0EA5E9'
  if (field.type === 'ref' || field.type === 'entity') return '#1D9BF0'
  return '#64748B'
}

function SkillPanel({ api, t, entity, rules, onChanged, wikiMode = false }) {
  const skills = (Array.isArray(rules && rules.skills) ? rules.skills : []).filter((skill) => { const category = skill.category || 'common'; return category === 'common' || category === entity.type })
  const [skillId, setSkillId] = useState(skills[0] ? skills[0].id : '')
  const [draft, setDraft] = useState('')
  const [editing, setEditing] = useState(false)
  const [busy, setBusy] = useState(false)
  const [saving, setSaving] = useState(false)
  const [refine, setRefine] = useState('')
  const [error, setError] = useState('')
  const toast = useToast()
  useEffect(() => {
    if (!skills.length) return
    if (!skills.some((skill) => skill.id === skillId)) setSkillId(skills[0].id)
  }, [rules, skillId])
  const generate = async (withRefine = false) => {
    if (!skillId) return
    setBusy(true)
    setError('')
    try {
      const value = await api.call('skills/generate', {
        entityId: entity.id,
        skillId,
        currentContent: withRefine ? draft : '',
        instruction: withRefine ? refine.trim() : '',
      })
      setDraft(String((value && value.content) || ''))
      setEditing(false)
      if (withRefine) setRefine('')
    } catch (err) {
      setError(String(err.message || err))
    } finally {
      setBusy(false)
    }
  }
  const save = async () => {
    if (!draft.trim()) return
    setSaving(true)
    try {
      const activeSkill = skills.find((skill) => skill.id === skillId) || {}
      const toWiki = activeSkill.destination === 'wiki' || (!activeSkill.destination || activeSkill.destination === 'auto') && wikiMode
      if (toWiki) {
        await api.call('wiki/append', {
          entityId: entity.id,
          title: `${activeSkill.title || t('detail.skill')} · ${t('company.aiSection')}`,
          content: draft,
          origin: 'ai',
          source: 'Skill',
        })
        toast(t('company.savedToWiki'))
      } else {
        await api.call('skill_records/save', { entityId: entity.id, skillId, content: draft })
        toast(t('detail.skillSaved'))
      }
      await onChanged()
    } catch (err) {
      setError(String(err.message || err))
    } finally {
      setSaving(false)
    }
  }
  if (!skills.length) return h('div', { className: 'hs-empty-small' }, t('detail.skillNoSkills'))
  return h(
    'div',
    { className: 'hs-card' },
    h('div', { className: 'hs-row', style: { marginBottom: 6 } }, h('h3', { style: { margin: 0 } }, t('detail.skill')), h('span', { className: 'hs-spacer' })),
    h('div', { className: 'hs-small hs-muted', style: { marginBottom: 8 } }, t('detail.skillHint')),
    h(
      'div',
      { className: 'hs-row', style: { marginBottom: 10 } },
      h(Select, { value: skillId, onChange: setSkillId, options: skills.map((skill) => ({ value: skill.id, label: skill.title || skill.id })), className: 'is-small' }),
      h(Btn, { size: 'small', variant: 'primary', icon: 'sparkles', onClick: () => generate(false), disabled: busy || !skillId }, busy ? t('detail.generating') : t('detail.skillGenerate')),
    ),
    error ? h('div', { className: 'hs-error', style: { marginBottom: 8 } }, error) : null,
    draft
      ? h(
          'div',
          { className: 'hs-col hs-skill-result', style: { gap: 8 } },
          h(
            'div',
            { className: 'hs-row' },
            h('span', { className: 'hs-small hs-muted' }, t('detail.skillResult')),
            h('span', { className: 'hs-spacer' }),
            h(Btn, { size: 'small', variant: 'ghost', onClick: () => setEditing((value) => !value) }, editing ? t('detail.skillPreview') : t('detail.skillEdit')),
          ),
          editing
            ? h(TextArea, { value: draft, onChange: setDraft, rows: 12 })
            : h('div', { className: 'hs-prose', style: { maxHeight: 360, overflow: 'auto' } }, renderMarkdown(draft)),
          h(
            'div',
            { className: 'hs-row', style: { gap: 6 } },
            h(Input, { value: refine, onChange: setRefine, placeholder: t('detail.skillRefinePlaceholder'), onKeyDown: (event) => { if (event.key === 'Enter') { event.preventDefault(); void generate(true) } } }),
            h(Btn, { size: 'small', icon: 'sparkles', onClick: () => generate(true), disabled: busy || !refine.trim() }, t('detail.skillRefine')),
          ),
          h(
            'div',
            { className: 'hs-skill-actions' },
            h(Btn, { size: 'small', variant: 'primary', onClick: save, disabled: saving || !draft.trim() }, t('detail.skillSave')),
          ),
        )
      : h('div', { className: 'hs-empty-small' }, t('detail.skillEmpty')),
  )
}

function TalentSkillRecords({ api, t, entity, records, onChanged }) {
  const [editing, setEditing] = useState(null)
  const [draft, setDraft] = useState('')
  const [busy, setBusy] = useState(false)
  const [confirmRecord, setConfirmRecord] = useState(null)
  const toast = useToast()
  const save = async () => {
    if (!editing || !draft.trim()) return
    setBusy(true)
    try {
      await api.call('skill_records/update', { id: editing.id, content: draft })
      setEditing(null)
      toast(t('detail.saved'))
      await onChanged()
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setBusy(false)
    }
  }
  const remove = async (record) => {
    try {
      await api.call('skill_records/delete', { id: record.id })
      await onChanged()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  if (!records.length) return h('div', { className: 'hs-empty-small' }, t('detail.skillRecordsEmpty'))
  return h(
    'div',
    { className: 'hs-skill-records' },
    records.map((record) =>
      h(
        'div',
        { key: record.id, className: 'hs-skill-record' },
        h(
          'div',
          { className: 'hs-skill-record-head' },
          h('span', { className: 'hs-skill-record-title' }, record.title || 'Skill'),
          h('span', { className: 'hs-small hs-muted' }, formatDate(record.created_at)),
          h('span', { className: 'hs-spacer' }),
          editing && editing.id === record.id
            ? null
            : h(IconBtn, { name: 'edit', size: 13, label: t('detail.skillRecordsEdit'), onClick: () => { setEditing(record); setDraft(record.content) } }),
          h(IconBtn, { name: 'trash', size: 13, label: t('common.delete'), onClick: () => setConfirmRecord(record) }),
        ),
        editing && editing.id === record.id
          ? h(
              'div',
              { className: 'hs-col', style: { gap: 6 } },
              h(TextArea, { value: draft, onChange: setDraft, rows: 10 }),
              h('div', { className: 'hs-row' }, h('span', { className: 'hs-spacer' }), h(Btn, { size: 'small', onClick: () => setEditing(null) }, t('common.cancel')), h(Btn, { size: 'small', variant: 'primary', onClick: save, disabled: busy || !draft.trim() }, t('detail.save'))),
            )
          : h('div', { className: 'hs-prose' }, renderMarkdown(record.content)),
      ),
    ),
    confirmRecord
      ? h(Confirm, {
          title: t('common.delete'),
          danger: true,
          t,
          onCancel: () => setConfirmRecord(null),
          onConfirm: () => { const record = confirmRecord; setConfirmRecord(null); void remove(record) },
          children: t('detail.skillRecordsEmpty'),
        })
      : null,
  )
}

function DeleteEntityModal({ api, t, entity, onClose, onDeleted }) {
  const [preview, setPreview] = useState(null)
  const [cascade, setCascade] = useState(false)
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError('')
    api.call('recycle/preview', { id: entity.id, cascade })
      .then((value) => { if (!cancelled) setPreview(value) })
      .catch((err) => { if (!cancelled) setError(String(err.message || err)) })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [api, entity.id, cascade])
  const counts = (preview && preview.counts) || {}
  const requiresCascade = Boolean(preview && preview.requiresCascade)
  const confirm = async () => {
    if (requiresCascade && !cascade) return
    setBusy(true)
    setError('')
    try {
      await api.call('entities/delete', { id: entity.id, cascade: cascade || undefined })
      await onDeleted()
    } catch (err) {
      setError(String(err.message || err))
    } finally {
      setBusy(false)
    }
  }
  return h(
    Modal,
    {
      title: t('detail.delete'),
      onClose,
      footer: [
        h(Btn, { key: 'c', onClick: onClose }, t('detail.cancel')),
        h(Btn, { key: 'd', variant: 'danger', onClick: confirm, disabled: busy || loading || (requiresCascade && !cascade) }, busy ? t('detail.deleting') : t('detail.delete')),
      ],
    },
    loading ? h(Spinner, null) : error ? h('div', { className: 'hs-error' }, error) : h(
      'div',
      { className: 'hs-col', style: { gap: 10 } },
      h('div', null, t('detail.deleteConfirm', { name: entity.title })),
      h('div', { className: 'hs-small hs-muted' }, t('detail.deleteRecycleHint')),
      counts.entities
        ? h('div', { className: 'hs-small' }, t('detail.deleteCounts', {
            entities: counts.entities || 0,
            jobs: counts.jobs || 0,
            pipelines: counts.pipelines || 0,
            documents: counts.documents || 0,
            notes: counts.notes || 0,
            files: counts.files || 0,
          }))
        : null,
      requiresCascade
        ? h(
            'label',
            { className: 'hs-row', style: { gap: 7, alignItems: 'flex-start' } },
            h('input', { type: 'checkbox', checked: cascade, onChange: (event) => setCascade(event.target.checked), style: { marginTop: 3 } }),
            h('span', { className: 'hs-small' }, t('detail.deleteCascade', { n: (preview.jobs || []).length })),
          )
        : null,
      requiresCascade && !cascade ? h('div', { className: 'hs-small hs-warning' }, t('detail.deleteBlocked')) : null,
    ),
  )
}

function subtitleText(type, fields, data, rules, headerIds) {
  const configured = (rules.headerSubtitles && Array.isArray(rules.headerSubtitles[type]))
    ? rules.headerSubtitles[type]
    : (type === 'talent' ? ['current_title', 'current_company'] : type === 'job' ? ['client'] : ['website'])
  const hidden = new Set(Array.isArray(headerIds) ? headerIds : [])
  const defs = new Map((fields || []).map((field) => [field.id, field]))
  const parts = []
  for (const fieldId of configured) {
    if (hidden.has(fieldId)) continue
    const field = defs.get(fieldId)
    if (!field || field.hidden) continue
    const value = data ? data[fieldId] : undefined
    const text = valueLabel(value)
    if (text) parts.push(text)
  }
  return parts.join(' · ')
}

function TalentDetail({ api, t, rules, bootstrap, route, onBack, onOpen, onChanged, companionOpen, onNavigate }) {
  const detail = useDetail(api, 'talent', route.id)
  const [editing, setEditing] = useState(false)
  const [merging, setMerging] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [adding, setAdding] = useState(false)
  const [tab, setTab] = useState('basic')
  const [tabOrder, setTabOrder] = useState(readTalentTabOrder)
  const [dragTab, setDragTab] = useState('')
  const [dragOverTab, setDragOverTab] = useState('')
  const [notesOpen, setNotesOpen] = useState(true)
  const [asideTab, setAsideTab] = useState('notes')
  const [hrefEditor, setHrefEditor] = useState(false)
  const [tagging, setTagging] = useState(false)
  const [sourcingOpen, setSourcingOpen] = useState(false)
  const [actionsMenu, setActionsMenu] = useState(null)
  const [asideWidth, setAsideWidth] = useState(() => {
    try {
      if (typeof window === 'undefined') return 320
      const value = Number(window.localStorage.getItem('hiresynapse.talentAsideWidth'))
      return Number.isFinite(value) && value >= 260 && value <= 640 ? value : 320
    } catch {
      return 320
    }
  })
  const toast = useToast()
  if (detail.loading && !detail.data) return h('div', { className: 'hs-page' }, h(Spinner, null))
  if (detail.error && !detail.data) {
    return h('div', { className: 'hs-page' }, h('div', { className: 'hs-error' }, detail.error), h(Btn, { onClick: detail.reload }, t('app.retry')))
  }
  const entity = detail.data.entity
  const fields = currentFields(rules, 'talent', detail.data.fields)
  const data = entity.data || {}
  const subtitle = subtitleText('talent', fields, data, rules, (rules.headerFields && rules.headerFields.talent) || ['domain', 'tags', 'city'])
  const runAutoTag = async () => {
    if (tagging) return
    setTagging(true)
    try {
      const result = await api.call('tags/auto', { id: entity.id, deep: true, overwrite: true })
      await detail.reload()
      onChanged()
      toast(t('detail.tagDone', { n: (result.tags || []).length }))
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setTagging(false)
    }
  }
  const toggleArchive = async () => {
    try {
      const archived = Boolean(entity.archived_at)
      if (archived) await api.call('archive/restore', { kind: entity.type, id: entity.id })
      else await api.call('archive/entity', { id: entity.id })
      setActionsMenu(null)
      await detail.reload()
      await onChanged()
      toast(archived ? '已恢复归档' : '已归档')
    } catch (error) { toast(String(error.message || error), 'error') }
  }
  const headerActionDefs = {
    pipeline: { id: 'pipeline', icon: 'briefcase', label: t('detail.addToPipeline'), run: () => setAdding(true) },
    titleFields: { id: 'titleFields', icon: 'columns', label: t('detail.titleFields'), run: () => setHrefEditor(true) },
    aiTag: { id: 'aiTag', icon: 'tag', label: tagging ? t('detail.tagging') : t('detail.aiTag'), run: () => void runAutoTag(), disabled: tagging },
    edit: { id: 'edit', icon: 'edit', label: t('detail.edit'), run: () => setEditing(true) },
    merge: { id: 'merge', icon: 'merge', label: t('detail.merge'), run: () => setMerging(true) },
    delete: { id: 'delete', icon: 'trash', label: t('detail.delete'), run: () => setConfirmDelete(true) },
    headerFields: { id: 'headerFields', icon: 'columns', label: t('detail.titleFields'), run: () => setHrefEditor(true) },
  }
  const menuActions = [
    headerActionDefs.pipeline,
    { id: 'sourcing', icon: 'search', label: '加入寻访职位', run: () => setSourcingOpen(true) },
    headerActionDefs.edit,
    headerActionDefs.aiTag,
    headerActionDefs.headerFields,
    headerActionDefs.merge,
    { id: 'archive', icon: 'folder', label: entity.archived_at ? '恢复归档' : '归档', run: toggleArchive },
    headerActionDefs.delete,
  ].filter((action) => action && action.label)
  const titleFieldIds = (rules.headerFields && rules.headerFields.talent) || ['domain', 'tags', 'city']
  const titleFieldSet = fields.filter((field) => titleFieldIds.includes(field.id) && !field.hidden)
  const headerFacts = titleFieldSet
    .map((field) => {
      let display = null
      if (field.type === 'taxonomy_domain') {
        display = data[field.id] ? h(DomainPill, { taxonomy: rules.taxonomy, value: data[field.id] }) : null
      } else if (field.type === 'taxonomy') {
        const value = Array.isArray(data[field.id]) ? data[field.id] : []
        display = value.length ? h(TaxonomyPills, { taxonomy: rules.taxonomy, value, showDomain: false, primaryDomain: data.domain, max: 3 }) : null
      } else {
        const value = formatFieldValue(field, data[field.id])
        display = value ? h('span', { className: 'hs-header-fact', style: { '--fact-color': headerFactColor(field) } }, value) : null
      }
      if (!display) return null
      return h(InlineHeaderField, {
        key: field.id,
        api, t, entity, field, rules,
        value: data[field.id],
        onChanged: async () => { await detail.reload(); onChanged() },
      }, display)
    })
    .filter(Boolean)
  const startResize = (event) => {
    event.preventDefault()
    const startX = event.clientX
    const startWidth = asideWidth
    let width = startWidth
    const onMove = (moveEvent) => {
      width = Math.max(260, Math.min(640, startWidth + (startX - moveEvent.clientX)))
      setAsideWidth(width)
    }
    const onUp = () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
      try {
        window.localStorage.setItem('hiresynapse.talentAsideWidth', String(width))
      } catch {}
    }
    document.body.style.cursor = 'col-resize'
    document.body.style.userSelect = 'none'
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
  }
  const tabs = [
    { id: 'profile', label: t('profile.archive') },
    { id: 'jobs', label: t('detail.openJobs') },
    { id: 'processes', label: t('detail.processes') },
    { id: 'files', label: t('detail.files') },
    { id: 'log', label: t('detail.log') },
  ]
  const tabDefs = {
    basic: { id: 'basic', label: t('detail.basicInfo') },
    resume: { id: 'resume', label: t('detail.originalResume') },
    pipelines: { id: 'pipelines', label: t('detail.pipelinesTab') },
    attachments: { id: 'attachments', label: t('detail.attachments') },
    records: { id: 'records', label: t('detail.records') },
    log: { id: 'log', label: t('detail.log') },
  }
  const tabLabels = tabOrder.map((id) => tabDefs[id]).filter(Boolean)
  const moveTab = (source, target) => {
    if (!source || !target || source === target) return
    setTabOrder((prev) => {
      const next = prev.slice()
      const from = next.indexOf(source)
      const to = next.indexOf(target)
      if (from < 0 || to < 0) return prev
      next.splice(from, 1)
      next.splice(to, 0, source)
      saveTalentTabOrder(next)
      return next
    })
  }
  return h(
    'div',
    { className: 'hs-page hs-talent-page' },
    h(
      'div',
      { className: 'hs-page-head' },
      h(
        'div',
        { style: { minWidth: 0, flex: 1 } },
        h(
          'div',
          { className: 'hs-crumb' },
          h(
            'button',
            { type: 'button', className: 'hs-crumb-back', onClick: onBack },
            h(Icon, { name: 'arrowLeft', size: 13 }),
            h('span', null, t('nav.talent')),
          ),
          h('span', { className: 'hs-spacer' }),
          h(IconBtn, { name: 'more', label: t('detail.moreActions'), onClick: (event) => setActionsMenu(event.currentTarget) }),
          h(IconBtn, { name: 'close', label: '关闭', onClick: onBack }),
        ),
        h('h2', { className: 'hs-crumb-current', style: { marginTop: 6 } }, entity.title),
        subtitle ? h('div', { className: 'hs-sub', style: { marginTop: 4 } }, subtitle) : null,
        headerFacts.length ? h('div', { className: 'hs-header-facts' }, headerFacts) : null,
        recordTimesEnabled(bootstrap && bootstrap.settings)
          ? h(RecordTimestamps, { t, createdAt: entity.created_at, updatedAt: entity.updated_at })
          : null,
      ),
    ),
    detail.error ? h('div', { className: 'hs-error', style: { marginBottom: 10 } }, detail.error) : null,
    h(
      'div',
      { className: 'hs-detail hs-talent-detail', style: { marginTop: 20 } },
      h(
        'div',
        { className: 'hs-detail-main' },
        h(
          'div',
          { className: 'hs-tabs', role: 'tablist' },
          tabLabels.map((entry) =>
            h(
              'button',
              {
                key: entry.id,
                type: 'button',
                role: 'tab',
                draggable: true,
                'aria-selected': tab === entry.id,
                className: cls(
                  'hs-tab',
                  tab === entry.id && 'is-active',
                  dragTab === entry.id && 'is-dragging',
                  dragOverTab === entry.id && 'is-drag-over',
                ),
                onClick: () => setTab(entry.id),
                onDragStart: (event) => {
                  setDragTab(entry.id)
                  try {
                    event.dataTransfer.effectAllowed = 'move'
                    event.dataTransfer.setData('text/plain', entry.id)
                  } catch {}
                },
                onDragOver: (event) => {
                  event.preventDefault()
                  try {
                    event.dataTransfer.dropEffect = 'move'
                  } catch {}
                  setDragOverTab(entry.id)
                },
                onDragLeave: () => setDragOverTab((value) => (value === entry.id ? '' : value)),
                onDrop: (event) => {
                  event.preventDefault()
                  let source = ''
                  try {
                    source = event.dataTransfer.getData('text/plain')
                  } catch {}
                  moveTab(source || dragTab, entry.id)
                  setDragTab('')
                  setDragOverTab('')
                },
                onDragEnd: () => {
                  setDragTab('')
                  setDragOverTab('')
                },
              },
              entry.label,
            ),
          ),
        ),
        tab === 'basic'
          ? h(TalentProfileTab, { api, t, entity, fields, data, rules, outputs: detail.data.outputs, onChanged: detail.reload })
          : tab === 'resume'
              ? h(TalentResumeTab, { key: entity.id, api, t, detail: detail.data, data, onChanged: detail.reload })
              : tab === 'attachments'
                ? h(TalentAttachmentsTab, { api, t, entity, detail: detail.data, onChanged: detail.reload })
                : tab === 'records'
                  ? h(TalentSkillRecords, { api, t, entity, records: detail.data.skillRecords || [], onChanged: detail.reload })
                  : tab === 'log'
                  ? h(EntityActivityTimeline, {
                      api,
                      t,
                      entityId: entity.id,
                      fields,
                      version: `${entity.updated_at}|${(detail.data.pipelines || []).map((pipeline) => pipeline.updated_at).join(',')}`,
                    })
                  : h(
                      'div',
                      { className: 'hs-col', style: { gap: 10 } },
                      h('h3', { style: { margin: 0 } }, t('detail.processes')),
                      h(ProcessList, { api, t, pipelines: detail.data.pipelines, onOpen, rules, context: 'talent' }),
                    ),
      ),
      notesOpen
        ? h('div', {
            className: 'hs-detail-resizer',
            role: 'separator',
            'aria-orientation': 'vertical',
            title: t('detail.resizeAside'),
            onMouseDown: startResize,
            onDoubleClick: () => setAsideWidth(320),
          })
        : null,
      notesOpen
        ? h(
            'div',
            { className: 'hs-detail-aside', style: { '--hs-aside-width': `${asideWidth}px` } },
            h(
              'div',
              { className: 'hs-detail-aside-head hs-aside-tabs' },
              h('button', { type: 'button', className: cls('hs-aside-tab', asideTab === 'notes' && 'is-active'), onClick: () => setAsideTab('notes') }, t('detail.notesTab')),
              h('button', { type: 'button', className: cls('hs-aside-tab', asideTab === 'skill' && 'is-active'), onClick: () => setAsideTab('skill') }, t('detail.skill')),
              h('button', { type: 'button', className: cls('hs-aside-tab', asideTab === 'import' && 'is-active'), onClick: () => setAsideTab('import') }, '导入'),
              h('span', { className: 'hs-spacer' }),
              h(IconBtn, { name: 'panelLeft', label: t('detail.collapseAside'), onClick: () => setNotesOpen(false) }),
            ),
            asideTab === 'notes'
              ? h(NotesPanel, {
                  key: `notes-${entity.id}`,
                  api,
                  t,
                  hideTitle: true,
                  unified: true,
                  scopeType: 'entity',
                  scopeId: entity.id,
                  notes: detail.data.notes,
                  onChanged: detail.reload,
                })
              : asideTab === 'import'
                ? h(ImportPanel, { api, t, rules, embedded: true, targetType: 'talent', targetId: entity.id, targetTitle: entity.title, onClose: () => setAsideTab('notes'), onApplied: async () => { await detail.reload(); onChanged() } })
                : h(SkillPanel, { api, t, entity, rules, onChanged: detail.reload }),
          )
        : h(
            'div',
            { className: 'hs-detail-rail' },
            h(IconBtn, { name: 'panelLeft', label: t('detail.expandAside'), onClick: () => setNotesOpen(true) }),
          ),
    ),
    hrefEditor ? h(HeaderFieldsModal, { api, t, rules, fields, onSaved: () => onChanged(), onClose: () => setHrefEditor(false) }) : null,
    editing ? h(EditFieldsModal, { api, t, entity, fields, rules, onClose: () => setEditing(false), onSaved: () => { detail.reload(); onChanged() } }) : null,
    merging ? h(MergeModal, { api, t, type: 'talent', currentId: entity.id, currentTitle: entity.title, onClose: () => setMerging(false), onMerged: (target) => { onChanged(); onOpen({ name: 'detail', type: 'talent', id: target.id }) } }) : null,
    adding ? h(AddPipelineModal, { api, t, rules, mode: 'talent', fixed: { id: entity.id, label: entity.title }, onClose: () => setAdding(false), onCreated: () => { detail.reload(); onChanged() } }) : null,
    confirmDelete
      ? h(DeleteEntityModal, {
          api, t, entity,
          onClose: () => setConfirmDelete(false),
          onDeleted: async () => { await onChanged(); onBack() },
        })
      : null,
    sourcingOpen ? h(SourcingModal, { api, t, talent: { id: entity.id, label: entity.title }, onClose: () => setSourcingOpen(false) }) : null,
    actionsMenu
      ? h(
          Popover,
          { anchor: actionsMenu, onClose: () => setActionsMenu(null), width: 220 },
          h('h4', null, t('detail.moreActions')),
          menuActions.map((action) =>
            h(
              'button',
              {
                key: action.id,
                type: 'button',
                className: cls('hs-menu-item', action.id === 'delete' && 'is-danger'),
                disabled: action.disabled,
                onClick: () => {
                  setActionsMenu(null)
                  action.run()
                },
              },
              h(Icon, { name: action.icon, size: 15 }),
              h('span', null, action.label),
            ),
          ),
        )
      : null,
  )
}

function transformMarkdownSelection(text, start, end, action) {
  const source = String(text || '')
  const length = source.length
  const rawStart = Math.max(0, Math.min(length, Number.isFinite(Number(start)) ? Number(start) : length))
  const rawEnd = Math.max(rawStart, Math.min(length, Number.isFinite(Number(end)) ? Number(end) : rawStart))
  const lineStartAt = (pos) => source.lastIndexOf('\n', Math.max(0, pos - 1)) + 1
  const lineEndAt = (pos) => { const index = source.indexOf('\n', pos); return index < 0 ? length : index }
  const insertTemplate = (template, placeholder = '') => {
    const before = source.slice(0, rawStart)
    const after = source.slice(rawStart)
    const prefix = before && !before.endsWith('\n') ? '\n' : ''
    const suffix = after && !after.startsWith('\n') ? '\n' : ''
    const offset = before.length + prefix.length
    const at = placeholder ? template.indexOf(placeholder) : -1
    return {
      value: `${before}${prefix}${template}${suffix}${after}`,
      selectionStart: offset + (at >= 0 ? at : template.length),
      selectionEnd: offset + (at >= 0 ? at + placeholder.length : template.length),
    }
  }
  if (action === 'hr') return insertTemplate('---\n')
  let rangeStart = rawStart
  let rangeEnd = rawEnd
  if (rangeStart === rangeEnd) {
    const lineStart = lineStartAt(rawStart)
    const lineEnd = lineEndAt(rawStart)
    if (!source.slice(lineStart, lineEnd).trim()) {
      if (action === 'heading') return insertTemplate('## 标题', '标题')
      if (action === 'tip') return insertTemplate('> [!TIP]\n> 重点内容', '重点内容')
      if (action === 'note') return insertTemplate('> [!NOTE]\n> 一句话定位', '一句话定位')
      if (action === 'list') return insertTemplate('- 列表项', '列表项')
      if (action === 'tags') return insertTemplate('- #标签1 #标签2', '标签1 #标签2')
      return { value: source, selectionStart: rawStart, selectionEnd: rawEnd }
    }
    rangeStart = lineStart
    rangeEnd = lineEnd
  } else {
    rangeStart = lineStartAt(rawStart)
    rangeEnd = lineEndAt(Math.max(rawStart, rawEnd - 1))
  }
  const block = source.slice(rangeStart, rangeEnd)
  let replacement = block
  if (action === 'heading') {
    replacement = block.split('\n').map((line) => line.trim() ? line.replace(/^(\s*)(?:#{1,6}\s+)?/, '$1## ') : line).join('\n')
  } else if (action === 'list') {
    replacement = block.split('\n').map((line) => line.trim() ? line.replace(/^(\s*)(?:[-*+]\s+)?/, '$1- ') : line).join('\n')
  } else if (action === 'tip' || action === 'note') {
    const quoted = block.split('\n').map((line) => line.trim() ? `> ${line}` : '>').join('\n')
    replacement = `> [!${action === 'tip' ? 'TIP' : 'NOTE'}]\n${quoted}`
  } else if (action === 'tags') {
    const tags = block.split(/[\s,，、;；]+/).map((item) => item.trim()).filter(Boolean).map((item) => item.startsWith('#') ? item : `#${item}`)
    replacement = tags.length ? `- ${tags.join(' ')}` : block
  }
  return {
    value: source.slice(0, rangeStart) + replacement + source.slice(rangeEnd),
    selectionStart: rangeStart,
    selectionEnd: rangeStart + replacement.length,
  }
}

function applyMarkdownActionToTextarea(ref, value, setValue, action) {
  const node = ref && ref.current
  const start = node && typeof node.selectionStart === 'number' ? node.selectionStart : String(value || '').length
  const end = node && typeof node.selectionEnd === 'number' ? node.selectionEnd : start
  const result = transformMarkdownSelection(value, start, end, action)
  setValue(result.value)
  const restore = () => {
    const current = ref && ref.current
    if (!current) return
    current.focus()
    try { current.setSelectionRange(result.selectionStart, result.selectionEnd) } catch {}
  }
  if (typeof window !== 'undefined') window.setTimeout(restore, 0)
}

const JOB_GROUP_COLORS = { '原始JD': '#b45309', '职位详情': '#4f46e5', '寻访策略': '#059669' }
const JOB_GROUP_FALLBACK = ['#4f46e5', '#059669', '#d97706', '#0284c7', '#7c3aed']

function jobGroupColor(name, index) {
  return JOB_GROUP_COLORS[name] || JOB_GROUP_FALLBACK[index % JOB_GROUP_FALLBACK.length]
}

function JobArchiveTab({ api, t, entity, rules, data, history = [], onChanged }) {
  const toast = useToast()
  const templates = (rules && rules.contentTemplates && Array.isArray(rules.contentTemplates.job)) ? rules.contentTemplates.job : []
  const stored = Array.isArray(data.profile_cards) ? data.profile_cards : []
  const [editing, setEditing] = useState(null)
  const [draft, setDraft] = useState('')
  const draftRef = useRef(null)
  const [editorMode, setEditorMode] = useState('edit')
  const [busy, setBusy] = useState(false)
  const [historyOpen, setHistoryOpen] = useState(false)
  const [historyExpanded, setHistoryExpanded] = useState('')
  const findCard = (template) => stored.find((card) => card && (card.slug === template.slug || card.id === `job-${template.slug}` || String(card.title || '') === template.title)) || null
  const groups = []
  templates.forEach((template, index) => {
    const name = String(template.group || '其他').trim() || '其他'
    let group = groups.find((entry) => entry.name === name)
    if (!group) { group = { name, items: [], color: jobGroupColor(name, groups.length) }; groups.push(group) }
    group.items.push({ template, index, card: findCard(template) })
  })
  const scrollToGroup = (index) => { const node = document.getElementById(`job-archive-group-${index}`); if (node) node.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
  const beginEdit = (template) => { const card = findCard(template); setEditing(template); setDraft(card ? card.content || '' : ''); setEditorMode('edit') }
  const save = async () => {
    if (!editing) return
    setBusy(true)
    try {
      await api.call('job/archive/save', { entityId: entity.id, slug: editing.slug, content: draft })
      setEditing(null)
      await onChanged()
      toast('已保存')
    } catch (error) { toast(String(error.message || error), 'error') } finally { setBusy(false) }
  }
  const restore = async (item) => {
    const slug = item.after && item.after.slug
    if (!slug || !item.before) return
    try {
      await api.call('job/archive/save', { entityId: entity.id, slug, content: item.before.content || '' })
      await onChanged()
      toast('已恢复到该版本')
    } catch (error) { toast(String(error.message || error), 'error') }
  }
  const historyItems = [...(Array.isArray(history) ? history : [])].sort((left, right) => String(right.created_at || '').localeCompare(String(left.created_at || '')))
  const historyText = (value) => {
    if (!value) return '无'
    const title = value.title ? `${value.title}\n` : ''
    return `${title}${value.content || ''}`.slice(0, 1400) || '无'
  }
  const applyEditorAction = (action) => applyMarkdownActionToTextarea(draftRef, draft, setDraft, action)
  return h('div', { className: 'hs-job-archive hs-job-archive-v2' },
    h('div', { className: 'hs-company-anchor-bar hs-job-archive-bar' },
      h('div', { className: 'hs-company-anchor-nav hs-job-archive-nav' },
        groups.map((group, index) => h('button', { key: group.name, type: 'button', className: 'hs-company-anchor-pill hs-job-archive-pill', onClick: () => scrollToGroup(index) },
          h('span', { className: 'hs-company-anchor-dot', style: { background: group.color } }),
          h('span', null, group.name),
          h('span', { className: 'hs-job-archive-pill-count' }, group.items.length),
        )),
      ),
      h('button', { type: 'button', className: 'hs-company-history-trigger', title: `变更历史 ${historyItems.length} 条`, 'aria-label': '变更历史', onClick: () => setHistoryOpen(true) }, h(Icon, { name: 'clock', size: 16 }), historyItems.length ? h('span', { className: 'hs-company-history-trigger-count' }, historyItems.length > 99 ? '99+' : historyItems.length) : null),
    ),
    groups.length === 0 ? h('div', { className: 'hs-empty-small' }, '请在后台「内容模板 → 职位」中配置职位档案章节') : null,
    h('div', { className: 'hs-job-dossier' },
      groups.map((group, groupIndex) => h('section', { key: group.name, id: `job-archive-group-${groupIndex}`, className: 'hs-job-dossier-group', style: { '--group-color': group.color } },
        h('div', { className: 'hs-job-dossier-group-head' },
          h('span', { className: 'hs-job-dossier-group-mark' }),
          h('h3', null, group.name),
          h('span', { className: 'hs-job-dossier-group-line' }),
        ),
        h('div', { className: 'hs-job-dossier-list' }, group.items.map(({ template, card }) => {
          const content = card ? String(card.content || '').trim() : ''
          const title = template.title || template.slug
          const titleless = group.items.length === 1 && title === group.name
          return h('article', {
            key: template.slug, id: `job-archive-${template.slug}`, className: cls('hs-job-dossier-row', titleless && 'is-titleless'), role: 'button', tabIndex: 0, title: '点击编辑',
            onClick: () => beginEdit(template),
            onKeyDown: (event) => { if (event.key === 'Enter' || event.key === ' ') beginEdit(template) },
          },
            titleless ? null : h('div', { className: 'hs-job-dossier-label' },
              h('div', { className: 'hs-job-dossier-label-text' }, h('h4', null, title)),
            ),
            h('div', { className: 'hs-job-dossier-body' },
              content
                ? h('div', { className: `hs-prose hs-job-dossier-content ${template.slug === 'original_jd' ? 'is-original' : ''}` }, renderMarkdown(content, { rich: true }))
                : h('div', { className: 'hs-job-dossier-empty' }, '—'),
            ),
          )
        }))),
      )),
    historyOpen ? h('div', { className: 'hs-company-history-layer' },
      h('div', { className: 'hs-company-history-backdrop', onClick: () => setHistoryOpen(false) }),
      h('aside', { className: 'hs-company-history-drawer' },
        h('div', { className: 'hs-company-history-head' },
          h('div', { className: 'hs-row', style: { gap: 6 } }, h('h2', { style: { margin: 0, fontSize: 17 } }, '职位档案变更记录'), h('span', { className: 'hs-company-history-count' }, `${historyItems.length} 条`)),
          h('button', { type: 'button', className: 'hs-company-history-close', onClick: () => setHistoryOpen(false) }, h(Icon, { name: 'close', size: 18 })),
        ),
        h('div', { className: 'hs-company-history-body' }, historyItems.length === 0 ? h('div', { className: 'hs-empty-small' }, '暂无变更记录') : historyItems.map((item) => {
          const expanded = historyExpanded === item.id
          const slug = item.after && item.after.slug
          return h('article', { key: item.id, className: 'hs-company-history-card' },
            h('div', { className: 'hs-row hs-wrap', style: { gap: 6 } },
              h('span', { className: 'hs-company-history-kind', style: { color: '#4f46e5', background: '#4f46e514', borderColor: '#4f46e533' } }, '职位档案'),
              h('span', { className: 'hs-tiny hs-muted' }, formatDateTime(item.created_at)),
              h('span', { className: 'hs-spacer' }),
              item.before && slug ? h(Btn, { size: 'small', icon: 'refresh', onClick: () => void restore(item) }, '恢复到该版本') : null,
            ),
            h('div', { className: 'hs-company-history-summary' }, item.summary || '更新职位档案'),
            h('button', { type: 'button', className: 'hs-company-history-expand', onClick: () => setHistoryExpanded(expanded ? '' : item.id) }, `${expanded ? '收起' : '查看'}变更前后快照 ${expanded ? '⌃' : '⌄'}`),
            expanded ? h('div', { className: 'hs-company-history-diff' },
              h('div', { className: 'hs-company-history-before' }, h('div', { className: 'hs-company-history-diff-title' }, '变更前（BEFORE）'), h('div', { className: 'hs-company-history-diff-text' }, historyText(item.before))),
              h('div', { className: 'hs-company-history-after' }, h('div', { className: 'hs-company-history-diff-title' }, '变更后（AFTER）'), h('div', { className: 'hs-company-history-diff-text' }, historyText(item.after))),
            ) : null,
          )
        })),
      ),
    ) : null,
    editing ? h(Modal, {
      title: `${editing.group || '职位档案'} · ${editing.title || editing.slug}`, onClose: () => setEditing(null), width: 860,
      bodyClassName: 'hs-job-editor-modal-body',
      footer: [h(Btn, { key: 'c', onClick: () => setEditing(null) }, t('common.cancel')), h(Btn, { key: 's', variant: 'primary', onClick: save, disabled: busy }, t('detail.save'))],
    },
      h('div', { className: 'hs-job-editor', style: { '--group-color': jobGroupColor(editing.group, 0) } },
        h('div', { className: 'hs-job-editor-top' },
          h('div', { className: 'hs-job-editor-tabs' },
            h('button', { type: 'button', className: cls('hs-job-editor-tab', editorMode === 'edit' && 'is-active'), onClick: () => setEditorMode('edit') }, '编辑'),
            h('button', { type: 'button', className: cls('hs-job-editor-tab', editorMode === 'preview' && 'is-active'), onClick: () => setEditorMode('preview') }, '预览'),
          ),
          editorMode === 'edit' ? h('div', { className: 'hs-job-editor-tools' },
            h('button', { type: 'button', className: 'hs-job-editor-tool', onClick: () => applyEditorAction('heading') }, '标题'),
            h('button', { type: 'button', className: 'hs-job-editor-tool', onClick: () => applyEditorAction('tip') }, '重点'),
            h('button', { type: 'button', className: 'hs-job-editor-tool', onClick: () => applyEditorAction('list') }, '列表'),
          ) : null,
        ),
        editorMode === 'edit'
          ? h('div', { className: 'hs-job-editor-pane' },
              h(TextArea, { textareaRef: draftRef, className: 'hs-job-editor-textarea', value: draft, onChange: setDraft, rows: 18, autoFocus: true, placeholder: '开始填写…' }),
            )
          : h('div', { className: 'hs-job-editor-preview hs-prose' }, draft ? renderMarkdown(draft, { rich: true }) : h('div', { className: 'hs-job-editor-empty' }, h(Icon, { name: 'file', size: 20 }))),
      ),
    ) : null,
  )
}

function SourcingModal({ api, t, job = null, talent = null, onClose, onDone }) {
  const toast = useToast()
  const [selected, setSelected] = useState(null)
  const [busy, setBusy] = useState(false)
  const targetType = talent ? 'job' : 'talent'
  const save = async () => {
    if (!selected) return
    setBusy(true)
    try {
      const result = await api.call('sourcing/add', talent ? { talentId: talent.id, jobId: selected.id } : { jobId: job.id, talentId: selected.id })
      toast(result.existed ? '该人选已在这个职位的寻访列表中' : (talent ? '已加入寻访职位' : '已加入寻访列表'))
      if (onDone) await onDone(result)
      onClose()
    } catch (error) { toast(String(error.message || error), 'error') } finally { setBusy(false) }
  }
  return h(Modal, {
    title: talent ? '加入寻访职位' : '添加寻访人选', onClose, width: 500,
    footer: [h(Btn, { key: 'c', onClick: onClose }, t('common.cancel')), h(Btn, { key: 's', variant: 'primary', onClick: save, disabled: busy || !selected }, '加入寻访')],
  }, h('div', { className: 'hs-col', style: { gap: 8 } },
    h('div', { className: 'hs-field' },
      h('label', null, targetType === 'job' ? '选择职位' : '选择人才'),
      selected ? h(Chip, { onRemove: () => setSelected(null) }, selected.label) : h(EntityRefPicker, { api, type: targetType, value: selected, onChange: setSelected, t, autoFocus: true }),
    ),
  ))
}

const SOURCING_STATUSES = [
  { value: 'pending', label: '待联系', color: '#64748b' },
  { value: 'contacted', label: '已联系', color: '#2563eb' },
  { value: 'interested', label: '有意向', color: '#059669' },
  { value: 'not_interested', label: '不考虑', color: '#94a3b8' },
]
const SOURCING_STATUS_MAP = Object.fromEntries(SOURCING_STATUSES.map((entry) => [entry.value, entry]))

function SourcingMatchDialog({ api, t, row, job, onClose }) {
  const toast = useToast()
  const [outputs, setOutputs] = useState([])
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [confirmOutput, setConfirmOutput] = useState(null)
  const load = useCallback(async () => {
    setLoading(true)
    try {
      const value = await api.call('ai/outputs', { scopeType: 'sourcing', scopeId: row.id })
      setOutputs(Array.isArray(value) ? value : [])
      setError('')
    } catch (err) {
      setError(String(err.message || err))
    } finally {
      setLoading(false)
    }
  }, [api, row.id])
  useEffect(() => { void load() }, [load])
  const generate = async () => {
    if (busy) return
    setBusy(true)
    setError('')
    try {
      await api.call('ai/generate', { scopeType: 'sourcing', scopeId: row.id, kind: 'match' })
      await load()
      toast('寻访匹配已生成')
    } catch (err) {
      setError(String(err.message || err))
    } finally {
      setBusy(false)
    }
  }
  const remove = async (output) => {
    try {
      await api.call('ai/output/delete', { id: output.id })
      setConfirmOutput(null)
      await load()
    } catch (err) {
      toast(String(err.message || err), 'error')
    }
  }
  const copy = (output) => {
    void copyText(output.content)
    toast(t('detail.copied'))
  }
  const shown = outputs.slice(0, 5)
  return h(Modal, {
    title: `寻访匹配 · ${row.talentTitle || '人才'}`,
    onClose,
    width: 760,
    footer: [
      h(Btn, { key: 'c', onClick: onClose }, '关闭'),
      h(Btn, { key: 'g', variant: 'primary', icon: 'sparkles', onClick: generate, disabled: busy || loading }, busy ? '生成中…' : outputs.length ? '重新匹配' : '生成匹配分析'),
    ],
  }, h('div', { className: 'hs-col', style: { gap: 10 } },
    h('div', { className: 'hs-small hs-muted' }, `基于「${row.talentTitle || '该人才'}」×「${job.title || '当前职位'}」的寻访资料生成，不要求先加入流程。`),
    loading
      ? h('div', { className: 'hs-empty-small' }, h(Spinner, { size: 16 }))
      : error
        ? h('div', { className: 'hs-error' }, error)
        : shown.length
          ? shown.map((output) => h('div', { key: output.id, className: 'hs-ai-output' },
              h('div', { className: 'hs-ai-meta' },
                h(Chip, { tone: 'accent' }, '寻访匹配'),
                h('span', null, formatDate(output.created_at)),
                output.model ? h('span', { className: 'hs-faint hs-ellipsis' }, output.model) : null,
                h('span', { className: 'hs-spacer' }),
                h(IconBtn, { name: 'copy', size: 13, label: t('detail.copy'), onClick: () => copy(output) }),
                h(IconBtn, { name: 'trash', size: 13, label: t('common.delete'), onClick: () => setConfirmOutput(output) }),
              ),
              h('div', { className: 'hs-prose' }, renderMarkdown(output.content)),
            ))
          : h('div', { className: 'hs-empty-small' }, '还没有寻访匹配结果，点击下方「生成匹配分析」。'),
    outputs.length > shown.length ? h('div', { className: 'hs-small hs-muted' }, `仅显示最近 ${shown.length} 条结果。`) : null,
    confirmOutput ? h(Confirm, {
      title: t('common.delete'), danger: true, t,
      onCancel: () => setConfirmOutput(null),
      onConfirm: () => { void remove(confirmOutput) },
    }, t('detail.deleteOutputConfirm')) : null,
  ))
}

function JobSourcingTab({ api, t, rules, job, onOpen }) {
  const toast = useToast()
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [addOpen, setAddOpen] = useState(false)
  const [removeTarget, setRemoveTarget] = useState(null)
  const [matchTarget, setMatchTarget] = useState(null)
  const [filter, setFilter] = useState('all')
  const [updatingId, setUpdatingId] = useState('')
  const [joiningId, setJoiningId] = useState('')
  const load = useCallback(async () => {
    setLoading(true)
    try { setRows(await api.call('sourcing/list', { jobId: job.id })); setError('') } catch (err) { setError(String(err.message || err)) } finally { setLoading(false) }
  }, [api, job.id])
  useEffect(() => { void load() }, [load])
  const stages = (rules && rules.stages) || []
  const stageLabel = (row) => { if (!row.pipeline) return ''; const stage = stages.find((entry) => entry.id === row.pipeline.stage); return stage ? stage.label || stage.id : row.pipeline.stage || '' }
  const personLine = (data) => [valueLabel(data.current_title), valueLabel(data.current_company)].filter(Boolean).join(' · ')
  const updateStatus = async (row, nextStatus) => {
    if (nextStatus === (row.status || 'pending')) return
    setUpdatingId(row.id)
    try {
      await api.call('sourcing/update', { id: row.id, status: nextStatus })
      setRows((previous) => previous.map((entry) => entry.id === row.id ? { ...entry, status: nextStatus } : entry))
    } catch (err) { toast(String(err.message || err), 'error') } finally { setUpdatingId('') }
  }
  const joinPipeline = async (row) => {
    setJoiningId(row.id)
    try {
      const result = await api.call('pipelines/create', { talentId: row.talentId, jobId: job.id, stage: (stages[0] && stages[0].id) || 'screening' })
      await load()
      toast(result.created ? '已加入职位流程' : '该人选已在这个职位的流程中')
    } catch (err) { toast(String(err.message || err), 'error') } finally { setJoiningId('') }
  }
  const remove = async (row) => {
    try { await api.call('sourcing/remove', { id: row.id }); setRemoveTarget(null); await load(); toast('已从寻访列表移除') } catch (err) { toast(String(err.message || err), 'error') }
  }
  const counts = { all: rows.length, pipeline: rows.filter((row) => row.pipeline).length }
  for (const entry of SOURCING_STATUSES) counts[entry.value] = rows.filter((row) => (row.status || 'pending') === entry.value).length
  const filterOptions = [{ value: 'all', label: '全部' }, ...SOURCING_STATUSES.map((entry) => ({ value: entry.value, label: entry.label })), { value: 'pipeline', label: '已加入流程' }]
  const visibleRows = rows.filter((row) => filter === 'all' ? true : filter === 'pipeline' ? Boolean(row.pipeline) : (row.status || 'pending') === filter)
  return h('div', { className: 'hs-sourcing' },
    h('div', { className: 'hs-sourcing-head' },
      h('div', { className: 'hs-sourcing-head-title' }, '寻访列表', h('span', { className: 'hs-sourcing-count' }, rows.length)),
      h('span', { className: 'hs-spacer' }),
      h(Btn, { size: 'small', variant: 'primary', icon: 'plus', onClick: () => setAddOpen(true) }, '添加寻访人选'),
    ),
    h('div', { className: 'hs-sourcing-filters' }, filterOptions.map((entry) => h('button', {
      key: entry.value, type: 'button', className: cls('hs-sourcing-filter-btn', filter === entry.value && 'is-active'), onClick: () => setFilter(entry.value),
    }, entry.label, h('span', { className: 'hs-sourcing-filter-count' }, counts[entry.value] || 0)))),
    error ? h('div', { className: 'hs-error' }, error) : null,
    loading && !rows.length
      ? h('div', { className: 'hs-sourcing-empty' }, h(Spinner, null))
      : rows.length === 0
        ? h('div', { className: 'hs-sourcing-empty' }, '还没有寻访人选', h('span', null, '可以在人才详情的更多菜单里加入寻访职位'))
        : visibleRows.length === 0
          ? h('div', { className: 'hs-sourcing-empty' }, '该状态下暂无寻访人选')
          : h('div', { className: 'hs-sourcing-list' }, visibleRows.map((row) => {
              const data = row.talentData || {}
              const person = personLine(data)
              const city = valueLabel(data.city)
              const statusMeta = SOURCING_STATUS_MAP[row.status || 'pending'] || SOURCING_STATUSES[0]
              return h('article', { key: row.id, className: 'hs-sourcing-row' },
                h('button', { type: 'button', className: 'hs-sourcing-person', onClick: () => onOpen({ name: 'detail', type: 'talent', id: row.talentId }) },
                  h('strong', { className: 'hs-sourcing-name' }, row.talentTitle || row.talentId),
                  h('span', { className: 'hs-sourcing-sub' }, [person, city].filter(Boolean).join(' · ') || '—'),
                ),
                h('div', { className: 'hs-sourcing-status-cell' },
                  h('div', { className: 'hs-sourcing-status-line' },
                    h('span', { className: 'hs-sourcing-status-dot', style: { background: statusMeta.color } }),
                    h(Select, { value: row.status || 'pending', onChange: (value) => void updateStatus(row, value), options: SOURCING_STATUSES.map((entry) => ({ value: entry.value, label: entry.label })), className: 'hs-sourcing-status-select', disabled: updatingId === row.id }),
                  ),
                  row.pipeline ? h('button', { type: 'button', className: 'hs-sourcing-linkbtn', onClick: () => onOpen({ name: 'pipeline', id: row.pipeline.id }) }, `已在流程 · ${stageLabel(row)}`) : null,
                ),
                h('div', { className: 'hs-sourcing-actions' },
                  h(Btn, { size: 'small', icon: 'sparkles', onClick: () => setMatchTarget(row) }, '寻访匹配'),
                  row.pipeline
                    ? h(Btn, { size: 'small', onClick: () => onOpen({ name: 'pipeline', id: row.pipeline.id }) }, '查看流程')
                    : h(Btn, { size: 'small', onClick: () => void joinPipeline(row), disabled: joiningId === row.id }, joiningId === row.id ? '处理中…' : '加入流程'),
                  h('button', { type: 'button', className: 'hs-sourcing-remove', title: '移出寻访列表', 'aria-label': '移出寻访列表', onClick: () => setRemoveTarget(row) }, h(Icon, { name: 'trash', size: 14 })),
                ),
              )
            })),
    addOpen ? h(SourcingModal, { api, t, job, onClose: () => setAddOpen(false), onDone: load }) : null,
    matchTarget ? h(SourcingMatchDialog, { key: matchTarget.id, api, t, row: matchTarget, job, onClose: () => setMatchTarget(null) }) : null,
    removeTarget ? h(Confirm, { title: '移出寻访列表', danger: true, t, onCancel: () => setRemoveTarget(null), onConfirm: () => remove(removeTarget) },
      `确定将「${removeTarget.talentTitle || ''}」移出该职位的寻访列表吗？已有流程不受影响。`) : null,
  )
}

function JobDetail({ api, t, rules, settings, route, onBack, onOpen, onChanged, companionOpen }) {
  const detail = useDetail(api, 'job', route.id)
  const [editing, setEditing] = useState(false)
  const [merging, setMerging] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [adding, setAdding] = useState(false)
  const [tab, setTab] = useState('archive')
  const [asideTab, setAsideTab] = useState('notes')
  const [tagging, setTagging] = useState(false)
  const [actionsMenu, setActionsMenu] = useState(null)
  const [hrefEditor, setHrefEditor] = useState(false)
  const [asideOpen, setAsideOpen] = useState(true)
  const [asideWidth, setAsideWidth] = useState(() => {
    try {
      if (typeof window === 'undefined') return 320
      const value = Number(window.localStorage.getItem('hiresynapse.jobAsideWidth'))
      return Number.isFinite(value) && value >= 260 && value <= 640 ? value : 320
    } catch {
      return 320
    }
  })
  const toast = useToast()
  if (detail.loading && !detail.data) return h('div', { className: 'hs-page' }, h(Spinner, null))
  if (detail.error && !detail.data) return h('div', { className: 'hs-page' }, h('div', { className: 'hs-error' }, detail.error), h(Btn, { onClick: detail.reload }, t('app.retry')))
  const entity = detail.data.entity
  const fields = currentFields(rules, 'job', detail.data.fields)
  const data = entity.data || {}
  const client = detail.data.related && detail.data.related.client
  const subtitle = subtitleText('job', fields, data, rules, (rules.headerFields && rules.headerFields.job) || [])
  const runAutoTag = async () => {
    if (tagging) return
    setTagging(true)
    try {
      const result = await api.call('tags/auto', { id: entity.id, deep: true, overwrite: true })
      await detail.reload()
      onChanged()
      toast(t('detail.tagDone', { n: (result.tags || []).length }))
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setTagging(false)
    }
  }
  const toggleArchive = async () => {
    try {
      const archived = Boolean(entity.archived_at)
      if (archived) await api.call('archive/restore', { kind: entity.type, id: entity.id })
      else await api.call('archive/entity', { id: entity.id })
      setActionsMenu(null)
      await detail.reload()
      await onChanged()
      toast(archived ? '已恢复归档' : '已归档')
    } catch (error) { toast(String(error.message || error), 'error') }
  }
  const actionDefs = {
    pipeline: { id: 'pipeline', icon: 'plus', label: t('detail.addTalent'), run: () => setAdding(true) },
    edit: { id: 'edit', icon: 'edit', label: t('detail.edit'), run: () => setEditing(true) },
    merge: { id: 'merge', icon: 'merge', label: t('detail.merge'), run: () => setMerging(true) },
    aiTag: { id: 'aiTag', icon: 'tag', label: tagging ? t('detail.tagging') : t('detail.aiTag'), run: () => void runAutoTag(), disabled: tagging },
    delete: { id: 'delete', icon: 'trash', label: t('detail.delete'), run: () => setConfirmDelete(true) },
    headerFields: { id: 'headerFields', icon: 'columns', label: t('detail.titleFields'), run: () => setHrefEditor(true) },
  }
  const menuActions = [
    actionDefs.pipeline,
    actionDefs.edit,
    actionDefs.aiTag,
    actionDefs.headerFields,
    actionDefs.merge,
    { id: 'archive', icon: 'folder', label: entity.archived_at ? '恢复归档' : '归档', run: toggleArchive },
    actionDefs.delete,
  ].filter((action) => action && action.label)
  const startResize = (event) => {
    event.preventDefault()
    const startX = event.clientX
    const startWidth = asideWidth
    let width = startWidth
    const onMove = (moveEvent) => {
      width = Math.max(260, Math.min(640, startWidth + (startX - moveEvent.clientX)))
      setAsideWidth(width)
    }
    const onUp = () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
      try {
        window.localStorage.setItem('hiresynapse.jobAsideWidth', String(width))
      } catch {}
    }
    document.body.style.cursor = 'col-resize'
    document.body.style.userSelect = 'none'
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
  }
  const headerFieldIds = (rules.headerFields && rules.headerFields.job) || ['domain', 'tags', 'base_location', 'status', 'urgency']
  const headerFields = headerFieldIds.map((id) => fields.find((field) => field.id === id)).filter(Boolean)
  const chips = headerFields.map((field) => {
    const value = data[field.id]
    if (!profileHasValue(value)) return null
    let display = null
    if (field.type === 'taxonomy_domain') display = h(DomainPill, { taxonomy: rules.taxonomy, value })
    else if (field.type === 'taxonomy') display = h(TaxonomyPills, { taxonomy: rules.taxonomy, value: Array.isArray(value) ? value : [], showDomain: false, primaryDomain: data.domain, max: 3 })
    else if (field.type === 'entity' || field.type === 'ref') display = h(Chip, null, valueLabel(value))
    else if (field.type === 'date') display = h(Chip, null, String(value).slice(0, 10))
    else display = h(Chip, { tone: field.id === 'status' ? toneForValue('status', value) || undefined : undefined }, formatFieldValue(field, value))
    return h(InlineHeaderField, {
      key: field.id,
      api, t, entity, field, rules, value,
      onChanged: async () => { await detail.reload(); onChanged() },
    }, display)
  }).filter(Boolean)
  return h(
    'div',
    { className: 'hs-page hs-talent-page hs-job-page' },
    h(
      'div',
      { className: 'hs-page-head' },
      h(
        'div',
        { style: { minWidth: 0, flex: 1 } },
        h(
          'div',
          { className: 'hs-crumb' },
          h('button', { type: 'button', className: 'hs-crumb-back', onClick: onBack }, h(Icon, { name: 'arrowLeft', size: 13 }), h('span', null, t('nav.job'))),
          h('span', { className: 'hs-spacer' }),
          h(IconBtn, { name: 'more', label: t('detail.moreActions'), onClick: (event) => setActionsMenu(event.currentTarget) }),
          h(IconBtn, { name: 'close', label: '关闭', onClick: onBack }),
        ),
        h('h2', { className: 'hs-crumb-current', style: { marginTop: 6 } }, entity.title),
        subtitle ? h('div', { className: 'hs-sub', style: { marginTop: 4 } }, subtitle) : null,
        chips.length ? h('div', { className: 'hs-header-facts' }, chips) : null,
        recordTimesEnabled(settings) ? h(RecordTimestamps, { t, createdAt: entity.created_at, updatedAt: entity.updated_at }) : null,
      ),
    ),
    detail.error ? h('div', { className: 'hs-error', style: { marginBottom: 10 } }, detail.error) : null,
    h(
      'div',
      { className: 'hs-detail hs-talent-detail', style: { marginTop: 20 } },
      h(
        'div',
        { className: 'hs-detail-main' },
        h(
          'div',
          { className: 'hs-tabs', role: 'tablist' },
          [
            { id: 'archive', label: t('profile.archive') },
            { id: 'pipeline', label: t('detail.pipelineTab') },
            { id: 'sourcing', label: '寻访列表' },
            { id: 'attachments', label: t('detail.attachments') },
            { id: 'log', label: t('detail.log') },
            { id: 'records', label: t('detail.records') },
          ].map((entry) => h('button', { key: entry.id, type: 'button', role: 'tab', 'aria-selected': tab === entry.id, className: cls('hs-tab', tab === entry.id && 'is-active'), onClick: () => setTab(entry.id) }, entry.label)),
        ),
        tab === 'archive'
          ? h(JobArchiveTab, { api, t, entity, rules, data, history: detail.data.archiveHistory || [], onChanged: async () => { await detail.reload(); onChanged() } })
          : tab === 'pipeline'
            ? h(ProcessList, { api, t, pipelines: detail.data.pipelines, onOpen, rules, context: 'job' })
            : tab === 'sourcing'
              ? h(JobSourcingTab, { api, t, rules, job: entity, onOpen })
            : tab === 'attachments'
              ? h(FilesSection, { api, t, detail: detail.data, onChanged: detail.reload, allowPreview: false })
              : tab === 'log'
                ? h(EntityActivityTimeline, {
                    api, t, entityId: entity.id, fields,
                    version: `${entity.updated_at}|${(detail.data.pipelines || []).map((pipeline) => pipeline.updated_at).join(',')}`,
                  })
                : tab === 'records'
                  ? h(TalentSkillRecords, { api, t, entity, records: detail.data.skillRecords || [], onChanged: detail.reload })
                  : null,
      ),
      asideOpen
        ? h('div', {
            className: 'hs-detail-resizer',
            role: 'separator',
            'aria-orientation': 'vertical',
            title: t('detail.resizeAside'),
            onMouseDown: startResize,
            onDoubleClick: () => setAsideWidth(320),
          })
        : null,
      asideOpen
        ? h(
            'div',
            { className: 'hs-detail-aside', style: { '--hs-aside-width': `${asideWidth}px` } },
            h(
              'div',
              { className: 'hs-detail-aside-head hs-aside-tabs' },
              h('button', { type: 'button', className: cls('hs-aside-tab', asideTab === 'notes' && 'is-active'), onClick: () => setAsideTab('notes') }, t('detail.notesTab')),
              h('button', { type: 'button', className: cls('hs-aside-tab', asideTab === 'skill' && 'is-active'), onClick: () => setAsideTab('skill') }, t('detail.skill')),
              h('button', { type: 'button', className: cls('hs-aside-tab', asideTab === 'import' && 'is-active'), onClick: () => setAsideTab('import') }, '导入'),
              h('span', { className: 'hs-spacer' }),
              h(IconBtn, { name: 'panelLeft', label: t('detail.collapseAside'), onClick: () => setAsideOpen(false) }),
            ),
            asideTab === 'notes'
              ? h(NotesPanel, {
                  key: `notes-${entity.id}`, api, t, hideTitle: true, unified: true,
                  scopeType: 'entity', scopeId: entity.id, notes: detail.data.notes, onChanged: detail.reload,
                })
              : asideTab === 'import'
                ? h(ImportPanel, { api, t, rules, embedded: true, targetType: 'job', targetId: entity.id, targetTitle: entity.title, onClose: () => setAsideTab('notes'), onApplied: async () => { await detail.reload(); onChanged() } })
                : h(SkillPanel, { api, t, entity, rules, onChanged: detail.reload }),
          )
        : h(
            'div',
            { className: 'hs-detail-rail' },
            h(IconBtn, { name: 'panelLeft', label: t('detail.expandAside'), onClick: () => setAsideOpen(true) }),
          ),
    ),
    hrefEditor ? h(HeaderFieldsModal, { api, t, type: 'job', rules, fields, onClose: () => setHrefEditor(false), onSaved: () => onChanged() }) : null,
    editing ? h(EditFieldsModal, { api, t, entity, fields: fields.filter((field) => !field.archiveOnly), rules, onClose: () => setEditing(false), onSaved: () => { detail.reload(); onChanged() } }) : null,
    merging ? h(MergeModal, { api, t, type: 'job', currentId: entity.id, currentTitle: entity.title, onClose: () => setMerging(false), onMerged: (target) => { onChanged(); onOpen({ name: 'detail', type: 'job', id: target.id }) } }) : null,
    adding ? h(AddPipelineModal, { api, t, rules, mode: 'job', fixed: { id: entity.id, label: entity.title }, onClose: () => setAdding(false), onCreated: () => { detail.reload(); onChanged() } }) : null,
    confirmDelete ? h(DeleteEntityModal, { api, t, entity, onClose: () => setConfirmDelete(false), onDeleted: async () => { await onChanged(); onBack() } }) : null,
    actionsMenu
      ? h(
          Popover,
          { anchor: actionsMenu, onClose: () => setActionsMenu(null), width: 220 },
          h('h4', null, t('detail.moreActions')),
          menuActions.map((action) =>
            h(
              'button',
              {
                key: action.id, type: 'button', className: cls('hs-menu-item', action.id === 'delete' && 'is-danger'), disabled: action.disabled,
                onClick: () => { setActionsMenu(null); action.run() },
              },
              h(Icon, { name: action.icon, size: 15 }),
              h('span', null, action.label),
            ),
          ),
        )
      : null,
  )
}

function ImportPanel({ api, t, rules, targetType = '', targetId = '', targetTitle = '', onClose, onApplied, embedded = false }) {
  const [kind, setKind] = useState('text')
  const [text, setText] = useState('')
  const [url, setUrl] = useState('')
  const [file, setFile] = useState(null)
  const [asNew, setAsNew] = useState(false)
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const toast = useToast()
  const pasteRef = useRef(null)
  useEffect(() => {
    if (kind === 'image' && pasteRef.current) pasteRef.current.focus()
  }, [kind])
  const readFile = (nextFile) => {
    if (!nextFile) return
    const reader = new FileReader()
    reader.onload = () => {
      const value = String(reader.result || '')
      setFile({ name: nextFile.name, mime: nextFile.type || '', dataBase64: value })
      setResult(null)
      setError('')
    }
    reader.readAsDataURL(nextFile)
  }
  const onPaste = (event) => {
    const item = [...(event.clipboardData?.items || [])].find((entry) => entry.type && entry.type.startsWith('image/'))
    if (!item) return
    event.preventDefault()
    const image = item.getAsFile()
    if (image) readFile(image)
  }
  const analyze = async () => {
    setBusy(true)
    setError('')
    setResult(null)
    try {
      const payload = { kind, targetType, targetId: asNew ? '' : targetId }
      if (kind === 'text') {
        payload.text = text
        payload.title = text.trim().split('\n')[0].slice(0, 60)
      } else if (kind === 'url') {
        payload.url = url
      } else {
        if (!file) throw new Error(t('import.pickFile'))
        payload.name = file.name
        payload.mime = file.mime
        payload.dataBase64 = file.dataBase64
      }
      const value = await api.call('imports/analyze', payload)
      setResult(value)
    } catch (err) {
      setError(String(err.message || err))
    } finally {
      setBusy(false)
    }
  }
  const apply = async () => {
    if (!result) return
    setBusy(true)
    setError('')
    try {
      const type = result.kind === 'company' || result.kind === 'company_update' ? 'client' : result.kind
      const value = await api.call('imports/apply', {
        id: result.id,
        targetType: type === 'client' ? 'client' : type,
        targetId: asNew ? '' : targetId || '',
      })
      if (value && value.blocked) {
        setResult((prev) => ({ ...(prev || {}), blocked: true, pending: value.issues || [] }))
        setError('字典待确认：请先到「待处理」确认这些地点、公司、学校或学历，确认后会自动继续导入。')
        return
      }
      toast(t('import.applied'))
      await onApplied()
      if (onClose) onClose()
    } catch (err) {
      setError(String(err.message || err))
    } finally {
      setBusy(false)
    }
  }
  const tabs = [
    ['text', t('import.text')],
    ['url', t('import.url')],
    ['file', t('import.file')],
    ['image', t('import.image')],
  ]
  const content = h(
      'div',
      { className: cls('hs-col hs-import-panel', embedded && 'is-embedded'), style: { gap: 12 } },
      targetId ? h('div', { className: 'hs-small hs-muted' }, `${t('import.target')}：${targetTitle || targetType}`) : h('div', { className: 'hs-small hs-muted' }, t('company.importHint')),
      h('div', { className: 'hs-row hs-wrap', style: { gap: 4 } }, tabs.map(([id, label]) => h('button', { key: id, type: 'button', className: cls('hs-aside-tab', kind === id && 'is-active'), onClick: () => { setKind(id); setResult(null); setError('') } }, label))),
      kind === 'text' ? h(TextArea, { value: text, onChange: (value) => { setText(value); setResult(null); setError('') }, rows: embedded ? 6 : 9, placeholder: t('import.textPlaceholder') }) : null,
      kind === 'url' ? h(Input, { value: url, onChange: (value) => { setUrl(value); setResult(null); setError('') }, placeholder: t('import.urlPlaceholder') }) : null,
      (kind === 'file' || kind === 'image') ? h('div', { className: 'hs-col', style: { gap: 6 } }, h('input', { type: 'file', accept: kind === 'image' ? 'image/*' : undefined, onChange: (event) => readFile(event.target.files && event.target.files[0]) }), kind === 'image' ? h('div', { ref: pasteRef, tabIndex: 0, className: 'hs-import-paste', onPaste }, '点击这里后直接粘贴截图') : null, file ? h('div', { className: 'hs-small' }, `${file.name}${file.mime ? ` · ${file.mime}` : ''}`) : null) : null,
      targetId ? h('label', { className: 'hs-row', style: { gap: 7 } }, h('input', { type: 'checkbox', checked: asNew, onChange: (event) => { setAsNew(event.target.checked); setResult(null); setError('') } }), h('span', { className: 'hs-small' }, t('import.asNew'))) : null,
      h('div', { className: 'hs-row', style: { gap: 6 } }, h(Btn, { variant: 'primary', onClick: analyze, disabled: busy }, busy ? t('import.analyzing') : t('import.analyze'))),
      error ? h('div', { className: 'hs-error' }, error) : null,
      result ? h(
        'div',
        { className: 'hs-col', style: { gap: 9, borderTop: '1px solid var(--dsw-alias-border-l1)', paddingTop: 12 } },
        h('div', { className: 'hs-row' }, h('strong', null, result.title || result.summary || t('import.summary')), h('span', { className: 'hs-spacer' }), h(Chip, { tone: 'accent' }, result.kind || 'unknown')),
        result.summary ? h('div', { className: 'hs-small hs-muted' }, result.summary) : null,
        result.fields && Object.keys(result.fields).length ? h('div', null,
          h('div', { className: 'hs-small hs-muted', style: { marginBottom: 5 } }, '结构化字段'),
          h('div', { className: 'hs-row hs-wrap', style: { gap: 5 } }, Object.entries(result.fields).map(([fieldId, value]) => {
            const type = result.kind === 'company' || result.kind === 'company_update' ? 'client' : result.kind
            const field = ((rules.fields && rules.fields[type]) || []).find((item) => item.id === fieldId)
            const text = typeof value === 'object' ? (value.label || value.id || '') : String(value || '')
            return text ? h(Chip, { key: fieldId }, `${field ? field.label : fieldId}：${String(text).slice(0, 60)}`) : null
          }))) : null,
        result.basicInfo || (result.archive && result.archive.length) || (result.wiki && result.wiki.length) ? h('div', null,
          h('div', { className: 'hs-small hs-muted', style: { marginBottom: 5 } }, result.basicInfo ? '人才档案' : result.archive && result.archive.length ? '职位档案' : t('import.wiki')),
          result.basicInfo
            ? h('div', { className: 'hs-card hs-small', style: { padding: 9, whiteSpace: 'pre-wrap', maxHeight: 180, overflow: 'auto' } }, String(result.basicInfo).slice(0, 1200))
            : (result.archive && result.archive.length ? result.archive : result.wiki).map((section, index) => h('div', { key: index, className: 'hs-card', style: { padding: 9, marginBottom: 5 } }, h('div', { style: { fontWeight: 600 } }, section.title), h('div', { className: 'hs-small hs-muted', style: { whiteSpace: 'pre-wrap', marginTop: 4 } }, String(section.content || '').slice(0, 600)))),
        ) : null,
        result.warnings && result.warnings.length ? h('div', { className: 'hs-small hs-muted' }, `提醒：${result.warnings.join('；')}`) : null,
        result.dictionaryPending && result.dictionaryPending.length ? h('div', { className: 'hs-small hs-muted' }, `字典待确认：${result.dictionaryPending.map((issue) => `${issue.fieldLabel || issue.fieldId} ${issue.raw}`).join('；')}`) : null,
        result.pending && result.pending.length ? h('div', { className: 'hs-small hs-error' }, `待确认字段：${result.pending.map((issue) => `${issue.fieldLabel || issue.fieldId} ${issue.raw}`).join('；')}`) : null,
        !result.hasFile ? h('div', { className: 'hs-small hs-muted' }, t('import.noFile')) : null,
        h('div', { className: 'hs-row', style: { gap: 6 } }, h(Btn, { variant: 'primary', onClick: apply, disabled: busy || result.blocked || Boolean(asNew && !result) }, asNew || !targetId ? t('import.createNew') : t('import.apply'))),
      ) : null,
  )
  return embedded ? content : h(
    Modal,
    { title: t('import.title'), onClose, width: 760, footer: [h(Btn, { key: 'c', onClick: onClose }, t('common.cancel'))] },
    content,
  )
}

const COMPANY_SECTION_META = {
  business: { icon: 'building', color: '#4f46e5', bg: 'rgba(79,70,229,.08)', hint: '向候选人介绍的公司的核心业务定位、护城河与商业变现逻辑' },
  timeline: { icon: 'calendar', color: '#059669', bg: 'rgba(5,150,105,.08)', hint: '按时间倒序记录关键融资里程碑与战略、组织演进动态' },
  compensation: { icon: 'database', color: '#d97706', bg: 'rgba(217,119,6,.08)', hint: '内部职级序列、定级对标与薪酬宽带参考' },
  locations: { icon: 'folder', color: '#0284c7', bg: 'rgba(2,132,199,.08)', hint: '各城市办公职场与通勤信息' },
}

function CompanyArchiveHistoryModal({ title, items, onClose }) {
  return h(Modal, { title: `${title} · 历史记录`, onClose, width: 640 },
    (items || []).length === 0 ? h('div', { className: 'hs-empty-small' }, '暂无历史记录') : h('div', { className: 'hs-col', style: { gap: 8 } },
      items.map((item) => h('div', { key: item.id, className: 'hs-card', style: { padding: 10 } },
        h('div', { className: 'hs-row' }, h('strong', { className: 'hs-small' }, item.summary || item.action || '变更'), h('span', { className: 'hs-spacer' }), h('span', { className: 'hs-tiny hs-muted' }, formatDateTime(item.created_at))),
        item.after ? h('div', { className: 'hs-small hs-muted', style: { marginTop: 4, whiteSpace: 'pre-wrap' } }, typeof item.after === 'string' ? item.after : JSON.stringify(item.after).slice(0, 500)) : null,
      )),
    ),
  )
}

function CompanyTimelineSection({ api, t, entity, section, nodes = [], onChanged }) {
  const toast = useToast()
  const [filter, setFilter] = useState('all')
  const [editing, setEditing] = useState(null)
  const [editorOpen, setEditorOpen] = useState(false)
  const [confirm, setConfirm] = useState(null)
  const [detailNode, setDetailNode] = useState(null)
  const [managerOpen, setManagerOpen] = useState(false)
  const blank = () => ({ date: new Date().toISOString().slice(0, 10), type: 'evolution', title: '', category: '组织架构调整', round: '', amount: '', description: '' })
  const [draft, setDraft] = useState(blank)
  const open = (node) => {
    setEditing(node || null)
    setDraft(node ? { ...blank(), ...node } : blank())
    setEditorOpen(true)
  }
  const patch = (key, value) => setDraft((prev) => ({ ...prev, [key]: value }))
  const save = async () => {
    try {
      await api.call('company/timeline/save', { entityId: entity.id, ...(editing ? { id: editing.id } : {}), ...draft })
      setEditorOpen(false)
      setEditing(null)
      await onChanged()
      toast(editing ? '时间线节点已更新' : '时间线节点已新增')
    } catch (error) { toast(String(error.message || error), 'error') }
  }
  const remove = async () => {
    try {
      await api.call('company/timeline/delete', { entityId: entity.id, id: confirm.id })
      setConfirm(null)
      await onChanged()
    } catch (error) { toast(String(error.message || error), 'error') }
  }
  const rows = nodes
  return h('article', { id: `company-archive-${section.slug || 'timeline'}`, className: 'hs-company-archive-section', style: { '--sec-color': COMPANY_SECTION_META.timeline.color } },
    h('div', { className: 'hs-company-archive-head' },
      h('div', { className: 'hs-company-archive-title hs-archive-clickable', title: '点击管理时间线', onClick: () => setManagerOpen(true) }, h('span', { className: 'hs-company-section-bar', style: { background: COMPANY_SECTION_META.timeline.color } }), h('div', null, h('h3', null, section.title || '发展演进与融资时间线'))),
    ),
    rows.length === 0 ? h('div', { className: 'hs-empty-small hs-archive-empty-hit', role: 'button', tabIndex: 0, title: '点击卡片新增时间线节点', onClick: () => open(null), onKeyDown: (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(null) } } }, h('span', { className: 'hs-archive-empty-plus' }, h(Icon, { name: 'plus', size: 15 })), h('span', null, '暂无时间线节点，点击卡片新增记录')) : h('div', { className: 'hs-company-timeline' }, rows.map((node) => h('div', { key: node.id, className: 'hs-company-timeline-row' },
      h('div', { className: 'hs-company-timeline-rail' }, h('span', { className: `hs-company-timeline-dot is-${node.type}` })),
      h('article', { className: `hs-company-timeline-card is-${node.type}`, onClick: () => setDetailNode(node), role: 'button', tabIndex: 0, onKeyDown: (event) => { if (event.key === 'Enter') setDetailNode(node) } },
        h('div', { className: 'hs-row hs-wrap', style: { gap: 6 } },
          h('span', { className: 'hs-company-timeline-date' }, node.date),
          h(Chip, { tone: node.type === 'funding' ? 'good' : 'accent' }, node.type === 'funding' ? '融资' : '发展演进'),
          node.type === 'funding' ? h('strong', { className: 'hs-small' }, [node.round, node.amount].filter(Boolean).join(' · ') || '融资记录') : node.category ? h('span', { className: 'hs-small hs-muted' }, node.category) : null,
        ),
        h('div', { className: 'hs-company-timeline-title' }, node.title),
      ),
    ))),
    section.content ? h('div', { className: 'hs-prose hs-wiki-content', style: { marginTop: 10 } }, renderMarkdown(section.content, { rich: true })) : null,
    editorOpen ? h(Modal, { title: editing ? '编辑时间线节点' : '新增时间线节点', onClose: () => setEditorOpen(false), width: 680, footer: [h(Btn, { key: 'c', onClick: () => setEditorOpen(false) }, '取消'), h(Btn, { key: 's', variant: 'primary', onClick: save }, '保存')] },
      h('div', { className: 'hs-col', style: { gap: 9 } },
        h('div', { className: 'hs-row', style: { gap: 10 } },
          h('div', { className: 'hs-field', style: { flex: 1 } }, h('label', null, '日期'), h(Input, { type: 'date', value: draft.date, onChange: (value) => patch('date', value) })),
          h('div', { className: 'hs-field', style: { flex: 1 } }, h('label', null, '类型'), h(Select, { value: draft.type, onChange: (value) => patch('type', value), options: [{ value: 'evolution', label: '发展演进' }, { value: 'funding', label: '融资' }] })),
        ),
        h('div', { className: 'hs-field' }, h('label', null, '节点标题'), h(Input, { value: draft.title, onChange: (value) => patch('title', value), autoFocus: true, placeholder: draft.type === 'funding' ? '例如：B+ 轮融资' : '例如：成立具身智能事业部' })),
        draft.type === 'funding'
          ? h('div', { className: 'hs-row', style: { gap: 10 } },
              h('div', { className: 'hs-field', style: { flex: 1 } }, h('label', null, '融资轮次'), h(Input, { value: draft.round, onChange: (value) => patch('round', value), placeholder: '例如：B+ 轮' })),
              h('div', { className: 'hs-field', style: { flex: 1 } }, h('label', null, '融资金额'), h(Input, { value: draft.amount, onChange: (value) => patch('amount', value), placeholder: '例如：2 亿人民币' })),
            )
          : h('div', { className: 'hs-field' }, h('label', null, '演进类别'), h(Select, { value: draft.category, onChange: (value) => patch('category', value), options: ['组织架构调整', '核心模型发布', '战略转型', '核心高管变动', '商业化里程碑', '其他'].map((item) => ({ value: item, label: item })) })),
        h('div', { className: 'hs-field' }, h('label', null, '说明'), h(TextArea, { value: draft.description, onChange: (value) => patch('description', value), rows: 4, placeholder: '记录这次变化或融资的影响' })),
      ),
    ) : null,
    detailNode ? h(Modal, { title: detailNode.title, onClose: () => setDetailNode(null), width: 620, footer: [h(Btn, { key: 'c', onClick: () => setDetailNode(null) }, '关闭'), h(Btn, { key: 'd', variant: 'danger', onClick: () => { const node = detailNode; setDetailNode(null); setConfirm(node) } }, '删除'), h(Btn, { key: 'e', variant: 'primary', onClick: () => { const node = detailNode; setDetailNode(null); open(node) } }, '编辑')] },
      h('div', { className: 'hs-col', style: { gap: 10 } },
        h('div', { className: 'hs-row hs-wrap', style: { gap: 6 } }, h(Chip, { tone: detailNode.type === 'funding' ? 'good' : 'accent' }, detailNode.type === 'funding' ? '融资' : '发展演进'), h('span', { className: 'hs-company-timeline-date' }, detailNode.date), detailNode.type === 'funding' ? h(Chip, null, [detailNode.round, detailNode.amount].filter(Boolean).join(' · ') || '融资记录') : detailNode.category ? h(Chip, null, detailNode.category) : null),
        h('h3', { style: { margin: '2px 0 0', fontSize: 17 } }, detailNode.title),
        detailNode.description ? h('div', { className: 'hs-prose', style: { whiteSpace: 'pre-wrap', fontSize: 13.5, lineHeight: 1.8 } }, detailNode.description) : h('div', { className: 'hs-empty-small' }, '暂无详细说明'),
      ),
    ) : null,
    managerOpen ? h(Modal, { title: '时间线管理', onClose: () => setManagerOpen(false), width: 620 },
      h('div', { className: 'hs-col', style: { gap: 10 } },
        h('div', { className: 'hs-row', style: { gap: 5 } },
          [['all', '全部'], ['evolution', '发展演进'], ['funding', '融资']].map(([id, label]) => h('button', { key: id, type: 'button', className: cls('hs-pill is-small', filter === id && 'is-primary'), onClick: () => setFilter(id) }, label)),
          h('span', { className: 'hs-spacer' }),
          h(Btn, { size: 'small', variant: 'primary', icon: 'plus', onClick: () => { setManagerOpen(false); open(null) } }, '新增节点'),
        ),
        nodes.filter((node) => filter === 'all' || node.type === filter).length === 0 ? h('div', { className: 'hs-empty-small' }, '当前筛选下暂无节点') : nodes.filter((node) => filter === 'all' || node.type === filter).map((node) => h('button', { key: node.id, type: 'button', className: 'hs-timeline-manage-row', onClick: () => { setManagerOpen(false); setDetailNode(node) } }, h('span', { className: 'hs-tiny hs-muted' }, node.date), h(Chip, { tone: node.type === 'funding' ? 'good' : 'accent' }, node.type === 'funding' ? '融资' : '发展演进'), h('strong', { className: 'hs-small' }, node.title))),
      ),
    ) : null,
    confirm ? h(Confirm, { title: '删除时间线节点', danger: true, t, onCancel: () => setConfirm(null), onConfirm: remove, children: `确认删除「${confirm.title}」？` }) : null,
  )
}

function CompanyOfficesSection({ api, t, entity, section, offices = [], onChanged }) {
  const toast = useToast()
  const [editing, setEditing] = useState(null)
  const [editorOpen, setEditorOpen] = useState(false)
  const [confirm, setConfirm] = useState(null)
  const [collapsed, setCollapsed] = useState(() => new Set())
  const [detailOffice, setDetailOffice] = useState(null)
  const [draft, setDraft] = useState({ city: '', name: '', address: '', floor: '', tagsText: '', note: '' })
  const parseTags = (office) => {
    if (Array.isArray(office.tags)) return office.tags
    try { const value = JSON.parse(office.tags || '[]'); return Array.isArray(value) ? value : [] } catch { return [] }
  }
  const open = (office, presetCity = '') => {
    setEditing(office || null)
    setDraft(office ? { city: office.city || '', name: office.name || '', address: office.address || '', floor: office.floor || '', tagsText: parseTags(office).join(', '), note: office.note || '' } : { city: presetCity || '', name: '', address: '', floor: '', tagsText: '', note: '' })
    setEditorOpen(true)
  }
  const patch = (key, value) => setDraft((prev) => ({ ...prev, [key]: value }))
  const save = async () => {
    try {
      await api.call('company/office/save', { entityId: entity.id, ...(editing ? { id: editing.id } : {}), city: draft.city, name: draft.name, address: draft.address, floor: draft.floor, tags: draft.tagsText, note: draft.note })
      setEditorOpen(false); setEditing(null); await onChanged(); toast('工作地址已保存')
    } catch (error) { toast(String(error.message || error), 'error') }
  }
  const remove = async () => {
    try { await api.call('company/office/delete', { entityId: entity.id, id: confirm.id }); setConfirm(null); await onChanged() } catch (error) { toast(String(error.message || error), 'error') }
  }
  const toggleCity = (city) => setCollapsed((prev) => { const next = new Set(prev); if (next.has(city)) next.delete(city); else next.add(city); return next })
  const groups = new Map()
  for (const office of offices) {
    const city = String(office.city || '').trim() || '未填写城市'
    if (!groups.has(city)) groups.set(city, [])
    groups.get(city).push(office)
  }
  return h('article', { id: `company-archive-${section.slug || 'locations'}`, className: 'hs-company-archive-section', style: { '--sec-color': COMPANY_SECTION_META.locations.color } },
    h('div', { className: 'hs-company-archive-head' },
      h('div', { className: 'hs-company-archive-title hs-archive-clickable', title: '点击新增地址', onClick: () => open(null) }, h('span', { className: 'hs-company-section-bar', style: { background: COMPANY_SECTION_META.locations.color } }), h('div', null, h('h3', null, section.title || '工作地址'))),
    ),
    offices.length === 0 ? h('div', { className: 'hs-empty-small hs-archive-empty-hit', role: 'button', tabIndex: 0, title: '点击卡片新增工作地址', onClick: () => open(null), onKeyDown: (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(null) } } }, h('span', { className: 'hs-archive-empty-plus' }, h(Icon, { name: 'plus', size: 15 })), h('span', null, '暂无工作地址，点击卡片新增')) : h('div', { className: 'hs-office-directory' }, [...groups.entries()].map(([city, items]) => {
      const isCollapsed = collapsed.has(city)
      return h('section', { key: city, className: 'hs-office-city-group' },
        h('div', { className: 'hs-office-city-head' },
          h('button', { type: 'button', className: 'hs-office-city-toggle', onClick: () => toggleCity(city) }, h(Icon, { name: isCollapsed ? 'chevronRight' : 'chevronDown', size: 14 }), h('strong', { style: { fontSize: 14 } }, city), h('span', { className: 'hs-office-city-count' }, `${items.length} 个办公地点`)),

        ),
        isCollapsed ? null : h('div', { className: 'hs-office-list' }, items.map((office) => {
          const tags = parseTags(office)
          return h('div', { key: office.id, className: 'hs-office-row hs-archive-clickable', role: 'button', tabIndex: 0, title: '点击查看详情', onClick: () => setDetailOffice(office), onKeyDown: (event) => { if (event.key === 'Enter') setDetailOffice(office) } },
            h('div', { className: 'hs-office-dot' }),
            h('div', { className: 'hs-office-main' },
              h('div', { className: 'hs-office-title' }, office.name || office.address || '未填写地址'),
              office.name && office.address ? h('div', { className: 'hs-office-address' }, office.address) : null,
              office.floor ? h('div', { className: 'hs-office-floor' }, office.floor) : null,
              office.note ? h('div', { className: 'hs-office-note' }, office.note) : null,
              tags.length ? h('div', { className: 'hs-office-tags' }, tags.map((tag) => h('span', { key: tag, className: 'hs-office-tag' }, tag))) : null,
            ),
          )
        })),
      )
    })),
    section.content ? h('div', { className: 'hs-prose hs-wiki-content', style: { marginTop: 10 } }, renderMarkdown(section.content, { rich: true })) : null,
    detailOffice ? h(Modal, { title: detailOffice.name || detailOffice.city || '工作地址', onClose: () => setDetailOffice(null), width: 560, footer: [h(Btn, { key: 'c', onClick: () => setDetailOffice(null) }, '关闭'), h(Btn, { key: 'd', variant: 'danger', onClick: () => { const office = detailOffice; setDetailOffice(null); setConfirm(office) } }, '删除'), h(Btn, { key: 'e', variant: 'primary', onClick: () => { const office = detailOffice; setDetailOffice(null); open(office) } }, '编辑')] },
      h('div', { className: 'hs-col', style: { gap: 8 } },
        h('div', { className: 'hs-row hs-wrap', style: { gap: 5 } }, h(Chip, { tone: 'accent' }, detailOffice.city || '未填写城市'), detailOffice.floor ? h(Chip, null, detailOffice.floor) : null, parseTags(detailOffice).map((tag) => h('span', { key: tag, className: 'hs-office-tag' }, tag))),
        detailOffice.name ? h('h3', { style: { margin: '2px 0 0', fontSize: 17 } }, detailOffice.name) : null,
        detailOffice.address ? h('div', { className: 'hs-office-address', style: { fontSize: 13.5, marginTop: 2 } }, detailOffice.address) : null,
        detailOffice.note ? h('div', { className: 'hs-prose', style: { whiteSpace: 'pre-wrap', fontSize: 13.5, lineHeight: 1.8, marginTop: 4 } }, detailOffice.note) : h('div', { className: 'hs-empty-small' }, '暂无补充说明'),
      ),
    ) : null,
    editorOpen ? h(Modal, { title: editing ? '编辑工作地址' : '新增工作地址', onClose: () => setEditorOpen(false), width: 620, footer: [h(Btn, { key: 'c', onClick: () => setEditorOpen(false) }, '取消'), h(Btn, { key: 's', variant: 'primary', onClick: save }, '保存')] },
      h('div', { className: 'hs-col', style: { gap: 9 } },
        h('div', { className: 'hs-row', style: { gap: 10 } },
          h('div', { className: 'hs-field', style: { flex: 1 } }, h('label', null, '城市'), h(Input, { value: draft.city, onChange: (value) => patch('city', value), placeholder: '例如：北京 / 深圳' })),
          h('div', { className: 'hs-field', style: { flex: 1 } }, h('label', null, '办公点名称'), h(Input, { value: draft.name, onChange: (value) => patch('name', value), placeholder: '例如：深圳南山总部' })),
        ),
        h('div', { className: 'hs-field' }, h('label', null, '办公地址'), h(Input, { value: draft.address, onChange: (value) => patch('address', value), placeholder: '具体地址' })),
        h('div', { className: 'hs-row', style: { gap: 10 } },
          h('div', { className: 'hs-field', style: { flex: 1 } }, h('label', null, '楼层 / 房间'), h(Input, { value: draft.floor, onChange: (value) => patch('floor', value), placeholder: '例如：18 楼 / 1808 室' })),
          h('div', { className: 'hs-field', style: { flex: 1 } }, h('label', null, '标签'), h(Input, { value: draft.tagsText, onChange: (value) => patch('tagsText', value), placeholder: '总部, 研发中心, 面试地点' })),
        ),
        h('div', { className: 'hs-field' }, h('label', null, '补充说明'), h(TextArea, { value: draft.note, onChange: (value) => patch('note', value), rows: 3, placeholder: '办公时间、通勤、面试地点等' })),
      ),
    ) : null,
    confirm ? h(Confirm, { title: '删除工作地址', danger: true, t, onCancel: () => setConfirm(null), onConfirm: remove, children: `确认删除「${confirm.name || confirm.city || confirm.address}」？` }) : null,
  )
}

function CompanyWikiTab({ api, t, entity, wiki, reviews = [], timeline = [], offices = [], archiveHistory = [], onChanged }) {
  const sections = (wiki && wiki.sections) || []
  const revisions = (wiki && wiki.revisions) || []
  const [editing, setEditing] = useState(null)
  const [draftTitle, setDraftTitle] = useState('')
  const [draftContent, setDraftContent] = useState('')
  const draftRef = useRef(null)
  const [confirmDelete, setConfirmDelete] = useState(null)
  const [historyOpen, setHistoryOpen] = useState(false)
  const [historyFilter, setHistoryFilter] = useState('all')
  const [historyExpanded, setHistoryExpanded] = useState('')
  const [busy, setBusy] = useState(false)
  const [showLegacy, setShowLegacy] = useState(false)
  const toast = useToast()
  const legacySlugs = new Set(['finance', 'competitors', 'talent_flow'])
  const standard = ['business', 'timeline', 'compensation', 'locations'].map((slug) => sections.find((section) => section.slug === slug)).filter(Boolean)
  const custom = sections.filter((section) => !standard.includes(section) && !legacySlugs.has(section.slug))
  const legacy = sections.filter((section) => legacySlugs.has(section.slug))
  const start = (section) => { setEditing(section || { id: '', title: '', content: '' }); setDraftTitle(section ? section.title : ''); setDraftContent(section ? section.content : '') }
  const save = async () => {
    if (!draftTitle.trim()) return
    setBusy(true)
    try {
      if (editing.id) await api.call('wiki/save', { entityId: entity.id, id: editing.id, title: draftTitle, content: draftContent })
      else await api.call('wiki/add', { entityId: entity.id, title: draftTitle, content: draftContent })
      setEditing(null); await onChanged()
    } catch (error) { toast(String(error.message || error), 'error') } finally { setBusy(false) }
  }
  const remove = async (section) => {
    try { await api.call('wiki/delete', { entityId: entity.id, id: section.id }); setConfirmDelete(null); await onChanged() } catch (error) { toast(String(error.message || error), 'error') }
  }
  const applyReview = async (review, apply) => { try { await api.call(apply ? 'wiki/review/apply' : 'wiki/review/reject', { id: review.id }); await onChanged() } catch (error) { toast(String(error.message || error), 'error') } }
  const scrollTo = (slug) => { const node = document.getElementById(`company-archive-${slug}`); if (node) node.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
  const genericSection = (section, isCustom = false) => {
    const meta = COMPANY_SECTION_META[section.slug] || { icon: 'file', color: '#64748b', bg: 'rgba(100,116,139,.08)', hint: '' }
    return h('article', { key: section.id, id: `company-archive-${section.slug}`, className: 'hs-company-archive-section hs-archive-clickable', title: '点击查看并编辑', role: 'button', tabIndex: 0, style: { '--sec-color': meta.color }, onClick: () => start(section), onKeyDown: (event) => { if (event.key === 'Enter') start(section) } },
      h('div', { className: 'hs-company-archive-head' },
        h('div', { className: 'hs-company-archive-title' }, h('span', { className: 'hs-company-section-bar', style: { background: meta.color } }), h('div', null, h('h3', null, section.title))),
        section.origin === 'ai' ? h(Chip, { tone: 'accent' }, t('profile.ai')) : null,
      ),
      section.content ? h('div', { className: 'hs-prose hs-wiki-content' }, renderMarkdown(section.content, { rich: true })) : h('div', { className: 'hs-profile-card-empty' }, t('profile.emptyCard')),
      h('div', { className: 'hs-wiki-meta' }, [section.source ? `来源：${section.source}` : '', section.updated_at ? formatDateTime(section.updated_at) : ''].filter(Boolean).join(' · ')),
    )
  }
  const historyKindLabels = { all: '全部', business: '核心业务', timeline: '时间线', compensation: '职级薪酬', locations: '工作地址', org: '组织架构', other: '其他' }
  const historyKindColors = { business: '#4f46e5', timeline: '#059669', compensation: '#d97706', locations: '#0284c7', org: '#7c3aed', other: '#64748b' }
  const sectionById = new Map(sections.map((section) => [section.id, section]))
  const allHistory = [
    ...revisions.map((revision) => {
      const section = sectionById.get(revision.section_id)
      return { id: `wiki-${revision.id}`, source: 'wiki', kind: section ? section.slug : 'other', sectionId: revision.section_id, title: revision.title, summary: `编辑「${revision.title}」`, before: revision.before_content || '', after: revision.after_content || '', created_at: revision.created_at }
    }),
    ...archiveHistory.map((item) => ({ ...item, source: 'archive', kind: item.kind, summary: item.summary || item.action || '变更' })),
  ].sort((a, b) => String(b.created_at || '').localeCompare(String(a.created_at || '')))
  const historyFilters = ['all', 'business', 'timeline', 'compensation', 'locations', 'org']
  const filteredHistory = allHistory.filter((item) => historyFilter === 'all' || item.kind === historyFilter || (historyFilter === 'all'))
  const historyCount = (kind) => allHistory.filter((item) => kind === 'all' || item.kind === kind).length
  const snapshotText = (value, kind) => {
    if (value == null || value === '') return '无'
    if (typeof value === 'string') return value
    if (kind === 'timeline') return `[${value.date || ''}] ${value.type === 'funding' ? '融资' : '演进'}：${value.title || ''}${value.description ? `\n${value.description}` : ''}`
    if (kind === 'locations') return [value.city, value.address, value.note].filter(Boolean).join(' · ')
    if (kind === 'org') return value && value.nodes ? value.nodes.map((node) => node.title || '').filter(Boolean).join('、') : `${value.title || ''}${value.department ? ` · ${value.department}` : ''}${value.owner_name ? ` · ${value.owner_name}` : ''}`
    return typeof value === 'string' ? value : JSON.stringify(value, null, 2).slice(0, 1200)
  }
  const restoreHistory = async (item) => {
    try {
      if (item.source === 'wiki') {
        await api.call('wiki/save', { entityId: entity.id, id: item.sectionId, title: item.title, content: item.before || '', source: '恢复变更前快照' })
      } else {
        const before = item.before
        const nodeId = (before && before.id) || (item.after && item.after.id)
        if (!before) {
          const endpoint = item.kind === 'timeline' ? 'company/timeline/delete' : item.kind === 'locations' ? 'company/office/delete' : 'company/org/delete'
          await api.call(endpoint, { entityId: entity.id, id: nodeId })
        } else if (item.kind === 'timeline' || item.kind === 'locations') {
          const endpoint = item.kind === 'timeline' ? 'company/timeline/save' : 'company/office/save'
          await api.call(endpoint, { entityId: entity.id, ...before })
        } else if (item.kind === 'org') {
          if (before.nodes) {
            await api.call('company/org/restoreBranch', { entityId: entity.id, nodes: before.nodes })
            await onChanged(); toast('已恢复组织分支'); return
          }
          const parseIds = (value) => { try { return Array.isArray(value) ? value : JSON.parse(value || '[]') } catch { return [] } }
          const talentIds = parseIds(before.talent_ids)
          const jobIds = parseIds(before.job_ids)
          await api.call('company/org/save', { entityId: entity.id, id: before.id, parentId: before.parent_id || null, nodeType: before.node_type || 'department', title: before.title, department: before.department || '', ownerName: before.owner_name || '', talentIds: talentIds.length ? talentIds : before.talent_id ? [before.talent_id] : [], jobIds: jobIds.length ? jobIds : before.job_id ? [before.job_id] : [], note: before.note || '' })
        }
      }
      await onChanged()
      toast('已恢复变更前快照')
    } catch (error) { toast(String(error.message || error), 'error') }
  }
  const applyEditorAction = (action) => applyMarkdownActionToTextarea(draftRef, draftContent, setDraftContent, action)
  const timelineSection = standard.find((section) => section.slug === 'timeline') || { slug: 'timeline', title: '发展演进与融资时间线' }
  const locationsSection = standard.find((section) => section.slug === 'locations') || { slug: 'locations', title: '工作地址' }
  return h('div', { className: 'hs-company-wiki' },
    reviews.length ? h('div', { className: 'hs-col', style: { gap: 8, marginBottom: 10 } }, reviews.map((review) => {
      const payload = review.payload || {}
      return h('article', { key: review.id, className: 'hs-card', style: { padding: 12, borderColor: 'var(--hs-accent)' } },
        h('div', { className: 'hs-row', style: { marginBottom: 6 } }, h('strong', { className: 'hs-small' }, review.reason || 'AI 建议更新公司档案'), h('span', { className: 'hs-spacer' }), h(Btn, { size: 'small', onClick: () => applyReview(review, false) }, '忽略'), h(Btn, { size: 'small', variant: 'primary', onClick: () => applyReview(review, true) }, '应用')),
        (payload.sections || []).map((section, index) => h('div', { key: index, className: 'hs-small', style: { marginTop: 5 } }, h('strong', null, section.title), h('div', { className: 'hs-small hs-muted', style: { whiteSpace: 'pre-wrap', marginTop: 3 } }, `AI 建议：${String(section.after || '').slice(0, 300)}`))),
      )
    })) : null,
    h('div', { className: 'hs-company-anchor-bar' },
      h('div', { className: 'hs-company-anchor-nav' }, standard.map((section) => h('button', { key: section.slug, type: 'button', className: 'hs-company-anchor-pill', onClick: () => scrollTo(section.slug) }, h('span', { className: 'hs-company-anchor-dot', style: { background: (COMPANY_SECTION_META[section.slug] || {}).color } }), section.title))),
      h('button', { type: 'button', className: 'hs-company-history-trigger', title: `变更历史 ${allHistory.length} 条`, 'aria-label': '变更历史', onClick: () => { setHistoryFilter('all'); setHistoryExpanded(allHistory[0]?.id || ''); setHistoryOpen(true) } }, h(Icon, { name: 'clock', size: 16 }), allHistory.length ? h('span', { className: 'hs-company-history-trigger-count' }, allHistory.length > 99 ? '99+' : allHistory.length) : null),
    ),
    h('div', { className: 'hs-company-archive-column' }, (() => {
      if (!standard.length) return [h(CompanyTimelineSection, { key: 'tl', api, t, entity, section: timelineSection, nodes: timeline, onChanged }), h(CompanyOfficesSection, { key: 'of', api, t, entity, section: locationsSection, offices, onChanged })]
      const ordered = []
      for (const section of standard) {
        if (section.slug === 'timeline') ordered.push(h(CompanyTimelineSection, { key: section.id, api, t, entity, section, nodes: timeline, onChanged }))
        else if (section.slug === 'locations') ordered.push(h(CompanyOfficesSection, { key: section.id, api, t, entity, section, offices, onChanged }))
        else ordered.push(genericSection(section, false))
      }
      return ordered
    })()),
    custom.length ? h('div', { className: 'hs-company-archive-column' }, custom.map((section) => genericSection(section, true))) : null,
    legacy.length ? h('div', { className: 'hs-company-archive-column' },
      h('button', { type: 'button', className: 'hs-pill is-small', onClick: () => setShowLegacy((value) => !value) }, `${showLegacy ? '收起' : '查看'}历史章节 ${legacy.length} 个`),
      showLegacy ? legacy.map((section) => genericSection(section, false)) : null,
    ) : null,
    h('div', { className: 'hs-profile-footer', style: { marginTop: 12 } }, h(IconBtn, { name: 'plus', label: t('company.addSection'), onClick: () => start(null) })),
    editing ? h(Modal, { title: editing.id ? t('company.editSection') : t('company.addSection'), onClose: () => setEditing(null), width: 760, footer: [h(Btn, { key: 'c', onClick: () => setEditing(null) }, t('common.cancel')), editing && editing.id && !['business', 'compensation', 'timeline', 'locations'].includes(editing.slug) ? h(Btn, { key: 'd', variant: 'danger', onClick: () => { const section = editing; setEditing(null); setConfirmDelete(section) } }, t('company.deleteSection')) : null, h(Btn, { key: 's', variant: 'primary', onClick: save, disabled: busy }, t('detail.save'))] },
      h('div', { className: 'hs-col', style: { gap: 8 } },
        h('div', { className: 'hs-field' }, h('label', null, t('company.sectionTitle')), h(Input, { value: draftTitle, onChange: setDraftTitle, autoFocus: true })),
        h('div', { className: 'hs-field' }, h('label', null, t('company.sectionContent')),
          h('div', { className: 'hs-row hs-wrap', style: { gap: 5, marginBottom: 6 } },
            h(Btn, { size: 'small', onClick: () => applyEditorAction('note') }, '一句话定位'),
            h(Btn, { size: 'small', onClick: () => applyEditorAction('heading') }, '小节标题'),
            h(Btn, { size: 'small', onClick: () => applyEditorAction('tip') }, '标注块'),
            h(Btn, { size: 'small', onClick: () => applyEditorAction('list') }, '要点'),
            h(Btn, { size: 'small', onClick: () => applyEditorAction('tags') }, '标签'),
            h(Btn, { size: 'small', onClick: () => applyEditorAction('hr') }, '分割线'),
          ),
          h(TextArea, { textareaRef: draftRef, value: draftContent, onChange: setDraftContent, rows: 14 }),
          h('div', { className: 'hs-small hs-muted', style: { marginTop: 4 } }, '支持 Markdown：> [!NOTE] 一句话定位、> [!TIP] 标注块、## 小节标题、- 要点、- #标签；下方实时预览'),
          h('div', { className: 'hs-company-archive-section hs-archive-edit-preview', style: { marginTop: 8, '--sec-color': '#4f46e5' } }, draftContent ? h('div', { className: 'hs-prose' }, renderMarkdown(draftContent, { rich: true })) : h('div', { className: 'hs-empty-small' }, '暂无内容')),
        ),
      ),
    ) : null,
    confirmDelete ? h(Confirm, { title: t('company.deleteSection'), danger: true, t, onCancel: () => setConfirmDelete(null), onConfirm: () => remove(confirmDelete), children: t('company.confirmDeleteSection') }) : null,
    historyOpen ? h('div', { className: 'hs-company-history-layer' },
      h('div', { className: 'hs-company-history-backdrop', onClick: () => setHistoryOpen(false) }),
      h('aside', { className: 'hs-company-history-drawer' },
        h('div', { className: 'hs-company-history-head' },
          h('div', { className: 'hs-row', style: { gap: 6 } }, h('h2', { style: { margin: 0, fontSize: 17 } }, '变更历史记录'), h('span', { className: 'hs-company-history-count' }, `${allHistory.length} 条`)),
          h('button', { type: 'button', className: 'hs-company-history-close', onClick: () => setHistoryOpen(false) }, h(Icon, { name: 'close', size: 18 })),
          h('div', { className: 'hs-small hs-muted', style: { marginTop: 3 } }, '查看每次档案维护的变更详情，支持一键恢复至变更前快照'),
          h('div', { className: 'hs-company-history-filter' }, historyFilters.map((id) => h('button', { key: id, type: 'button', className: cls('hs-company-history-tab', historyFilter === id && 'is-active'), onClick: () => setHistoryFilter(id) }, `${historyKindLabels[id]} (${historyCount(id)})`))),
        ),
        h('div', { className: 'hs-company-history-body' }, filteredHistory.length === 0 ? h('div', { className: 'hs-empty-small' }, '暂无历史记录') : filteredHistory.map((item) => {
          const expanded = historyExpanded === item.id
          return h('article', { key: item.id, className: 'hs-company-history-card' },
            h('div', { className: 'hs-row hs-wrap', style: { gap: 6 } },
              h('span', { className: 'hs-company-history-kind', style: { color: historyKindColors[item.kind] || '#64748b', background: `${historyKindColors[item.kind] || '#64748b'}14`, borderColor: `${historyKindColors[item.kind] || '#64748b'}33` } }, historyKindLabels[item.kind] || '其他'),
              h('span', { className: 'hs-tiny hs-muted' }, formatDateTime(item.created_at)),
              h('span', { className: 'hs-spacer' }),
              h(Btn, { size: 'small', icon: 'refresh', disabled: !item.before && item.source === 'wiki', onClick: () => restoreHistory(item) }, '恢复变更前快照'),
            ),
            h('div', { className: 'hs-company-history-summary' }, item.summary || '变更'),
            h('button', { type: 'button', className: 'hs-company-history-expand', onClick: () => setHistoryExpanded(expanded ? '' : item.id) }, `${expanded ? '收起' : '查看'}变更前后快照 ${expanded ? '⌃' : '⌄'}`),
            expanded ? h('div', { className: 'hs-company-history-diff' },
              h('div', { className: 'hs-company-history-before' }, h('div', { className: 'hs-company-history-diff-title' }, '变更前（BEFORE）'), h('div', { className: 'hs-company-history-diff-text' }, snapshotText(item.before, item.kind))),
              h('div', { className: 'hs-company-history-after' }, h('div', { className: 'hs-company-history-diff-title' }, '变更后（AFTER）'), h('div', { className: 'hs-company-history-diff-text' }, snapshotText(item.after, item.kind))),
            ) : null,
          )
        })),
      ),
    ) : null,
  )
}

function CompanyIntelTab({ api, t, entity, intel, onChanged }) {
  const rows = Array.isArray(intel) ? intel : []
  const [editing, setEditing] = useState(null)
  const [draftTitle, setDraftTitle] = useState('')
  const [draftDate, setDraftDate] = useState('')
  const [draftContent, setDraftContent] = useState('')
  const [confirmDelete, setConfirmDelete] = useState(null)
  const [busy, setBusy] = useState(false)
  const toast = useToast()
  const start = (item) => {
    setEditing(item || { id: '', title: '', intel_date: new Date().toISOString().slice(0, 10), content: '' })
    setDraftTitle(item ? item.title : '')
    setDraftDate(item ? item.intel_date || '' : new Date().toISOString().slice(0, 10))
    setDraftContent(item ? item.content : '')
  }
  const save = async () => {
    if (!draftTitle.trim()) return
    setBusy(true)
    try {
      await api.call('intel/save', { entityId: entity.id, id: editing.id || undefined, date: draftDate || null, title: draftTitle, content: draftContent })
      setEditing(null)
      await onChanged()
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setBusy(false)
    }
  }
  const remove = async (item) => {
    try {
      await api.call('intel/delete', { id: item.id })
      setConfirmDelete(null)
      await onChanged()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  return h(
    'div',
    { className: 'hs-col', style: { gap: 10 } },
    h('div', { className: 'hs-row', style: { justifyContent: 'flex-end' } }, h(Btn, { size: 'small', variant: 'primary', icon: 'plus', onClick: () => start(null) }, t('company.addIntel'))),
    rows.length === 0
      ? h('div', { className: 'hs-empty-small' }, t('company.intelEmpty'))
      : rows.map((item) => h(
          'article',
          { key: item.id, className: 'hs-card', style: { padding: 14 } },
          h('div', { className: 'hs-row', style: { gap: 8, alignItems: 'baseline' } },
            h('strong', { style: { fontSize: 14 } }, item.title),
            h('span', { className: 'hs-spacer' }),
            item.intel_date ? h('span', { className: 'hs-small hs-muted' }, String(item.intel_date).slice(0, 10)) : null,
            h(IconBtn, { name: 'edit', size: 13, label: t('detail.edit'), onClick: () => start(item) }),
            h(IconBtn, { name: 'trash', size: 13, label: t('detail.delete'), onClick: () => setConfirmDelete(item) }),
          ),
          item.content ? h('div', { className: 'hs-prose hs-small', style: { marginTop: 7 } }, renderMarkdown(item.content)) : null,
          item.source ? h('div', { className: 'hs-wiki-meta' }, `来源：${item.source}`) : null,
        )),
    editing
      ? h(
          Modal,
          {
            title: editing.id ? t('company.editIntel') : t('company.addIntel'),
            onClose: () => setEditing(null),
            width: 720,
            footer: [h(Btn, { key: 'c', onClick: () => setEditing(null) }, t('common.cancel')), h(Btn, { key: 's', variant: 'primary', onClick: save, disabled: busy }, t('detail.save'))],
          },
          h('div', { className: 'hs-col', style: { gap: 8 } },
            h('div', { className: 'hs-field' }, h('label', null, t('company.intelDate')), h(Input, { type: 'date', value: draftDate, onChange: setDraftDate })),
            h('div', { className: 'hs-field' }, h('label', null, t('company.intelTitle')), h(Input, { value: draftTitle, onChange: setDraftTitle, autoFocus: true })),
            h('div', { className: 'hs-field' }, h('label', null, t('company.intelContent')), h(TextArea, { value: draftContent, onChange: setDraftContent, rows: 10 })),
          ),
        )
      : null,
    confirmDelete ? h(Confirm, { title: t('company.deleteIntel'), danger: true, t, onCancel: () => setConfirmDelete(null), onConfirm: () => remove(confirmDelete), children: t('company.confirmDeleteIntel') }) : null,
  )
}

function CompanyCooperationTab({ api, t, entity, cooperation, onChanged }) {
  const content = (cooperation && cooperation.content) || ''
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(content)
  const [busy, setBusy] = useState(false)
  const toast = useToast()
  const start = () => {
    setDraft(content)
    setEditing(true)
  }
  const save = async () => {
    setBusy(true)
    try {
      await api.call('cooperation/save', { entityId: entity.id, content: draft })
      setEditing(false)
      await onChanged()
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setBusy(false)
    }
  }
  return h(
    'div',
    { className: 'hs-col', style: { gap: 10 } },
    editing
      ? h('div', { className: 'hs-col', style: { gap: 8 } },
          h(TextArea, { value: draft, onChange: setDraft, rows: 16, placeholder: t('company.cooperationHint') }),
          h('div', { className: 'hs-row', style: { gap: 6, justifyContent: 'flex-end' } },
            h(Btn, { size: 'small', onClick: () => setEditing(false) }, t('detail.cancel')),
            h(Btn, { size: 'small', variant: 'primary', onClick: save, disabled: busy }, t('detail.save')),
          ),
        )
      : h('article', { className: 'hs-card', style: { padding: 16 } },
          h('div', { className: 'hs-row', style: { marginBottom: 8 } },
            h('h3', { style: { margin: 0 } }, t('company.cooperation')),
            h('span', { className: 'hs-spacer' }),
            h(IconBtn, { name: 'edit', size: 13, label: t('company.editCooperation'), onClick: start }),
          ),
          content ? h('div', { className: 'hs-prose' }, renderMarkdown(content)) : h('div', { className: 'hs-empty-small' }, t('company.cooperationEmpty')),
        ),
  )
}

function buildOrgTree(nodes) {
  const byParent = new Map()
  for (const node of nodes || []) {
    const key = node.parent_id || ''
    if (!byParent.has(key)) byParent.set(key, [])
    byParent.get(key).push(node)
  }
  return byParent
}
function orgDescendantIds(nodes, id) {
  const out = new Set([id])
  let changed = true
  while (changed) {
    changed = false
    for (const node of nodes || []) {
      if (node.parent_id && out.has(node.parent_id) && !out.has(node.id)) { out.add(node.id); changed = true }
    }
  }
  return out
}

function MultiEntityPicker({ api, type, values = [], onChange, t }) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [results, setResults] = useState([])
  const debounced = useDebounced(query, 200)
  const label = type === 'talent' ? '人才' : '职位'
  useEffect(() => {
    if (!open) return undefined
    let cancelled = false
    api.call('entities/search', { type, query: debounced, limit: 12 }).then((rows) => { if (!cancelled) setResults(rows || []) }).catch(() => { if (!cancelled) setResults([]) })
    return () => { cancelled = true }
  }, [api, type, debounced, open])
  const selected = new Set((values || []).map((item) => item.id))
  const add = (row) => {
    if (!row || selected.has(row.id)) return
    onChange([...(values || []), { id: row.id, label: row.title || row.label || row.id }])
    setQuery('')
  }
  return h('div', { className: 'hs-multi-picker' },
    (values || []).length ? h('div', { className: 'hs-row hs-wrap', style: { gap: 4, marginBottom: 5 } }, values.map((item) => h('span', { key: item.id, className: cls('hs-multi-pill', type === 'talent' ? 'is-talent' : 'is-job') }, h('span', null, item.label || item.id), h('button', { type: 'button', onClick: () => onChange(values.filter((value) => value.id !== item.id)), 'aria-label': '移除' }, '×')))) : null,
    h('div', { style: { position: 'relative' } },
      h(Input, { value: query, placeholder: `搜索并关联${label}…`, onFocus: () => setOpen(true), onChange: (value) => { setQuery(value); setOpen(true) }, onKeyDown: (event) => { if (event.key === 'Escape') setOpen(false); if (event.key === 'Enter' && open && results.length) { event.preventDefault(); add(results[0]) } } }),
      open ? h('div', { className: 'hs-multi-results' }, results.filter((row) => !selected.has(row.id)).slice(0, 12).map((row) => h('button', { key: row.id, type: 'button', className: 'hs-menu-item', onMouseDown: (event) => { event.preventDefault(); add(row) } }, h(Icon, { name: type === 'talent' ? 'people' : 'briefcase', size: 13 }), h('span', null, row.title || row.id)))) : null,
    ),
  )
}

function CreateCompanyJobModal({ api, t, rules, client, onClose, onCreated }) {
  const fields = ((rules && rules.fields && rules.fields.job) || []).filter((field) => !field.hidden && !field.derived && field.id !== 'client')
  const [draft, setDraft] = useState({ status: '开放' })
  const [busy, setBusy] = useState(false)
  const toast = useToast()
  const save = async () => {
    const title = String(draft.title || '').trim()
    if (!title) { toast('请填写职位名称', 'error'); return }
    setBusy(true)
    try {
      const data = { ...draft, title, client: { entity: 'client', id: client.id, label: client.title } }
      const created = await api.call('entities/create', { type: 'job', title, data })
      if (onCreated) await onCreated(created)
      onClose()
    } catch (error) { toast(String(error.message || error), 'error') } finally { setBusy(false) }
  }
  return h(Modal, {
    title: '新建职位', onClose, width: 720,
    footer: [h(Btn, { key: 'c', onClick: onClose }, t('common.cancel')), h(Btn, { key: 's', variant: 'primary', onClick: save, disabled: busy }, '创建职位')],
  }, h('div', { className: 'hs-col', style: { gap: 8 } },
    h('div', { className: 'hs-small hs-muted' }, `客户：${client.title}`),
    h('div', { className: 'hs-grid', style: { gridTemplateColumns: '1fr 1fr' } },
      fields.map((field) => h('div', { key: field.id, className: 'hs-field' },
        h('label', null, `${field.label}${field.required ? ' *' : ''}`),
        h(FieldEditor, { field, value: draft[field.id], onChange: (value) => setDraft((prev) => ({ ...prev, [field.id]: value })), rules, api, t }),
      )),
    ),
  ))
}

const COMPANY_JOB_STATUS_ORDER = { '开放': 0, '暂停': 1, '已关闭': 2 }
const COMPANY_JOB_URGENCY_ORDER = { '高': 0, '中': 1, '低': 2 }

function CompanyJobsTab({ api, t, rules, entity, jobs, onOpen, onChanged }) {
  const [filter, setFilter] = useState('all')
  const [createOpen, setCreateOpen] = useState(false)
  const normalized = (jobs || []).map((job) => {
    const data = job.data || {}
    return { ...job, data, status: data.status || '未设置', urgency: data.urgency || '' }
  })
  const statuses = Array.from(new Set([...normalized.map((job) => job.status)]))
  const filterOptions = [{ value: 'all', label: '全部' }, ...['开放', '暂停', '已关闭', ...statuses.filter((status) => !['开放', '暂停', '已关闭'].includes(status))].map((status) => ({ value: status, label: status }))]
  const countFor = (value) => value === 'all' ? normalized.length : normalized.filter((job) => job.status === value).length
  const visible = normalized.filter((job) => filter === 'all' || job.status === filter).slice().sort((left, right) => {
    const statusOrder = (COMPANY_JOB_STATUS_ORDER[left.status] ?? 9) - (COMPANY_JOB_STATUS_ORDER[right.status] ?? 9)
    if (statusOrder) return statusOrder
    const urgencyOrder = (COMPANY_JOB_URGENCY_ORDER[left.urgency] ?? 9) - (COMPANY_JOB_URGENCY_ORDER[right.urgency] ?? 9)
    if (urgencyOrder) return urgencyOrder
    return String(right.updated_at || '').localeCompare(String(left.updated_at || ''))
  })
  const baseText = (data) => valueLabel(data.base_location)
  const openCreate = () => setCreateOpen(true)
  return h('div', { className: 'hs-company-jobs' },
    h('div', { className: 'hs-company-jobs-head' },
      h('div', { className: 'hs-company-jobs-title' }, '职位', h('span', { className: 'hs-company-jobs-count' }, normalized.length)),
      h('span', { className: 'hs-spacer' }),
      h('div', { className: 'hs-company-jobs-filters' }, filterOptions.map((option) => h('button', {
        key: option.value, type: 'button', className: cls('hs-company-jobs-filter', filter === option.value && 'is-active'), onClick: () => setFilter(option.value),
      }, option.label, h('span', { className: 'hs-company-jobs-filter-count' }, countFor(option.value))))),
      h(Btn, { size: 'small', variant: 'primary', icon: 'plus', onClick: openCreate }, '新建职位'),
    ),
    normalized.length === 0
      ? h('div', { className: 'hs-company-jobs-empty' }, h('div', { className: 'hs-company-jobs-empty-title' }, '还没有职位'), h('div', { className: 'hs-small hs-muted' }, '新建一个职位，开始招聘'), h(Btn, { size: 'small', variant: 'primary', icon: 'plus', onClick: openCreate }, '新建职位'))
      : visible.length === 0
        ? h('div', { className: 'hs-company-jobs-empty' }, '该状态下暂无职位')
        : h('div', { className: 'hs-company-jobs-list' }, visible.map((job) => h('article', {
            key: job.id, className: 'hs-company-job-row', role: 'button', tabIndex: 0,
            onClick: () => onOpen({ name: 'detail', type: 'job', id: job.id }),
            onKeyDown: (event) => { if (event.key === 'Enter' || event.key === ' ') onOpen({ name: 'detail', type: 'job', id: job.id }) },
          },
            h('div', { className: 'hs-company-job-main' },
              h('div', { className: 'hs-company-job-title-line' },
                h('h4', null, job.title || '未命名职位'),
                h('span', { className: `hs-company-job-status is-${job.status === '开放' ? 'open' : job.status === '暂停' ? 'paused' : job.status === '已关闭' ? 'closed' : 'other'}` }, job.status),
                job.urgency ? h('span', { className: `hs-company-job-urgency is-${job.urgency}` }, `紧急度 ${job.urgency}`) : null,
              ),
              h('div', { className: 'hs-company-job-meta' },
                baseText(job.data) ? h('span', null, `base地点：${baseText(job.data)}`) : null,
                job.data.domain ? h(DomainPill, { taxonomy: rules.taxonomy, value: job.data.domain }) : null,
                Array.isArray(job.data.tags) && job.data.tags.length ? h(TaxonomyPills, { taxonomy: rules.taxonomy, value: job.data.tags, showDomain: false, primaryDomain: job.data.domain, max: 3 }) : null,
              ),
            ),
            h('div', { className: 'hs-company-job-progress' },
              h('span', null, h('strong', null, job.sourcing_count || 0), ' 寻访'),
              h('span', null, h('strong', null, job.pipeline_count || 0), ' 流程'),
              job.interview_count ? h('span', null, h('strong', null, job.interview_count), ' 面试') : null,
              job.offer_count ? h('span', null, h('strong', null, job.offer_count), ' Offer') : null,
            ),
            h('div', { className: 'hs-company-job-updated' }, `更新 ${formatDate(job.updated_at)}`),
            h(Icon, { name: 'chevronRight', size: 14 }),
          ))),
    createOpen ? h(CreateCompanyJobModal, { api, t, rules, client: entity, onClose: () => setCreateOpen(false), onCreated: async (created) => {
      await onChanged()
      if (created && created.id) onOpen({ name: 'detail', type: 'job', id: created.id })
    } }) : null,
  )
}

function CompanyDetail({ api, t, rules, settings, route, onBack, onOpen, onChanged, companionOpen }) {
  const detail = useDetail(api, 'client', route.id)
  const [editing, setEditing] = useState(false)
  const [merging, setMerging] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [headerEditor, setHeaderEditor] = useState(false)
  const [actionsMenu, setActionsMenu] = useState(null)
  const [tab, setTab] = useState('archive')
  const [asideTab, setAsideTab] = useState('notes')
  const [asideOpen, setAsideOpen] = useState(true)
  const [asideWidth, setAsideWidth] = useState(() => {
    try {
      if (typeof window === 'undefined') return 320
      const value = Number(window.localStorage.getItem('hiresynapse.companyAsideWidth'))
      return Number.isFinite(value) && value >= 260 && value <= 640 ? value : 320
    } catch {
      return 320
    }
  })
  const toast = useToast()
  if (detail.loading && !detail.data) return h('div', { className: 'hs-page' }, h(Spinner, null))
  if (detail.error && !detail.data) return h('div', { className: 'hs-page' }, h('div', { className: 'hs-error' }, detail.error), h(Btn, { onClick: detail.reload }, t('app.retry')))
  const entity = detail.data.entity
  const fields = currentFields(rules, 'client', detail.data.fields)
  const data = entity.data || {}
  const jobs = (detail.data.related && detail.data.related.jobs) || []
  const subtitle = subtitleText('client', fields, data, rules, (rules.headerFields && rules.headerFields.client) || [])
  const wiki = detail.data.wiki || { sections: [], revisions: [] }
  const intel = detail.data.intel || []
  const cooperation = detail.data.cooperation || { content: '', updated_at: null }
  const startResize = (event) => {
    event.preventDefault()
    const startX = event.clientX
    const startWidth = asideWidth
    let width = startWidth
    const onMove = (moveEvent) => {
      width = Math.max(260, Math.min(640, startWidth + (startX - moveEvent.clientX)))
      setAsideWidth(width)
    }
    const onUp = () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
      try { window.localStorage.setItem('hiresynapse.companyAsideWidth', String(width)) } catch {}
    }
    document.body.style.cursor = 'col-resize'
    document.body.style.userSelect = 'none'
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
  }
  const toggleArchive = async () => {
    try {
      const archived = Boolean(entity.archived_at)
      if (archived) await api.call('archive/restore', { kind: entity.type, id: entity.id })
      else await api.call('archive/entity', { id: entity.id })
      setActionsMenu(null)
      await detail.reload()
      await onChanged()
      toast(archived ? '已恢复归档' : '已归档')
    } catch (error) { toast(String(error.message || error), 'error') }
  }
  const actionDefs = {
    edit: { id: 'edit', icon: 'edit', label: t('detail.edit'), run: () => setEditing(true) },
    headerFields: { id: 'headerFields', icon: 'columns', label: t('detail.titleFields'), run: () => setHeaderEditor(true) },
    merge: { id: 'merge', icon: 'merge', label: t('detail.merge'), run: () => setMerging(true) },
    delete: { id: 'delete', icon: 'trash', label: t('detail.delete'), run: () => setConfirmDelete(true) },
  }
  const menuActions = [
    actionDefs.edit,
    actionDefs.headerFields,
    actionDefs.merge,
    { id: 'archive', icon: 'folder', label: entity.archived_at ? '恢复归档' : '归档', run: toggleArchive },
    actionDefs.delete,
  ].filter((action) => action && action.label)
  const headerFieldIds = (rules.headerFields && rules.headerFields.client) || ['industry', 'relationship', 'headquarters']
  const headerFields = headerFieldIds.map((id) => fields.find((field) => field.id === id)).filter(Boolean)
  const chips = [
    ...headerFields.map((field) => {
      const value = data[field.id]
      if (!profileHasValue(value)) return null
      let display = null
      if (field.type === 'taxonomy_domain') display = h(DomainPill, { taxonomy: rules.taxonomy, value })
      else if (field.type === 'taxonomy') display = h(TaxonomyPills, { taxonomy: rules.taxonomy, value: Array.isArray(value) ? value : [], showDomain: false, primaryDomain: data.domain, max: 3 })
      else display = h(Chip, null, formatFieldValue(field, value))
      return h(InlineHeaderField, {
        key: field.id, api, t, entity, field, rules, value,
        onChanged: async () => { await detail.reload(); onChanged() },
      }, display)
    }).filter(Boolean),
  ].filter(Boolean)
  return h(
    'div',
    { className: 'hs-page hs-talent-page hs-company-page' },
    h(
      'div',
      { className: 'hs-page-head' },
      h(
        'div',
        { style: { minWidth: 0, flex: 1 } },
        h('div', { className: 'hs-crumb' },
          h('button', { type: 'button', className: 'hs-crumb-back', onClick: onBack }, h(Icon, { name: 'arrowLeft', size: 13 }), h('span', null, t('nav.client'))),
          h('span', { className: 'hs-spacer' }),
          h(IconBtn, { name: 'more', label: t('detail.moreActions'), onClick: (event) => setActionsMenu(event.currentTarget) }),
          h(IconBtn, { name: 'close', label: '关闭', onClick: onBack }),
        ),
        h('h2', { className: 'hs-crumb-current', style: { marginTop: 6 } }, entity.title),
        subtitle ? h('div', { className: 'hs-sub', style: { marginTop: 4 } }, subtitle) : null,
        chips.length ? h('div', { className: 'hs-header-facts' }, chips) : null,
        recordTimesEnabled(settings) ? h(RecordTimestamps, { t, createdAt: entity.created_at, updatedAt: entity.updated_at }) : null,
      ),
    ),
    detail.error ? h('div', { className: 'hs-error', style: { marginBottom: 10 } }, detail.error) : null,
    h(
      'div',
      { className: 'hs-detail hs-talent-detail', style: { marginTop: 20 } },
      h(
        'div',
        { className: 'hs-detail-main' },
        h(
          'div',
          { className: 'hs-tabs', role: 'tablist' },
          [
            { id: 'archive', label: t('profile.archive') },
            { id: 'org', label: '组织架构' },
            { id: 'intel', label: t('company.intel') },
            { id: 'cooperation', label: t('company.cooperation') },
            { id: 'jobs', label: '职位' },
            { id: 'log', label: t('detail.log') },
            { id: 'attachments', label: t('detail.attachments') },
          ].map((entry) => h('button', { key: entry.id, type: 'button', role: 'tab', 'aria-selected': tab === entry.id, className: cls('hs-tab', tab === entry.id && 'is-active'), onClick: () => setTab(entry.id) }, entry.label)),
        ),
        tab === 'archive'
          ? h(CompanyWikiTab, { api, t, entity, wiki, reviews: detail.data.wikiReviews || [], timeline: detail.data.timeline || [], offices: detail.data.offices || [], archiveHistory: detail.data.archiveHistory || [], onChanged: detail.reload })
          : tab === 'org'
            ? h(CompanyOrgTab, { api, t, entity, org: detail.data.org || { nodes: [], members: [], edges: [] }, onOpen, onChanged: detail.reload })
            : tab === 'intel'
            ? h(CompanyIntelTab, { api, t, entity, intel, onChanged: detail.reload })
            : tab === 'cooperation'
              ? h(CompanyCooperationTab, { api, t, entity, cooperation, onChanged: detail.reload })
              : tab === 'jobs'
                ? h(CompanyJobsTab, { api, t, rules, entity, jobs, onOpen, onChanged: async () => { await detail.reload(); await onChanged() } })
                : tab === 'log'
                  ? h(EntityActivityTimeline, { api, t, entityId: entity.id, fields, version: entity.updated_at })
                  : tab === 'attachments'
                    ? h(FilesSection, { api, t, detail: detail.data, onChanged: detail.reload })
                    : null,
      ),
      tab !== 'org' && asideOpen
        ? h('div', { className: 'hs-detail-resizer', role: 'separator', 'aria-orientation': 'vertical', title: t('detail.resizeAside'), onMouseDown: startResize, onDoubleClick: () => setAsideWidth(320) })
        : null,
      tab === 'org'
        ? null
        : asideOpen
        ? h(
            'div',
            { className: 'hs-detail-aside', style: { '--hs-aside-width': `${asideWidth}px` } },
            h(
              'div',
              { className: 'hs-detail-aside-head hs-aside-tabs' },
              h('button', { type: 'button', className: cls('hs-aside-tab', asideTab === 'notes' && 'is-active'), onClick: () => setAsideTab('notes') }, t('detail.notesTab')),
              h('button', { type: 'button', className: cls('hs-aside-tab', asideTab === 'skill' && 'is-active'), onClick: () => setAsideTab('skill') }, t('detail.skill')),
              h('button', { type: 'button', className: cls('hs-aside-tab', asideTab === 'import' && 'is-active'), onClick: () => setAsideTab('import') }, '导入'),
              h('span', { className: 'hs-spacer' }),
              h(IconBtn, { name: 'panelLeft', label: t('detail.collapseAside'), onClick: () => setAsideOpen(false) }),
            ),
            asideTab === 'notes'
              ? h(NotesPanel, { key: `notes-${entity.id}`, api, t, hideTitle: true, unified: true, scopeType: 'entity', scopeId: entity.id, notes: detail.data.notes, onChanged: detail.reload })
              : asideTab === 'import'
                ? h(ImportPanel, { api, t, rules, embedded: true, targetType: 'client', targetId: entity.id, targetTitle: entity.title, onClose: () => setAsideTab('notes'), onApplied: async () => { await detail.reload(); onChanged() } })
                : h(SkillPanel, { api, t, entity, rules, onChanged: detail.reload, wikiMode: true }),
          )
        : h('div', { className: 'hs-detail-rail' }, h(IconBtn, { name: 'panelLeft', label: t('detail.expandAside'), onClick: () => setAsideOpen(true) })),
    ),
    headerEditor ? h(HeaderFieldsModal, { api, t, type: 'client', rules, fields, onClose: () => setHeaderEditor(false), onSaved: () => onChanged() }) : null,
    editing ? h(EditFieldsModal, { api, t, entity, fields, rules, onClose: () => setEditing(false), onSaved: () => { detail.reload(); onChanged() } }) : null,
    merging ? h(MergeModal, { api, t, type: 'client', currentId: entity.id, currentTitle: entity.title, onClose: () => setMerging(false), onMerged: (target) => { onChanged(); onOpen({ name: 'detail', type: 'client', id: target.id }) } }) : null,
    confirmDelete ? h(DeleteEntityModal, { api, t, entity, onClose: () => setConfirmDelete(false), onDeleted: async () => { await onChanged(); onBack() } }) : null,
    actionsMenu
      ? h(Popover, { anchor: actionsMenu, onClose: () => setActionsMenu(null), width: 220 },
          h('h4', null, t('detail.moreActions')),
          menuActions.map((action) => h('button', { key: action.id, type: 'button', className: cls('hs-menu-item', action.id === 'delete' && 'is-danger'), onClick: () => { setActionsMenu(null); action.run() } }, h(Icon, { name: action.icon, size: 15 }), h('span', null, action.label))),
        )
      : null,
  )
}

function stageLabelOf(stages, stage) {
  const found = (stages || []).find((entry) => entry.id === stage || entry.label === stage)
  return found ? found.label || found.id : stage
}

function PipelineFieldsModal({ api, t, rules, pipeline, onClose, onSaved }) {
  const controlledFields = new Set(['stage', 'substage', 'ball', 'status', 'close_reason', 'archived_at', 'next_action_at', 'first_contact_at', 'recommended_at', 'interview_at', 'offer_at', 'onboard_at', 'round', 'fail_reason'])
  const fields = (rules.fields.pipeline || []).filter((field) => !controlledFields.has(field.id) && !field.hidden)
  const [draft, setDraft] = useState(() => ({ ...(pipeline.data || {}) }))
  const [busy, setBusy] = useState(false)
  const toast = useToast()
  const save = async () => {
    setBusy(true)
    try {
      await api.call('pipelines/update', { id: pipeline.id, data: draft })
      onSaved()
      onClose()
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setBusy(false)
    }
  }
  return h(
    Modal,
    {
      title: t('detail.edit'),
      onClose,
      width: 640,
      footer: [h(Btn, { key: 'c', onClick: onClose }, t('detail.cancel')), h(Btn, { key: 's', variant: 'primary', onClick: save, disabled: busy }, t('detail.save'))],
    },
    h(
      'div',
      { className: 'hs-grid', style: { gridTemplateColumns: '1fr 1fr' } },
      fields.map((field) =>
        h(
          'div',
          { key: field.id, className: 'hs-field' },
          h('label', null, field.label),
          h(FieldEditor, {
            field,
            value: draft[field.id],
            onChange: (value) => setDraft((prev) => ({ ...prev, [field.id]: value })),
            rules,
            api,
            t,
          }),
        ),
      ),
    ),
  )
}

function PipelineDetail({ api, t, rules, settings, route, onBack, onOpen, onChanged }) {
  const detail = useDetail(api, 'pipeline', route.id)
  const [tab, setTab] = useState('timeline')
  const [checklistDraft, setChecklistDraft] = useState('')
  const [asideTab, setAsideTab] = useState('notes')
  const [asideOpen, setAsideOpen] = useState(true)
  const [asideWidth, setAsideWidth] = useState(() => {
    try { const value = Number(window.localStorage.getItem('hiresynapse.pipelineAsideWidth')); return Number.isFinite(value) && value >= 260 && value <= 640 ? value : 320 } catch { return 320 }
  })
  const [editing, setEditing] = useState(false)
  const [creating, setCreating] = useState(false)
  const [archiveOpen, setArchiveOpen] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [actionsMenu, setActionsMenu] = useState(null)
  const [progressDialog, setProgressDialog] = useState(null)
  const [eventEditor, setEventEditor] = useState(null)
  const [confirmEvent, setConfirmEvent] = useState(null)
  const [reportOpen, setReportOpen] = useState(false)
  const [refDialog, setRefDialog] = useState(false)
  const [scheduleOpen, setScheduleOpen] = useState(false)
  const [reminderListOpen, setReminderListOpen] = useState(false)
  const [stageAnchor, setStageAnchor] = useState(null)
  const [archiveReason, setArchiveReason] = useState('不合适')
  const [archiveDate, setArchiveDate] = useState(new Date().toISOString().slice(0, 10))
  const toast = useToast()
  if (detail.loading && !detail.data) return h('div', { className: 'hs-page' }, h(Spinner, null))
  if (detail.error && !detail.data) return h('div', { className: 'hs-page' }, h('div', { className: 'hs-error' }, detail.error), h(Btn, { onClick: detail.reload }, t('app.retry')))
  const { pipeline, talent, job, client, notes, outputs, events } = detail.data
  const stages = detail.data.stages || rules.stages || []
  const stageMap = new Map(stages.map((stage) => [stage.id, stage]))
  const data = pipeline.data || {}
  const talentData = (talent && talent.data) || {}
  const currentStage = stageMap.get(pipeline.stage) || {}
  const substages = Array.isArray(currentStage.substages) ? currentStage.substages : []
  const archived = pipeline.status === 'archived'
  const refresh = async () => { await detail.reload(); onChanged && onChanged() }
  const update = async (patch) => {
    try { await api.call('pipelines/update', { id: pipeline.id, data: patch }); await refresh() } catch (error) { toast(String(error.message || error), 'error') }
  }
  const move = async (stage) => {
    try { await api.call('pipelines/move', { id: pipeline.id, stage }); await refresh() } catch (error) { toast(String(error.message || error), 'error') }
  }
  const unarchive = async () => {
    try { await api.call('pipelines/unarchive', { id: pipeline.id }); await refresh(); toast('流程已恢复') } catch (error) { toast(String(error.message || error), 'error') }
  }
  const generateReport = async () => {
    try { await api.call('pipelines/report/generate', { pipelineId: pipeline.id, talentId: pipeline.talent_id, jobId: pipeline.job_id }); await refresh(); toast('推荐报告已生成') } catch (error) { toast(String(error.message || error), 'error') }
  }
  const archive = async () => {
    try { await api.call('pipelines/archive', { id: pipeline.id, closeReason: archiveReason, archivedAt: archiveDate }); setArchiveOpen(false); await refresh() } catch (error) { toast(String(error.message || error), 'error') }
  }
  const remove = async () => {
    try { await api.call('pipelines/delete', { id: pipeline.id }); setConfirmDelete(false); await onChanged(); onBack() } catch (error) { toast(String(error.message || error), 'error') }
  }
  const fact = (label, value) => value ? h('div', { className: 'hs-kv' }, h('span', { className: 'k' }, label), h('span', { className: 'v' }, value)) : null
  const fieldValue = (key, fallback = '—') => {
    const field = (rules.fields.pipeline || []).find((entry) => entry.id === key)
    return field ? formatFieldValue(field, data[key]) || fallback : data[key] || fallback
  }
  const negCard = (title, key) => h('article', { className: 'hs-card', style: { padding: 16 } },
    h('div', { className: 'hs-row', style: { marginBottom: 8 } }, h('h3', { style: { margin: 0 } }, title), h('span', { className: 'hs-spacer' }), h(IconBtn, { name: 'edit', size: 13, label: t('detail.edit'), onClick: () => setEditing(true) })),
    data[key] ? h('div', { className: 'hs-prose' }, renderMarkdown(String(data[key]))) : h('div', { className: 'hs-empty-small' }, '暂无内容，点击编辑补充'),
  )
  const stayDays = Math.max(0, Math.floor((Date.now() - Date.parse(data.stage_since || pipeline.updated_at || '')) / 86400000))
  const threshold = pipelineStageThreshold(rules, pipeline.stage)
  const pendingReminders = (detail.data.reminders || []).filter((item) => item.status === 'pending').slice().sort((a, b) => new Date(a.due_at).getTime() - new Date(b.due_at).getTime())
  const nextReminder = pendingReminders[0] || null
  const stageOverdue = (data.ball === '等客户反馈' && stayDays >= threshold) || stayDays > threshold
  const reminderOverdue = pendingReminders.some((item) => new Date(item.due_at).getTime() < Date.now())
  const overdue = stageOverdue || reminderOverdue
  const stageIndex = Math.max(0, stages.findIndex((stage) => stage.id === pipeline.stage))
  const stageEvents = (events || []).filter((event) => event.kind === 'stage' && event.to_stage)
  const legacyStageDates = { recommended: 'recommended_at', interview: 'interview_at', offer: 'offer_at', onboarding: 'onboard_at' }
  const eventMetaOf = (event) => {
    let meta = event.meta
    if (typeof meta === 'string') { try { meta = JSON.parse(meta) } catch { meta = null } }
    return meta && typeof meta === 'object' ? meta : null
  }
  const isSubstageEntry = (event, stageId) => {
    if (event.kind !== 'state') return false
    const meta = eventMetaOf(event)
    return Boolean(meta && meta.after && meta.after.stage === stageId && meta.before && meta.after.substage !== meta.before.substage)
  }
  const stageActual = (stage) => {
    const list = [...(events || [])].filter((event) => (event.kind === 'stage' && event.to_stage === stage.id) || isSubstageEntry(event, stage.id))
      .sort((a, b) => new Date(timeOf(a)).getTime() - new Date(timeOf(b)).getTime())
    if (list.length) return timeOf(list[list.length - 1])
    if (stage.id === pipeline.stage) return data.stage_since || null
    const field = legacyStageDates[stage.id]
    return field && data[field] ? data[field] : null
  }
  const stagePlan = (stage) => {
    const keys = { interview: ['interview'], offer: ['offer'], onboarding: ['onboarding'] }
    return pendingReminders.find((item) => (keys[stage.id] || []).includes(item.kind)) || null
  }
  const shortMoment = (value, withTime = false) => {
    if (!value) return ''
    const date = new Date(value)
    if (Number.isNaN(date.getTime())) return ''
    const pad = (number) => String(number).padStart(2, '0')
    return `${pad(date.getMonth() + 1)}-${pad(date.getDate())}${withTime ? ` ${pad(date.getHours())}:${pad(date.getMinutes())}` : ''}`
  }
  const ballTone = data.ball === '等客户反馈' ? 'client' : data.ball === '等人选' ? 'candidate' : 'me'
  const ballOptions = [['待我动作', 'me'], ['等客户反馈', 'client'], ['等人选', 'candidate']]
  const tags = Array.isArray(talentData.tags) ? talentData.tags.slice(0, 3) : []
  const jobData = (job && job.data) || {}
  const clientData = (client && client.data) || {}
  const checklist = Array.isArray(data.checklist) ? data.checklist : []
  const textOf = (value) => typeof value === 'object' && value !== null ? (value.label || value.name || '') : String(value || '')
  const addChecklist = () => {
    const text = checklistDraft.trim()
    if (!text) return
    void update({ checklist: [...checklist, { id: `check-${Date.now()}`, text, done: false }] })
    setChecklistDraft('')
  }
  const toggleChecklist = (item) => {
    void update({ checklist: checklist.map((entry) => entry.id === item.id ? { ...entry, done: !entry.done } : entry) })
  }
  const kpi = (label, value, sub, tone) => h('div', { className: 'hs-pipe-kpi' },
    h('div', { className: 'hs-pipe-kpi-k' }, label),
    h('div', { className: cls('hs-pipe-kpi-v', tone && `is-${tone}`) }, value),
    sub ? h('div', { className: 'hs-pipe-kpi-s' }, sub) : null,
  )
  const overview = h('div', { className: 'hs-col', style: { gap: 10 } },
    h('div', { className: 'hs-pipe-kpi-grid' },
      kpi('下次关键节点', nextReminder ? formatDateTime(nextReminder.due_at) : '待定', nextReminder ? nextReminder.title : '尚未设置提醒', (nextReminder && new Date(nextReminder.due_at).getTime() < Date.now()) ? 'danger' : ''),
      kpi('当前阶段 / 停留', `${stageLabelOf(stages, pipeline.stage)} · ${stayDays}天`, data.substage || data.ball || '待我动作', overdue ? 'danger' : 'accent'),
      kpi('薪资 vs 预算', textOf(talentData.salary_expected) || '待确认', [textOf(talentData.salary_current) && `当前 ${textOf(talentData.salary_current)}`, jobData.salary_min || jobData.salary_max ? `预算 ${jobData.salary_min || '?'}–${jobData.salary_max || '?'}` : ''].filter(Boolean).join(' · '), ''),
      kpi('到岗周期 / 状态', textOf(talentData.availability) || '待确认', textOf(talentData.status) || '', ''),
    ),
    (detail.data.parallel || []).length ? h('div', { className: 'hs-pipe-alert is-warn' },
      h('span', null, h('strong', null, '并行推进提醒：'), `该人选同时在 ${detail.data.parallel.length} 个流程中推进，注意节奏对齐。`),
      h(Btn, { size: 'small', onClick: () => setTab('parallel') }, '查看并行流程'),
    ) : null,
    overdue ? h('div', { className: 'hs-pipe-alert is-danger' },
      h('span', null, h('strong', null, '超期提醒：'), stageOverdue ? `当前阶段已停留 ${stayDays} 天，${data.ball || '待我动作'}，建议尽快推进。` : `有 ${pendingReminders.filter((item) => new Date(item.due_at).getTime() < Date.now()).length} 条提醒已到期。`),
      h('span', { className: 'hs-pipe-alert-meta' }, nextReminder ? `下次提醒 ${formatDateTime(nextReminder.due_at)}` : ''),
    ) : null,
    h('article', { className: 'hs-card hs-pipeline-reminders' },
      h('div', { className: 'hs-pipe-sec-head' }, h('h3', null, '提醒事项'), h('span', { className: 'hs-tiny hs-muted' }, `${pendingReminders.length} 条待处理`), h('span', { className: 'hs-spacer' }), h(Btn, { size: 'small', icon: 'plus', onClick: () => setProgressDialog({ mode: 'reminder' }) }, '添加提醒')),
      pendingReminders.length ? h('div', { className: 'hs-pipeline-reminder-list' }, pendingReminders.map((item) => h('div', { key: item.id, className: cls('hs-pipeline-reminder-row', new Date(item.due_at).getTime() < Date.now() && 'is-overdue') },
        h('button', { type: 'button', className: 'hs-pipeline-reminder-main', onClick: () => setProgressDialog({ mode: 'reminder', reminder: item }) }, h('span', { className: 'hs-reminder-time' }, formatDateTime(item.due_at)), h('strong', null, item.title), item.note ? h('span', { className: 'hs-small hs-muted' }, item.note) : null),
        h('div', { className: 'hs-row', style: { gap: 4 } }, h(Btn, { size: 'small', onClick: async () => { try { await api.call('pipelines/reminder/status', { id: item.id, status: 'done' }); notifyRemindersChanged(); await refresh() } catch (error) { toast(String(error.message || error), 'error') } } }, '完成'), h(Btn, { size: 'small', onClick: async () => { try { const next = new Date(Math.max(Date.now(), new Date(item.due_at).getTime()) + 86400000).toISOString(); await api.call('pipelines/reminder/status', { id: item.id, status: 'snoozed', until: next }); notifyRemindersChanged(); await refresh() } catch (error) { toast(String(error.message || error), 'error') } } }, '延后 1 天')),
      ))) : h('div', { className: 'hs-small hs-muted' }, '暂无提醒，点击右上角设置下次跟进时间。'),
    ),
    h('div', { className: 'hs-pipe-two' },
      h('article', { className: 'hs-card', style: { padding: 14 } },
        h('div', { className: 'hs-pipe-sec-head' }, h('h3', null, '岗位要求 vs 候选人匹配')),
        h('div', { className: 'hs-small', style: { lineHeight: 1.7 } },
          h('div', null, h('strong', null, '核心要求：'), textOf(jobData.requirements) || textOf(jobData.responsibilities) || '暂无岗位要求'),
          h('div', { style: { marginTop: 6 } }, h('strong', null, '人选亮点：'), textOf(talentData.note) || textOf(talentData.summary) || '可结合人才档案补充'),
        ),
        h('div', { className: 'hs-row hs-wrap', style: { gap: 4, marginTop: 8 } },
          talentData.domain ? h(DomainPill, { taxonomy: rules && rules.taxonomy, value: talentData.domain }) : null,
          tags.length ? h(TaxonomyPills, { taxonomy: rules && rules.taxonomy, value: tags, showDomain: false, primaryDomain: talentData.domain, max: 3 }) : null,
        ),
      ),
      h('article', { className: 'hs-card', style: { padding: 14 } },
        h('div', { className: 'hs-pipe-sec-head' }, h('h3', null, '客户信息'), client ? h(Btn, { size: 'small', variant: 'ghost', onClick: () => onOpen({ name: 'detail', type: 'client', id: client.id }) }, '完整档案') : null),
        h('div', { className: 'hs-small', style: { lineHeight: 1.7 } },
          h('div', null, h('strong', null, '公司：'), client?.title || '—'),
          h('div', { style: { marginTop: 4 } }, h('strong', null, '行业 / 规模：'), [textOf(clientData.industry), textOf(clientData.scale)].filter(Boolean).join(' · ') || '—'),
          h('div', { style: { marginTop: 4 } }, h('strong', null, '合作信息：'), textOf(clientData.cooperation) || textOf(clientData.note) || '可到公司档案补充'),
        ),
      ),
    ),
    h('div', { className: 'hs-pipe-two' },
      h('article', { className: 'hs-card', style: { padding: 14 } },
        h('div', { className: 'hs-pipe-sec-head' }, h('h3', null, '下一步推进清单')),
        checklist.length ? checklist.map((item) => h('label', { key: item.id, className: 'hs-row', style: { gap: 6, padding: '5px 0', textDecoration: item.done ? 'line-through' : 'none', opacity: item.done ? .55 : 1 } },
          h('input', { type: 'checkbox', checked: Boolean(item.done), onChange: () => toggleChecklist(item) }),
          h('span', { className: 'hs-small' }, item.text),
        )) : h('div', { className: 'hs-small hs-muted' }, '暂无待办事项'),
        h('div', { className: 'hs-row', style: { gap: 5, marginTop: 7 } }, h(Input, { value: checklistDraft, onChange: setChecklistDraft, placeholder: '添加下一步动作' }), h(Btn, { size: 'small', icon: 'plus', onClick: addChecklist }, '添加')),
      ),
      h('article', { className: 'hs-card', style: { padding: 14 } },
        h('div', { className: 'hs-pipe-sec-head' }, h('h3', null, '最近沟通结论'), h('span', { className: 'hs-tiny hs-muted' }, '来自右侧备注')),
        (notes || []).slice(0, 2).length ? notes.slice(0, 2).map((note) => h('div', { key: note.id, className: 'hs-pipe-conclusion' }, h('div', { className: 'hs-tiny hs-muted' }, formatDateTime(note.created_at)), h('div', { className: 'hs-small', style: { marginTop: 2 } }, note.body))) : h('div', { className: 'hs-small hs-muted' }, '还没有沟通记录'),
      ),
    ),
  )
  const referenceKeys = Array.isArray(data.ref_fields) ? data.ref_fields : ((rules.pipelines && rules.pipelines.referenceFields) || [])
  const referenceSources = { talent, job, client }
  const sourceLabels = { talent: '人选', job: '职位', client: '公司' }
  const referenceItems = referenceKeys.map((key) => {
    const [source, fieldId] = String(key).split('.')
    const sourceEntity = referenceSources[source]
    const field = ((rules.fields && rules.fields[source]) || []).find((entry) => entry.id === fieldId)
    if (!sourceEntity || !field) return null
    const raw = sourceEntity.data ? sourceEntity.data[fieldId] : undefined
    const value = formatFieldValue(field, raw)
    if (!value) return null
    return { key, source, label: field.label || fieldId, value, entity: sourceEntity }
  }).filter(Boolean)
  const timeOf = (event) => event.occurred_at || event.at
  const sortedEvents = [...(events || [])].sort((a, b) => new Date(timeOf(b)).getTime() - new Date(timeOf(a)).getTime())
  const dayKey = (value) => { const date = new Date(value); return Number.isNaN(date.getTime()) ? String(value).slice(0, 10) : `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}` }
  const dayLabel = (value) => {
    const date = new Date(value), today = new Date()
    const same = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
    if (same(date, today)) return '今天'
    const yesterday = new Date(today); yesterday.setDate(yesterday.getDate() - 1)
    if (same(date, yesterday)) return '昨天'
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
  }
  const isStageTimelineEvent = (event) => event.kind === 'stage' || (event.kind === 'state' && String(event.title || '').includes('子阶段'))
  const timelineEvents = sortedEvents.filter(isStageTimelineEvent)
  const eventGroups = []
  for (const event of timelineEvents) {
    const key = dayKey(timeOf(event))
    let group = eventGroups[eventGroups.length - 1]
    if (!group || group.key !== key) { group = { key, label: dayLabel(timeOf(event)), items: [] }; eventGroups.push(group) }
    group.items.push(event)
  }
  const eventTitle = (event) => event.title || (event.kind === 'stage' || event.kind === 'state' ? stageLabelOf(stages, event.to_stage || event.from_stage || '') : '') || PIPELINE_EVENT_LABELS[event.kind] || '进展'
  const eventTime = (event) => { const d = new Date(timeOf(event)); return Number.isNaN(d.getTime()) ? '' : `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}` }
  const currentStageLabel = `${currentStage.label || stageLabelOf(stages, pipeline.stage)}${data.substage ? ` · ${data.substage}` : ''}`
  const currentStageAt = stageActual(currentStage)
  const tabItems = [['timeline', '流程动态'], ['report', t('pipelines.report')], ['parallel', t('pipelines.parallel')], ['log', t('detail.log')]]
  const quickActions = [['contact', '记沟通', { mode: 'event', presetKind: 'contact' }], ['recommend', '推荐', { mode: 'event', presetKind: 'recommend', autoStage: 'recommended' }], ['interviewPlan', '安排面试', { mode: 'interviewPlan' }], ['feedback', '记反馈', { mode: 'event', presetKind: 'feedback' }], ['offer', 'Offer', { mode: 'event', presetKind: 'offer', autoStage: 'offer' }], ['onboarding', '入职', { mode: 'event', presetKind: 'onboarding', autoStage: 'onboarding' }]]

  const createdAt = new Date(pipeline.created_at || data.stage_since || Date.now()).getTime()
  const endedAt = archived && data.archived_at ? new Date(data.archived_at).getTime() : Date.now()
  const ballColors = { '待我动作': '#e11d48', '等人选': '#f59e0b', '等客户反馈': '#2563eb' }
  const ballShort = { '待我动作': '待我', '等人选': '待人选', '等客户反馈': '待客户' }
  const ballMoves = [...(events || [])].filter((event) => event.kind === 'state').map((event) => {
    let meta = event.meta
    if (typeof meta === 'string') { try { meta = JSON.parse(meta) } catch { meta = null } }
    const beforeBall = meta && meta.before && meta.before.ball
    const afterBall = meta && meta.after && meta.after.ball
    return beforeBall && afterBall && beforeBall !== afterBall ? { at: new Date(timeOf(event)).getTime(), before: beforeBall, after: afterBall } : null
  }).filter(Boolean).filter((event) => Number.isFinite(event.at)).sort((a, b) => a.at - b.at)
  let ballCursor = createdAt
  let ballCurrent = ballMoves.length ? ballMoves[0].before : (data.ball || '待我动作')
  let ballSince = createdAt
  const ballTotals = {}
  for (const move of ballMoves) {
    const at = Math.max(ballCursor, move.at)
    if (at > ballCursor) ballTotals[ballCurrent] = (ballTotals[ballCurrent] || 0) + at - ballCursor
    ballCurrent = move.after
    ballCursor = at
    ballSince = move.at
  }
  const ballEnd = Math.max(ballCursor, endedAt)
  if (ballEnd > ballCursor) ballTotals[ballCurrent] = (ballTotals[ballCurrent] || 0) + ballEnd - ballCursor
  const totalMs = Math.max(0, endedAt - createdAt)
  const ballTotalMs = Object.values(ballTotals).reduce((sum, value) => sum + value, 0) || 1
  const ballSegments = Object.entries(ballTotals).filter(([, ms]) => ms > 0).sort((a, b) => b[1] - a[1])
  const currentBallMs = Math.max(0, Date.now() - ballSince)
  const nextDueMs = nextReminder ? new Date(nextReminder.due_at).getTime() : null
  const nextOverdue = nextDueMs !== null && nextDueMs < Date.now()
  const reminderSummary = nextReminder ? (nextOverdue ? `逾期 ${formatDurationShort(Date.now() - nextDueMs)}` : shortMoment(nextReminder.due_at, true)) : '—'
  const kpiBlock = (label, value, sub, danger = false) => h('div', { className: cls('hs-pipe-time-kpi', danger && 'is-danger') }, h('span', null, label), h('strong', null, value), sub ? h('small', null, sub) : null)
  const startResize = (event) => {
    event.preventDefault()
    const startX = event.clientX
    const startWidth = asideWidth
    let width = startWidth
    const onMove = (moveEvent) => {
      width = Math.max(260, Math.min(640, startWidth + (startX - moveEvent.clientX)))
      setAsideWidth(width)
    }
    const onUp = () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
      try { window.localStorage.setItem('hiresynapse.pipelineAsideWidth', String(width)) } catch {}
    }
    document.body.style.cursor = 'col-resize'
    document.body.style.userSelect = 'none'
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
  }

  const stageColors = { screening: '#64748b', recommended: '#0ea5e9', interview: '#8b5cf6', offer: '#d97706', onboarding: '#059669' }
  const currentStageColor = stageColors[pipeline.stage] || ['#64748b', '#0ea5e9', '#8b5cf6', '#d97706', '#059669'][Math.max(0, stageIndex) % 5]
  const timelineLabel = (event) => {
    const stageName = stageLabelOf(stages, event.to_stage || event.from_stage || pipeline.stage)
    if (event.kind === 'state') {
      const match = /子阶段：.*?→\s*([^；]+)/.exec(String(event.title || ''))
      const sub = match && match[1].trim()
      return sub && sub !== '—' ? `${stageName} · ${sub}` : stageName
    }
    if (event.kind === 'stage') {
      const meta = eventMetaOf(event)
      return meta && meta.substage ? `${stageName} · ${meta.substage}` : stageName
    }
    return eventTitle(event)
  }
  const chooseStageOption = async (stageId, sub = '') => {
    setStageAnchor(null)
    if (stageId === pipeline.stage) {
      if ((data.substage || '') !== sub) await update({ substage: sub })
      return
    }
    try {
      await api.call('pipelines/move', { id: pipeline.id, stage: stageId, substage: sub || '' })
      await refresh()
    } catch (error) { toast(String(error.message || error), 'error') }
  }

  return h('div', { className: 'hs-page hs-pipeline-page hs-pipe-v2' },
    h('div', { className: 'hs-pipe-v2-shell' },
      h('div', { className: 'hs-pipe-v2-crumb' },
        h('button', { type: 'button', className: 'hs-crumb-back', onClick: onBack }, h(Icon, { name: 'arrowLeft', size: 13 }), h('span', null, '返回')),
        h('span', { className: 'hs-spacer' }),
        h(IconBtn, { name: 'more', label: t('detail.moreActions'), onClick: (event) => setActionsMenu(event.currentTarget) }),
        h(IconBtn, { name: 'close', label: '关闭', onClick: onBack }),
      ),
      h('div', { className: 'hs-pipe-v2-title-row' },
        h('h2', { className: 'hs-crumb-current hs-pipe-v2-title' },
          talent ? h('button', { type: 'button', className: 'hs-pipe-title-link', onClick: () => onOpen({ name: 'detail', type: 'talent', id: talent.id }) }, pipeline.talent_title || '?') : h('span', null, pipeline.talent_title || '?'),
          h('span', { className: 'hs-pipe-title-sep' }, '推荐至'),
          client ? h('button', { type: 'button', className: 'hs-pipe-title-link', onClick: () => onOpen({ name: 'detail', type: 'client', id: client.id }) }, client.title) : h('span', null, '—'),
          h('span', { className: 'hs-pipe-title-sep' }, '·'),
          job ? h('button', { type: 'button', className: 'hs-pipe-title-link', onClick: () => onOpen({ name: 'detail', type: 'job', id: job.id }) }, pipeline.job_title || job.title || '—') : h('span', null, pipeline.job_title || '—'),
        ),
        archived ? h(Chip, null, '已归档') : null,
      ),

      h('section', { className: 'hs-pipe-v2-card hs-pipe-v2-controls' },
        h('div', { className: 'hs-pipe-v2-stage-picker' },
          h('button', { type: 'button', className: cls('hs-pipe-v2-stage-select', 'is-staged'), style: { color: currentStageColor, borderColor: `${currentStageColor}66`, background: `${currentStageColor}12` }, onClick: (event) => setStageAnchor((value) => value ? null : event.currentTarget), 'aria-haspopup': 'listbox', 'aria-expanded': Boolean(stageAnchor) },
            h('span', null, currentStageLabel),
          ),
        ),
        h('button', { type: 'button', className: 'hs-pipe-v2-schedule-box', style: { color: currentStageColor, borderColor: `${currentStageColor}66`, background: `${currentStageColor}12` }, title: '点击设置当前阶段时间与提醒', onClick: () => setScheduleOpen(true) },
          h('span', { className: 'hs-pipe-eyebrow', style: { color: 'inherit' } }, '当前阶段开始'),
          h('strong', null, `${currentStageAt ? shortMoment(currentStageAt, true) : '—'}`),
        ),
        h('div', { className: 'hs-pipe-v2-ball-picker' },
          h('div', { className: cls('hs-ball-seg', `is-${ballTone}`) }, ballOptions.map(([label, tone]) => h('button', { key: tone, type: 'button', className: cls('hs-ball-btn', `is-${tone}`, data.ball === label && 'is-active'), onClick: () => update({ ball: label }) }, label))),
        ),
      ),


      h('div', { className: 'hs-detail hs-talent-detail hs-pipe-v2-with-aside', style: { marginTop: 0, alignItems: 'flex-start' } },
        h('div', { className: 'hs-detail-main' },
          h('section', { className: 'hs-pipe-v2-card hs-pipe-v2-lower' },
        h('div', { className: 'hs-pipe-v2-tabs' }, tabItems.map(([id, label]) => h('button', { key: id, type: 'button', className: cls('hs-tab', tab === id && 'is-active'), onClick: () => setTab(id) }, label))),
        tab === 'timeline' ? h('div', { className: 'hs-pipe-v2-main' },
      h('section', { className: 'hs-pipe-v2-card hs-pipe-time-card hs-pipe-time-inline' },
        h('div', { className: 'hs-pipe-time-kpis' },
          kpiBlock('总耗时', formatDurationShort(totalMs), archived ? '已归档' : '自流程创建'),
          kpiBlock('当前阶段停留', formatDurationShort(Date.now() - new Date(currentStageAt || pipeline.created_at).getTime()), currentStage?.label || ''),
          kpiBlock('当前球权停留', formatDurationShort(currentBallMs), data.ball || '待我动作'),
          h('button', { type: 'button', className: cls('hs-pipe-time-kpi is-clickable', nextOverdue && 'is-danger'), onClick: () => setProgressDialog({ mode: 'reminder', reminder: nextReminder || null }), title: nextReminder ? '编辑下次提醒' : '设置下次提醒' },
            h('span', null, '下次提醒'),
            h('strong', null, nextReminder ? reminderSummary : '设置提醒'),
            h('small', null, nextReminder ? nextReminder.title : '点击添加'),
          ),
        ),
        pendingReminders.length > 1 ? h('div', { className: 'hs-pipe-all-reminders-wrap' }, h('button', { type: 'button', className: 'hs-pipe-all-reminders', onClick: () => setReminderListOpen(true) }, `还有 ${pendingReminders.length} 条待处理提醒 · 查看全部`)) : null,
        h('div', { className: 'hs-pipe-ball-bar' }, ballSegments.map(([ball, ms]) => h('span', { key: ball, title: `${ball} ${formatDurationShort(ms)}`, style: { width: `${Math.max(2, (ms / ballTotalMs) * 100)}%`, background: ballColors[ball] || '#94a3b8' } }))),
        h('div', { className: 'hs-pipe-ball-legend' }, ballSegments.map(([ball, ms]) => h('span', { key: ball }, h('i', { style: { background: ballColors[ball] || '#94a3b8' } }), `${ballShort[ball] || ball} ${formatDurationShort(ms)}（${Math.round((ms / ballTotalMs) * 100)}%）`))),
      ),

          h('div', { className: 'hs-pipe-v2-feed-head' }, h('span', { className: 'hs-small hs-muted' }, `共 ${timelineEvents.length} 条阶段记录`)),
          timelineEvents.length === 0 ? h('div', { className: 'hs-empty-small' }, '还没有阶段变化记录') : h('div', { className: 'hs-pipe-stage-history' }, timelineEvents.map((event) => {
            const eventStage = event.to_stage || event.from_stage || pipeline.stage
            const eventColor = stageColors[eventStage] || currentStageColor
            return h('div', { key: event.id, className: 'hs-pipe-stage-history-row', role: 'button', tabIndex: 0, onClick: () => setEventEditor(event), onKeyDown: (e) => { if (e.key === 'Enter') setEventEditor(event) } },
              h('span', { className: 'hs-pipe-stage-history-dot', style: { background: eventColor } }),
              h('span', { className: 'hs-pipe-stage-history-time' }, formatDateTime(timeOf(event))),
              h('span', { className: 'hs-pipe-stage-history-sep' }, '—'),
              h('strong', { className: 'hs-pipe-stage-history-label', style: { color: eventColor } }, timelineLabel(event)),
              event.note ? h('span', { className: 'hs-pipe-stage-history-note' }, event.note) : null,
              h('span', { className: 'hs-spacer' }),
              h('button', { type: 'button', className: 'hs-pipe-stage-history-del', title: '删除这条阶段记录', onClick: (e) => { e.stopPropagation(); setConfirmEvent(event) }, onKeyDown: (e) => e.stopPropagation() }, h(Icon, { name: 'trash', size: 13 })),
            )
          })),
        ) : null,
        tab === 'report' ? h('div', { className: 'hs-col', style: { gap: 8 } }, h('div', { className: 'hs-row', style: { justifyContent: 'space-between' } }, h('div', { className: 'hs-small hs-muted' }, '推荐报告会按配置的命名规则生成到人才目录。'), h(Btn, { size: 'small', variant: 'primary', icon: 'file', onClick: () => setReportOpen(true) }, '生成推荐报告')), h(FilesSection, { api, t, detail: { documents: detail.data.documents || [], locations: detail.data.locations || {} }, onChanged: detail.reload, scopeType: 'pipeline', scopeId: pipeline.id })) : null,
        tab === 'parallel' ? h('div', { className: 'hs-col', style: { gap: 8 } }, (detail.data.parallel || []).length ? detail.data.parallel.map((item) => h('div', { key: item.id, className: 'hs-file-card', tabIndex: 0, onClick: () => onOpen({ name: 'pipeline', id: item.id }) }, h(Icon, { name: 'flow', size: 16 }), h('div', { className: 'hs-file-main' }, h('div', { className: 'hs-file-name' }, item.job_title || '—')), h(Chip, null, stageLabelOf(stages, item.stage)))) : h('div', { className: 'hs-empty-small' }, '暂无并行流程')) : null,
        tab === 'log' ? h('div', { className: 'hs-col', style: { gap: 8 } },
          h('div', { className: 'hs-row' }, h('span', { className: 'hs-small hs-muted' }, `系统日志 · 共 ${(events || []).length} 条`), h('span', { className: 'hs-spacer' }), h(Btn, { size: 'small', icon: 'plus', onClick: () => setProgressDialog({ mode: 'event' }) }, '记录进展')),
          sortedEvents.length ? h('div', { className: 'hs-pipe-v2-log' }, sortedEvents.map((event) => h('div', { key: event.id, className: 'hs-pipe-v2-log-row' }, h('span', { className: 'hs-reminder-time' }, formatDateTime(timeOf(event))), h('span', { className: 'hs-pipe-v2-event-kind' }, PIPELINE_EVENT_LABELS[event.kind] || event.kind || '进展'), h('strong', null, eventTitle(event)), event.note ? h('span', { className: 'hs-small hs-muted' }, event.note) : null))) : h('div', { className: 'hs-empty-small' }, '暂无日志'),
        ) : null,
          ),
        ),
        asideOpen ? h('div', { className: 'hs-detail-resizer', role: 'separator', 'aria-orientation': 'vertical', title: '拖动调整右栏宽度，双击恢复默认', onMouseDown: startResize, onDoubleClick: () => { setAsideWidth(320); try { window.localStorage.setItem('hiresynapse.pipelineAsideWidth', '320') } catch {} } }) : null,
        asideOpen ? h('div', { className: 'hs-detail-aside', style: { '--hs-aside-width': `${asideWidth}px` } },
          h('div', { className: 'hs-detail-aside-head hs-aside-tabs' },
            h('button', { type: 'button', className: cls('hs-aside-tab', asideTab === 'notes' && 'is-active'), onClick: () => setAsideTab('notes') }, t('detail.notesTab')),
            h('button', { type: 'button', className: cls('hs-aside-tab', asideTab === 'skill' && 'is-active'), onClick: () => setAsideTab('skill') }, t('detail.skill')),
            h('span', { className: 'hs-spacer' }),
            h(IconBtn, { name: 'panelLeft', label: t('detail.collapseAside'), onClick: () => setAsideOpen(false) }),
          ),
          asideTab === 'notes' ? h(NotesPanel, { api, t, hideTitle: true, unified: true, scopeType: 'pipeline', scopeId: pipeline.id, notes, onChanged: detail.reload }) : h(AiPanel, { api, t, scopeType: 'pipeline', scopeId: pipeline.id, skills: (rules.skills || []).filter((entry) => entry.category === 'pipeline'), outputs, onChanged: detail.reload }),
        ) : h('div', { className: 'hs-detail-rail' }, h(IconBtn, { name: 'panelLeft', label: t('detail.expandAside'), onClick: () => setAsideOpen(true) })),
      ),
    ),
    stageAnchor ? h(Popover, { anchor: stageAnchor, onClose: () => setStageAnchor(null), width: 320, align: 'left' },
      h('h4', null, '选择流程阶段'),
      h('div', { className: 'hs-pipe-stage-picker-groups' }, stages.map((stage) => {
        const subs = Array.isArray(stage.substages) ? stage.substages : []
        const color = stageColors[stage.id] || currentStageColor
        return h('div', { key: stage.id, className: 'hs-pipe-stage-picker-group' },
          h('div', { className: 'hs-pipe-stage-picker-group-head' }, h('span', { className: 'hs-pipe-stage-picker-dot', style: { background: color } }), h('strong', { style: { color } }, stage.label)),
          subs.length ? h('div', { className: 'hs-pipe-stage-picker-options' }, subs.map((sub) => h('button', { key: sub, type: 'button', className: cls('hs-pipe-stage-picker-option', pipeline.stage === stage.id && data.substage === sub && 'is-active'), onClick: () => chooseStageOption(stage.id, sub) }, sub))) : h('div', { className: 'hs-pipe-stage-picker-options' }, h('button', { type: 'button', className: cls('hs-pipe-stage-picker-option', pipeline.stage === stage.id && 'is-active'), onClick: () => chooseStageOption(stage.id, '') }, '选择此阶段')),
        )
      })),
    ) : null,
    progressDialog ? h(PipelineProgressDialog, { api, pipeline, mode: progressDialog.mode, targetStage: progressDialog.targetStage, targetLabel: progressDialog.targetLabel, currentLabel: stageLabelOf(stages, pipeline.stage), reminder: progressDialog.reminder, presetKind: progressDialog.presetKind, autoStage: progressDialog.autoStage, onClose: () => setProgressDialog(null), onSaved: refresh }) : null,
    reportOpen ? h(PipelineReportDialog, { api, rules, pipeline, onClose: () => setReportOpen(false), onSaved: refresh }) : null,
    scheduleOpen ? h(PipelineScheduleDialog, { api, pipeline, currentStageAt, onClose: () => setScheduleOpen(false), onSaved: refresh }) : null,
    reminderListOpen ? h(Modal, { title: '待处理提醒', onClose: () => setReminderListOpen(false), width: 620, footer: [h(Btn, { key: 'add', icon: 'plus', onClick: () => { setReminderListOpen(false); setProgressDialog({ mode: 'reminder', reminder: null }) } }, '添加提醒'), h(Btn, { key: 'c', onClick: () => setReminderListOpen(false) }, '关闭')] },
      h('div', { className: 'hs-col', style: { gap: 6 } }, pendingReminders.map((item) => h('div', { key: item.id, className: 'hs-reminder-item' },
        h('button', { type: 'button', className: 'hs-reminder-open', onClick: () => { setReminderListOpen(false); setProgressDialog({ mode: 'reminder', reminder: item }) } }, h('span', { className: 'hs-reminder-time' }, formatDateTime(item.due_at)), h('strong', null, item.title), h('span', { className: 'hs-small hs-muted' }, item.remind_at ? `提前提醒 ${formatDateTime(item.remind_at)}` : '到期提醒')),
        h('div', { className: 'hs-reminder-actions' },
          h('button', { type: 'button', onClick: async () => { try { await api.call('pipelines/reminder/status', { id: item.id, status: 'done' }); notifyRemindersChanged(); await refresh() } catch (error) { toast(String(error.message || error), 'error') } } }, '完成'),
          h('button', { type: 'button', onClick: async () => { try { await api.call('pipelines/reminder/status', { id: item.id, status: 'snoozed', until: new Date(Math.max(Date.now(), new Date(item.due_at).getTime()) + 86400000).toISOString() }); notifyRemindersChanged(); await refresh() } catch (error) { toast(String(error.message || error), 'error') } } }, '延后'),
        ),
      ))),
    ) : null,
    eventEditor ? h(PipelineEventTimeDialog, { api, pipeline, event: eventEditor, onClose: () => setEventEditor(null), onSaved: refresh }) : null,
    confirmEvent ? h(Confirm, { title: '删除阶段记录', danger: true, t, onCancel: () => setConfirmEvent(null), onConfirm: async () => { try { await api.call('pipelines/event/delete', { pipelineId: pipeline.id, eventId: confirmEvent.id }); setConfirmEvent(null); await refresh() } catch (error) { toast(String(error.message || error), 'error') } }, children: '确认删除这条阶段记录？' }) : null,
    editing ? h(PipelineFieldsModal, { api, t, rules, pipeline, onClose: () => setEditing(false), onSaved: refresh }) : null,
    creating ? h(AddPipelineModal, { api, t, rules, mode: 'talent', fixed: talent, onClose: () => setCreating(false), onCreated: refresh }) : null,
    archiveOpen ? h(Modal, { title: '归档流程', onClose: () => setArchiveOpen(false), footer: [h(Btn, { key: 'c', onClick: () => setArchiveOpen(false) }, t('detail.cancel')), h(Btn, { key: 's', variant: 'primary', onClick: archive }, '确认归档')] }, h('div', { className: 'hs-col' }, h('div', { className: 'hs-field' }, h('label', null, '关闭原因'), h(Select, { value: archiveReason, onChange: setArchiveReason, options: ['不合适', '薪资不符', '候选人放弃', '客户暂停', '已招满', '其他'].map((item) => ({ value: item, label: item })) })), h('div', { className: 'hs-field' }, h('label', null, '归档日期'), h(Input, { type: 'date', value: archiveDate, onChange: setArchiveDate })))) : null,
    confirmDelete ? h(Confirm, { title: t('detail.delete'), danger: true, t, onCancel: () => setConfirmDelete(false), onConfirm: remove, children: '确认删除这个流程？删除后会进入回收站，可在回收站恢复。' }) : null,
    actionsMenu ? h(Popover, { anchor: actionsMenu, onClose: () => setActionsMenu(null), width: 220 }, h('h4', null, t('detail.moreActions')),
      h('button', { type: 'button', className: 'hs-menu-item', onClick: () => { setActionsMenu(null); setEditing(true) } }, h(Icon, { name: 'edit', size: 15 }), h('span', null, '编辑流程字段')),
      h('button', { type: 'button', className: 'hs-menu-item', onClick: () => { setActionsMenu(null); setCreating(true) } }, h(Icon, { name: 'plus', size: 15 }), h('span', null, '新建其他流程')),
      h('button', { type: 'button', className: 'hs-menu-item', onClick: () => { setActionsMenu(null); if (archived) void unarchive(); else setArchiveOpen(true) } }, h(Icon, { name: 'folder', size: 15 }), h('span', null, archived ? '恢复归档' : '归档')),
      h('button', { type: 'button', className: 'hs-menu-item is-danger', onClick: () => { setActionsMenu(null); setConfirmDelete(true) } }, h(Icon, { name: 'trash', size: 15 }), h('span', null, '删除流程')),
    ) : null,
  )
}

    // ---------------------------------------------------------------- 25-org.js
/* Organisation chart — rebuilt from the reference Demo: nodes, independent members and relation edges. */
const ORG_STATUS = { focus: ['重点目标', '#f59e0b', '#fef3c7', '#92400e'], connected: ['已建联', '#10b981', '#d1fae5', '#065f46'], engaged: ['沟通中', '#3b82f6', '#dbeafe', '#1e40af'], source: ['信息源', '#8b5cf6', '#ede9fe', '#5b21b6'], uncontacted: ['未触达', '#94a3b8', '#f1f5f9', '#475569'], paused: ['暂缓', '#cbd5e1', '#f8fafc', '#64748b'] }
const ORG_EDGE_TYPES = { dotted_report: '虚线汇报', collab: '业务协同', bridge: '关键人联动' }

function orgNormalizeLinkUrl(value) {
  const raw = String(value || '').trim()
  if (!raw) return ''
  return /^[a-z][a-z0-9+.-]*:/i.test(raw) ? raw : `https://${raw}`
}

function orgHomepageBackground(meta) {
  if (!meta || typeof meta !== 'object') return ''
  const stored = String(meta.background || '').trim()
  if (stored) return stored
  const lines = []
  for (const entry of Array.isArray(meta.education) ? meta.education : []) {
    const line = [entry && entry.school, entry && entry.degree, entry && entry.period].filter(Boolean).join(' · ')
    if (line) lines.push(`- 教育：${line}`)
  }
  for (const entry of Array.isArray(meta.experience) ? meta.experience : []) {
    const line = [entry && entry.org, entry && entry.role, entry && entry.period].filter(Boolean).join(' · ')
    if (line) lines.push(`- 经历：${line}`)
  }
  for (const entry of Array.isArray(meta.highlights) ? meta.highlights : []) {
    const line = [entry && entry.title, entry && entry.venue].filter(Boolean).join(' · ')
    if (line) lines.push(`- 亮点：${line}`)
  }
  return lines.join('\n')
}

function orgLeadMember(node, members) {
  return node && node.lead_member_id ? (members || []).find((member) => member.id === node.lead_member_id) || null : null
}

function orgTalentLabel(data) {
  if (!data || !data.talent_id) return ''
  return data.talent_name || data.talent_title || '关联人才不可用'
}

function CompanyOrgTab({ api, t, entity, org = { nodes: [], members: [], edges: [] }, onOpen, onChanged }) {
  const toast = useToast()
  const nodes = org.nodes || []
  const members = org.members || []
  const edges = org.edges || []
  const [view, setView] = useState('tree')
  const [filter, setFilter] = useState('all')
  const [pitch, setPitch] = useState('internal')
  const [search, setSearch] = useState('')
  const [drawer, setDrawer] = useState(null)
  const [drawerHistory, setDrawerHistory] = useState([])
  const [preview, setPreview] = useState(null)
  const [previewHistory, setPreviewHistory] = useState([])
  const [form, setForm] = useState(null)
  const [leadBusy, setLeadBusy] = useState(false)
  const [confirm, setConfirm] = useState(null)
  const [matrixNodeId, setMatrixNodeId] = useState('')
  const [dirNode, setDirNode] = useState('all')
  const [dirStatus, setDirStatus] = useState('all')
  const [dirSort, setDirSort] = useState({ key: 'name', asc: true })
  const [expanded, setExpanded] = useState(() => new Set())
  const [scale, setScale] = useState(1)
  const [pan, setPan] = useState({ x: 24, y: 0 })
  const [panning, setPanning] = useState(false)
  const [pitchAnchor, setPitchAnchor] = useState(null)
  const [fullscreen, setFullscreen] = useState(false)
  const orgRootRef = useRef(null)
  const panRef = useRef(null)
  const clickTimerRef = useRef(null)
  const collapseBusyRef = useRef(new Set())
  useEffect(() => {
    const onChange = () => setFullscreen(window.document.fullscreenElement === orgRootRef.current)
    window.document.addEventListener('fullscreenchange', onChange)
    return () => window.document.removeEventListener('fullscreenchange', onChange)
  }, [])
  useEffect(() => {
    if (!panning) return undefined
    const move = (event) => {
      const start = panRef.current
      if (!start) return
      setPan({ x: start.x + event.clientX - start.px, y: start.y + event.clientY - start.py })
    }
    const up = () => { setPanning(false); panRef.current = null }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up) }
  }, [panning])
  useEffect(() => () => {
    if (clickTimerRef.current) {
      clearTimeout(clickTimerRef.current)
      clickTimerRef.current = null
    }
  }, [])

  const byId = new Map(nodes.map((n) => [n.id, n]))
  const leadOf = (node) => orgLeadMember(node, members)
  const leadMemberIds = new Set(nodes.map((node) => node.lead_member_id).filter(Boolean))
  const directReportsOf = (node) => { const lead = leadOf(node); return lead ? members.filter((member) => member.manager_member_id === lead.id) : [] }
  const activeTarget = preview || drawer
  const openDrawer = (next) => {
    if (!next) return
    cancelPendingEdit()
    if (drawer && drawer.kind === next.kind && drawer.id === next.id) return
    if (drawer) setDrawerHistory((history) => [...history, drawer].slice(-30))
    setDrawer(next)
  }
  const backDrawer = () => {
    if (!drawerHistory.length) return
    cancelPendingEdit()
    setDrawer(drawerHistory[drawerHistory.length - 1])
    setDrawerHistory(drawerHistory.slice(0, -1))
  }
  const closeInspector = () => { cancelPendingEdit(); setDrawer(null); setDrawerHistory([]); setForm(null) }
  const openPreview = (next) => {
    if (!next) return
    cancelPendingEdit()
    if (preview && preview.kind === next.kind && preview.id === next.id) return
    if (preview) setPreviewHistory((history) => [...history, preview].slice(-30))
    setPreview(next)
  }
  const backPreview = () => {
    if (!previewHistory.length) return
    cancelPendingEdit()
    setPreview(previewHistory[previewHistory.length - 1])
    setPreviewHistory(previewHistory.slice(0, -1))
  }
  const closePreview = () => { setPreview(null); setPreviewHistory([]) }
  const editPreview = () => {
    if (!preview) return
    const target = preview
    setPreview(null); setPreviewHistory([])
    openDrawer(target)
  }
  const childrenOf = (id) => nodes.filter((n) => (n.parent_id || null) === (id || null))
  const recursiveMembers = (id) => {
    const ids = new Set([id]); let changed = true
    while (changed) { changed = false; for (const n of nodes) if (n.parent_id && ids.has(n.parent_id) && !ids.has(n.id)) { ids.add(n.id); changed = true } }
    return members.filter((m) => ids.has(m.node_id))
  }
  const qualifies = (m) => filter === 'all' ? true : filter === 'arch' ? false : filter === 'lead' ? leadMemberIds.has(m.id) : filter === 'focus' ? m.status === 'focus' : m.status === 'connected'
  const smartMembers = (list) => {
    const sorted = [...list.filter(qualifies)].sort((a, b) => Number(leadMemberIds.has(b.id)) - Number(leadMemberIds.has(a.id)))
    return sorted.slice(0, 5)
  }
  const shownName = (m) => pitch !== 'strict' || m.is_public ? m.name : `${String(m.title || '成员').split('·')[0]} · ${String.fromCharCode(65 + (members.indexOf(m) % 26))}`
  const visibleProfiles = (m) => pitch === 'internal' ? (m.profiles || []) : pitch === 'light' ? (m.profiles || []).filter((p) => !p.internalOnly) : m.is_public ? (m.profiles || []).filter((p) => !p.internalOnly) : []
  const personMatch = (m) => {
    const q = search.trim().toLowerCase(); if (!q) return false
    const text = [shownName(m), m.title, ...(m.tags || []), byId.get(m.node_id)?.name, pitch === 'internal' ? m.internal_note : '', ...visibleProfiles(m).map((p) => `${p.platform} ${p.handle}`)]
    const meta = m.homepage_meta
    if (meta && (pitch !== 'strict' || m.is_public)) text.push(meta.summary, meta.location, meta.background, ...(meta.education || []).flatMap((e) => [e.school, e.degree]), ...(meta.experience || []).flatMap((e) => [e.org, e.role]), ...(meta.highlights || []).flatMap((h) => [h.title, h.venue]))
    return text.filter(Boolean).join(' ').toLowerCase().includes(q)
  }
  const nodeMatch = (n) => { const lead = leadOf(n); return Boolean(search.trim()) && [n.name, lead && shownName(lead), lead && lead.title, n.lead_note, n.pitch_summary, pitch === 'internal' ? n.internal_note : ''].filter(Boolean).join(' ').toLowerCase().includes(search.trim().toLowerCase()) }
  const treeMembersOf = (node) => {
    if (!node) return []
    const result = []
    const seen = new Set()
    for (const member of [...directReportsOf(node), ...members.filter((m) => m.node_id === node.id)]) {
      if (seen.has(member.id)) continue
      seen.add(member.id)
      result.push(member)
    }
    return result
  }
  const branchHasHit = (id, seen = new Set()) => {
    if (seen.has(id)) return false; seen.add(id)
    const n = byId.get(id); if (!n) return false
    if (nodeMatch(n) || treeMembersOf(n).some(personMatch)) return true
    return childrenOf(id).some((c) => branchHasHit(c.id, seen))
  }
  const visibleTree = (id) => {
    const n = byId.get(id); if (!n) return null
    const searching = Boolean(search.trim())
    if (searching && !branchHasHit(id)) return null
    const kids = n.collapsed && !searching ? [] : childrenOf(id).map((c) => visibleTree(c.id)).filter(Boolean)
    return { node: n, children: kids }
  }
  const roots = nodes.filter((n) => !n.parent_id || !byId.has(n.parent_id))
  const treeRoots = roots.map((n) => visibleTree(n.id)).filter(Boolean)

  const saveNode = async (payload) => {
    let saved
    try {
      saved = await api.call('org/node/save', { entityId: entity.id, ...payload })
    } catch (e) { toast(String(e.message || e), 'error'); return }
    if (!saved || !saved.id) { toast('保存节点失败：没有返回节点信息', 'error'); return }
    const previousParent = payload.id ? (byId.get(payload.id)?.parent_id || null) : null
    const parentWasCollapsed = Boolean((!payload.id || previousParent !== (payload.parentId || null)) && payload.parentId && byId.get(payload.parentId)?.collapsed)
    setForm(null)
    openDrawer({ kind: 'node', id: saved.id })
    toast(Object.prototype.hasOwnProperty.call(payload, 'newLeadName') ? '节点已保存，并已新增负责人' : '节点已保存')
    const problems = []
    if (parentWasCollapsed) {
      try { await api.call('org/node/collapse', { entityId: entity.id, id: payload.parentId, collapsed: false }) } catch (e) { problems.push(String(e.message || e)) }
    }
    try { if (await onChanged() === false) problems.push('详情刷新失败') } catch (e) { problems.push(String(e.message || e)) }
    if (problems.length) toast(`节点已保存，但刷新组织架构失败：${problems[0]}`, 'error')
  }
  const saveMember = async (payload) => {
    let saved
    try {
      saved = await api.call('org/member/save', { entityId: entity.id, ...payload })
    } catch (e) { toast(String(e.message || e), 'error'); return }
    if (!saved || !saved.id) { toast('保存成员失败：没有返回成员信息', 'error'); return }
    setForm(null)
    openDrawer({ kind: 'member', id: saved.id })
    toast('成员已保存')
    try { if (await onChanged() === false) throw new Error('详情刷新失败') } catch (e) { toast(`成员已保存，但刷新组织架构失败：${String(e.message || e)}`, 'error') }
  }
  const saveEdge = async (payload) => {
    try {
      await api.call('org/edge/save', { entityId: entity.id, ...payload })
    } catch (e) { toast(String(e.message || e), 'error'); return }
    toast('关系已保存')
    setForm(null)
    try { if (await onChanged() === false) throw new Error('详情刷新失败') } catch (e) { toast(`关系已保存，但刷新组织架构失败：${String(e.message || e)}`, 'error') }
  }
  const doDelete = async () => {
    try {
      if (confirm.kind === 'node') await api.call('org/node/delete', { entityId: entity.id, id: confirm.id })
      else await api.call('org/member/delete', { entityId: entity.id, id: confirm.id })
      setConfirm(null); closeInspector(); await onChanged(); toast('已删除')
    } catch (e) { toast(String(e.message || e), 'error') }
  }
  const toggleCollapse = async (node) => {
    if (!node || collapseBusyRef.current.has(node.id)) return
    collapseBusyRef.current.add(node.id)
    try { await api.call('org/node/collapse', { entityId: entity.id, id: node.id, collapsed: !node.collapsed }); await onChanged() } catch (e) { toast(String(e.message || e), 'error') } finally { collapseBusyRef.current.delete(node.id) }
  }
  const promoteLead = async (node) => {
    if (leadBusy) return
    setLeadBusy(true)
    try {
      const result = await api.call('org/node/promoteLead', { entityId: entity.id, id: node.id })
      await onChanged()
      openDrawer({ kind: 'node', id: node.id })
      toast(result && result.created ? '已新增成员并设为负责人' : '已关联负责人成员')
    } catch (e) { toast(String(e.message || e), 'error') } finally { setLeadBusy(false) }
  }
  const canSwitchInspector = () => {
    if (!form) return true
    toast('请先保存或取消当前编辑')
    return false
  }
  function cancelPendingEdit() {
    if (!clickTimerRef.current) return
    clearTimeout(clickTimerRef.current)
    clickTimerRef.current = null
  }
  const queueItemEdit = (target, event) => {
    if (event && event.detail > 1) { cancelPendingEdit(); return }
    if (!canSwitchInspector()) return
    cancelPendingEdit()
    clickTimerRef.current = setTimeout(() => {
      clickTimerRef.current = null
      openDrawer(target)
    }, 400)
  }
  const previewItem = (target) => {
    cancelPendingEdit()
    if (!canSwitchInspector()) return
    if (drawer && drawer.kind === target.kind && drawer.id === target.id) {
      setDrawer(null)
      setDrawerHistory([])
    }
    openPreview(target)
  }
  const openPerson = (m, event) => queueItemEdit({ kind: 'member', id: m.id }, event)
  const openNode = (n, event) => queueItemEdit({ kind: 'node', id: n.id }, event)
  const showMemberPreview = (m) => previewItem({ kind: 'member', id: m.id })
  const showNodePreview = (n) => previewItem({ kind: 'node', id: n.id })
  const drawerNode = drawer && drawer.kind === 'node' ? byId.get(drawer.id) : null
  const drawerMember = drawer && drawer.kind === 'member' ? members.find((m) => m.id === drawer.id) : null
  const previewNode = preview && preview.kind === 'node' ? byId.get(preview.id) : null
  const previewMember = preview && preview.kind === 'member' ? members.find((m) => m.id === preview.id) : null
  const nodeDirectReports = drawerNode ? directReportsOf(drawerNode) : []
  const nodeOtherMembers = drawerNode ? members.filter((m) => m.node_id === drawerNode.id && m.id !== drawerNode.lead_member_id && !nodeDirectReports.some((report) => report.id === m.id)) : []
  const memberEdges = drawerMember ? edges.filter((e) => (e.from_type === 'person' && e.from_id === drawerMember.id) || (e.to_type === 'person' && e.to_id === drawerMember.id)) : []
  const displayName = (m) => shownName(m)

  const openNodeForm = (n, parentId = '') => { cancelPendingEdit(); setForm({ kind: 'node', data: n ? { ...n } : { name: '', parentId, lead_member_id: '', leadNote: '', pitchSummary: '', internalNote: '', isPod: false } }) }
  const openMemberForm = (m, nodeId = '') => { cancelPendingEdit(); setForm({ kind: 'member', data: m ? { ...m, tagsText: (m.tags || []).join(', '), talent_name: m.talent_title || m.talent_name || '', homepage: { ...(m.homepage_meta || {}), background: orgHomepageBackground(m.homepage_meta) }, links: (m.profiles || []).map((entry) => ({ ...entry })) } : { name: '', title: '', nodeId, manager_member_id: orgLeadMember(byId.get(nodeId), members)?.id || '', status: 'uncontacted', tagsText: '', isPublic: false, internalNote: '', homepage: { summary: '', background: '', location: '' }, links: [] } }) }
  const openEdgeForm = (edge) => { cancelPendingEdit(); setForm({ kind: 'edge', data: edge ? { ...edge } : { fromType: 'person', fromId: drawerMember?.id || '', toType: 'node', toId: '', type: 'dotted_report', label: '' } }) }

  const treeCard = (item, depth = 0, rootLabel = '') => {
    if (!item) return null
    const n = item.node
    const direct = directReportsOf(n)
    const shown = smartMembers(direct)
    const hiddenHits = search.trim() ? treeMembersOf(n).filter((m) => personMatch(m) && !shown.some((s) => s.id === m.id)) : []
    const childCount = childrenOf(n.id).length
    const totalCount = recursiveMembers(n.id).length
    const lead = leadOf(n)
    const leadText = lead ? `负责人：${displayName(lead)}` : (!n.lead_member_id && n.lead_note ? `原负责人记录：${n.lead_note}` : '')
    const sub = pitch === 'internal' ? (leadText || n.pitch_summary) : (n.pitch_summary || leadText)
    return h('div', { key: n.id, className: cls('hs-demo-branch', item.children.length && 'has-children') },
      h('div', { className: cls('hs-demo-card', n.is_pod && 'is-pod', nodeMatch(n) && 'is-hit', activeTarget && activeTarget.kind === 'node' && activeTarget.id === n.id && 'is-selected'), onClick: (event) => openNode(n, event), onDoubleClick: () => showNodePreview(n) },
        h('div', { className: 'hs-demo-card-top' },
          h('span', null, rootLabel || (n.is_pod ? '虚拟小组 · Pod' : '正式部门')),
          h('span', { className: 'hs-demo-count' }, `${rootLabel === '公司' ? '全公司' : '共'} ${totalCount} 人${childCount ? ` · ${childCount} 部门` : ''}`),
        ),
        h('h3', null, n.name),
        h('div', { className: 'hs-demo-meta' },
          sub ? h('span', { className: 'hs-demo-sub' }, sub) : null,
          sub ? h('span', { className: 'hs-demo-meta-sep' }, '·') : null,
          h('span', { className: 'hs-demo-direct' }, `直属 ${direct.length} 人`),
        ),
        shown.length ? h('div', { className: 'hs-demo-member-list' }, shown.map((m) => h('button', { key: m.id, type: 'button', className: cls('hs-demo-member', personMatch(m) && 'is-hit', activeTarget && activeTarget.kind === 'member' && activeTarget.id === m.id && 'is-selected'), onClick: (event) => { event.stopPropagation(); openPerson(m, event) }, onDoubleClick: (event) => { event.stopPropagation(); showMemberPreview(m) } },
          h('span', { className: cls('hs-demo-dot', `is-${m.status}`) }),
          h('span', { className: 'hs-demo-m-name' }, displayName(m)),
          h('span', { className: 'hs-demo-m-role' }, m.title),
        ))) : null,
        hiddenHits.length ? h('div', { className: 'hs-demo-hits' }, h('div', null, `命中隐藏成员 ${hiddenHits.length}`), hiddenHits.slice(0, 3).map((m) => h('button', { key: m.id, type: 'button', onClick: (event) => { event.stopPropagation(); openPerson(m, event) }, onDoubleClick: (event) => { event.stopPropagation(); showMemberPreview(m) } }, displayName(m)))) : null,
        childCount ? h('div', { className: 'hs-demo-card-actions' }, horizontalBar(n)) : null,
      ),
      item.children.length ? h('div', { className: 'hs-demo-children' }, item.children.map((c) => treeCard(c, depth + 1))) : null,
    )
  }
  function horizontalBar(n) {
    return h('button', {
      type: 'button', className: 'hs-demo-collapse',
      'aria-expanded': !n.collapsed,
      title: n.collapsed ? '展开下级部门' : '收起下级部门',
      onClick: (event) => { event.stopPropagation(); if (event.detail > 1) return; void toggleCollapse(n) },
      onDoubleClick: (event) => { event.stopPropagation() },
    }, h('span', null, n.collapsed ? '展开' : '收起'), h(Icon, { name: n.collapsed ? 'chevronRight' : 'chevronDown', size: 12 }))
  }

  // ---- tree build helpers for member smart list don't exist? fallback plain ----
  const toggleFullscreen = async () => {
    try {
      if (window.document.fullscreenElement) await window.document.exitFullscreen()
      else if (orgRootRef.current) await orgRootRef.current.requestFullscreen()
    } catch (error) { toast(String(error.message || error), 'error') }
  }
  const inspectorOpen = Boolean(form || drawerMember || drawerNode)
  return h('div', { ref: orgRootRef, className: cls('hs-org-demo', fullscreen && 'is-fullscreen') },
    h('div', { className: 'hs-org-toolbar' },
      h('div', { className: 'hs-org-toolbar-group' }, h('div', { className: 'hs-org-demo-seg' }, [['tree', '架构树'], ['matrix', '聚焦矩阵'], ['directory', '人员名录']].map(([id, label]) => h('button', { key: id, type: 'button', className: cls(view === id && 'is-active'), onClick: () => setView(id) }, label)))),
      h('div', { className: 'hs-org-demo-search' }, h(Icon, { name: 'search', size: 14 }), h(Input, { value: search, onChange: setSearch, placeholder: '搜姓名 / 标签 / 主页 / 学校…' })),
      h('span', { className: 'hs-org-toolbar-divider' }),
      h('div', { className: 'hs-org-toolbar-filters' },
        h('span', { className: 'hs-org-toolbar-label' }, '成员'),
        [['all', '全部'], ['lead', '仅负责人'], ['focus', '仅重点'], ['connected', '已建联'], ['arch', '纯架构']].map(([id, label]) => h('button', { key: id, type: 'button', className: cls('hs-org-demo-pill', filter === id && 'is-active'), onClick: () => setFilter(id) }, label)),
      ),
      h('span', { className: 'hs-spacer' }),
      h('button', { type: 'button', className: cls('hs-org-pitch-btn', pitchAnchor && 'is-open'), onClick: (event) => setPitchAnchor((value) => value ? null : event.currentTarget) }, h(Icon, { name: 'eye', size: 14 }), h('span', null, `展示：${({ internal: '内部', light: '轻度', strict: '强脱敏' })[pitch] || '内部'}`), h(Icon, { name: 'chevronDown', size: 12 })),
      h('span', { className: 'hs-org-toolbar-divider' }),
      h(Btn, { size: 'small', variant: 'ghost', icon: fullscreen ? 'shrink' : 'expand', title: fullscreen ? '退出全屏' : '全屏显示组织架构', onClick: () => void toggleFullscreen() }, fullscreen ? '退出全屏' : '全屏'),
    ),
    pitchAnchor ? h(Popover, { anchor: pitchAnchor, onClose: () => setPitchAnchor(null), width: 200, align: 'right' },
      h('h4', null, '展示口径'),
      [['internal', '内部', '完整展示内部备注与敏感信息'], ['light', '轻度', '隐藏内部备注和内部主页'], ['strict', '强脱敏', '隐藏非公开成员身份与敏感信息']].map(([id, label, hint]) => h('button', { key: id, type: 'button', className: cls('hs-org-pitch-option', pitch === id && 'is-active'), onClick: () => { setPitch(id); setPitchAnchor(null) } }, h('span', { className: 'hs-org-pitch-option-main' }, h('strong', null, label), h('span', null, hint)), pitch === id ? h(Icon, { name: 'check', size: 14 }) : null)),
    ) : null,
    h('div', { className: cls('hs-org-workbench', inspectorOpen && 'has-inspector') },
      h('div', { className: 'hs-org-main' },
    view === 'tree'
      ? (!treeRoots.length ? h('div', { className: 'hs-empty-small' }, search.trim() ? '没有匹配的节点或成员' : '暂无组织架构') : h('div', { className: 'hs-org-demo-canvas' },
          h('div', { className: cls('hs-org-demo-viewport', panning && 'is-panning'), onWheel: (event) => { event.preventDefault(); setScale((value) => Math.max(0.4, Math.min(2, Math.round((value + (event.deltaY < 0 ? 0.1 : -0.1)) * 10) / 10))) }, onMouseDown: (event) => { if (event.button !== 0 || event.target.closest('.hs-demo-card') || event.target.closest('.hs-org-demo-zoom')) return; panRef.current = { x: pan.x, y: pan.y, px: event.clientX, py: event.clientY }; setPanning(true) } },
            h('div', { className: 'hs-org-demo-stage', style: { transform: `translate(${pan.x}px, ${pan.y}px) scale(${scale})` } }, h('div', { className: cls('hs-org-demo-tree', treeRoots.length > 1 && 'is-forest') }, treeRoots.map((item) => treeCard(item, 0, treeRoots.length === 1 ? '公司' : '根节点')))),
          ),
          h('div', { className: 'hs-org-demo-zoom' }, h('span', null, `${Math.round(scale * 100)}%`), h('button', { type: 'button', onClick: () => { setScale(1); setPan({ x: 24, y: 0 }) } }, '重置视图')),
        ))
      : view === 'matrix' ? h(OrgMatrix, { nodes, members, edges, pitch, search, displayName, visibleProfiles, personMatch, openPerson, showMemberPreview, matrixNodeId, setMatrixNodeId, recursiveMembers, childrenOf, byId, ORG_STATUS })
      : h(OrgDirectory, { nodes, members, edges, pitch, search, displayName, visibleProfiles, personMatch, openPerson, showMemberPreview, dirNode, setDirNode, dirStatus, setDirStatus, dirSort, setDirSort, childrenOf, byId, ORG_STATUS }),
      ),
      inspectorOpen ? h('aside', { className: 'hs-org-inspector', 'aria-label': '组织架构检查器' },
        form
          ? h(OrgForm, { form, setForm, nodes, members, entityId: entity.id, api, t, saveNode, saveMember, saveEdge, byId })
          : drawerMember
            ? h(OrgMemberDrawer, { api, t, entity, member: drawerMember, node: byId.get(drawerMember.node_id), nodes, members, edges, memberEdges, pitch, displayName, visibleProfiles, ORG_STATUS, ORG_EDGE_TYPES, canGoBack: drawerHistory.length > 0, onBack: backDrawer, onClose: closeInspector, onEdit: () => openMemberForm(drawerMember), onDelete: () => setConfirm({ kind: 'member', id: drawerMember.id, name: drawerMember.name }), onOpenTalent: () => drawerMember.talent_id && onOpen({ name: 'detail', type: 'talent', id: drawerMember.talent_id }), onOpenNode: (event) => { const owner = byId.get(drawerMember.node_id); if (owner) openNode(owner, event) }, onPreviewNode: () => { const owner = byId.get(drawerMember.node_id); if (owner) showNodePreview(owner) }, onEdgeForm: openEdgeForm, onDeleteEdge: async (id) => { await api.call('org/edge/delete', { entityId: entity.id, id }); await onChanged() } })
            : drawerNode
              ? h(OrgNodeDrawer, { node: drawerNode, members: nodeDirectReports, otherMembers: nodeOtherMembers, allMembers: members, nodes, edges, childNodes: childrenOf(drawerNode.id), pitch, displayName, openPerson, showMemberPreview, openNode, showNodePreview, onAddMember: () => openMemberForm(null, drawerNode.id), onAddChild: () => openNodeForm(null, drawerNode.id), onEdit: () => openNodeForm(drawerNode), onDelete: () => setConfirm({ kind: 'node', id: drawerNode.id, name: drawerNode.name }), onEdgeForm: () => openEdgeForm({ fromType: 'node', fromId: drawerNode.id, toType: 'node', toId: '', type: 'collab', label: '' }), onCollapse: () => toggleCollapse(drawerNode), onPromoteLead: () => promoteLead(drawerNode), leadBusy, canGoBack: drawerHistory.length > 0, onBack: backDrawer, onClose: closeInspector })
              : null
      ) : null,
    ),
    !form && previewNode ? h(OrgNodePreview, {
      node: previewNode, members, nodes, edges, pitch, displayName, canGoBack: previewHistory.length > 0, onBack: backPreview,
      onOpenNode: (entry) => openPreview({ kind: 'node', id: entry.id }), onOpenMember: (entry) => openPreview({ kind: 'member', id: entry.id }),
      onEdit: editPreview, onClose: closePreview,
    }) : !form && previewMember ? h(OrgMemberPreview, {
      member: previewMember, node: byId.get(previewMember.node_id), nodes, members, edges, pitch, displayName, visibleProfiles,
      canGoBack: previewHistory.length > 0, onBack: backPreview,
      onOpenNode: (entry) => openPreview({ kind: 'node', id: entry.id }), onOpenMember: (entry) => openPreview({ kind: 'member', id: entry.id }),
      onOpenTalent: previewMember.talent_id ? () => { const talentId = previewMember.talent_id; closePreview(); onOpen({ name: 'detail', type: 'talent', id: talentId }) } : undefined,
      onEdit: editPreview, onClose: closePreview,
    }) : null,
    confirm ? h(Confirm, { title: '确认删除', danger: true, t, onCancel: () => setConfirm(null), onConfirm: doDelete, children: confirm.kind === 'node' ? `确认删除「${confirm.name}」？下级节点、成员和关系会一并删除。` : `确认移除成员「${confirm.name}」？` }) : null,
  )
}

function OrgPreviewBack({ canGoBack, onBack }) {
  if (!canGoBack) return null
  return h('button', { type: 'button', className: 'hs-org-preview-back', onClick: onBack }, h(Icon, { name: 'chevronLeft', size: 14 }), '返回')
}

function OrgNodePreview({ node, members, nodes, edges, pitch, displayName, canGoBack, onBack, onOpenNode, onOpenMember, onEdit, onClose }) {
  const lead = orgLeadMember(node, members)
  const legacyLead = !lead && !node.lead_member_id ? String(node.lead_note || '').trim() : ''
  const parent = node.parent_id ? nodes.find((entry) => entry.id === node.parent_id) : null
  const direct = lead ? members.filter((member) => member.manager_member_id === lead.id) : []
  const directIds = new Set(direct.map((member) => member.id))
  const otherMembers = members.filter((member) => member.node_id === node.id && member.id !== node.lead_member_id && !directIds.has(member.id))
  const childNodes = nodes.filter((entry) => (entry.parent_id || null) === node.id)
  const relations = edges.filter((edge) => (edge.from_type === 'node' && edge.from_id === node.id) || (edge.to_type === 'node' && edge.to_id === node.id))
  const parentLead = parent ? orgLeadMember(parent, members) : null
  const leadManager = lead && lead.manager_member_id ? members.find((member) => member.id === lead.manager_member_id) : null
  const leadMismatch = Boolean(lead && parentLead && lead.id !== parentLead.id && lead.manager_member_id !== parentLead.id)
  const endpoint = (type, id) => type === 'node'
    ? ((nodes.find((entry) => entry.id === id) || {}).name || '节点')
    : (() => { const member = members.find((entry) => entry.id === id); return member ? displayName(member) : '成员' })()
  return h(Modal, {
    title: '节点预览', onClose, width: 640,
    className: 'hs-org-preview-modal', bodyClassName: 'hs-org-preview-body',
    footer: h(Btn, { size: 'small', variant: 'primary', icon: 'edit', onClick: onEdit }, '编辑节点'),
  },
    h(OrgPreviewBack, { canGoBack, onBack }),
    h('div', { className: 'hs-org-preview-hero' },
      h('div', { className: 'hs-org-preview-kicker' }, !node.parent_id ? '公司' : node.is_pod ? '虚拟小组 · Pod' : '部门'),
      h('h2', { className: 'hs-org-preview-name' }, node.name),
      h('div', { className: 'hs-org-preview-sub' }, `${direct.length} 名直属汇报 · ${childNodes.length} 个下级部门`),
      parent ? h('button', { type: 'button', className: 'hs-org-preview-quiet-link', onClick: () => onOpenNode(parent) }, `上级节点：${parent.name}`) : null,
    ),
    lead ? h('section', { className: 'hs-org-preview-section' },
      h('strong', null, '负责人'),
      h('button', { type: 'button', className: 'hs-org-person-row', onClick: () => onOpenMember(lead) },
        h('i', { className: `hs-demo-dot is-${lead.status}` }),
        h('span', { style: { flex: 1, textAlign: 'left' } }, displayName(lead)),
        h('span', { className: 'hs-small hs-muted' }, lead.title || '成员'),
      ),
    ) : legacyLead ? h('section', { className: 'hs-org-preview-section' },
      h('strong', null, '原负责人记录'),
      h('div', { className: 'hs-org-section-empty', style: { textAlign: 'left' } }, legacyLead),
    ) : null,
    leadMismatch ? h('div', { className: 'hs-org-line-warning' }, leadManager ? `负责人未直接向 ${displayName(parentLead)} 汇报` : lead.manager_member_id ? '负责人的直属上级成员暂不可用' : `负责人尚未设置直属上级（上级负责人：${displayName(parentLead)}）`) : null,
    node.pitch_summary ? h('div', { className: 'hs-org-preview-note' }, node.pitch_summary) : null,
    pitch === 'internal' && node.internal_note ? h('div', { className: 'hs-org-preview-note' }, h('div', { className: 'hs-small hs-muted' }, '内部备注'), h('div', { className: 'hs-small', style: { whiteSpace: 'pre-wrap', marginTop: 3 } }, node.internal_note)) : null,
    h('section', { className: 'hs-org-preview-section' },
      h('strong', null, '直属汇报'),
      direct.length ? h('div', { className: 'hs-org-preview-list' }, direct.map((member) => h('button', { key: member.id, type: 'button', className: 'hs-org-person-row', onClick: () => onOpenMember(member) },
        h('i', { className: `hs-demo-dot is-${member.status}` }),
        h('span', { style: { flex: 1, textAlign: 'left' } }, displayName(member)),
        h('span', { className: 'hs-small hs-muted' }, member.title || '成员'),
      ))) : h('div', { className: 'hs-org-section-empty' }, '暂无直属汇报'),
    ),
    otherMembers.length ? h('section', { className: 'hs-org-preview-section' },
      h('strong', null, '其他归属成员'),
      h('div', { className: 'hs-org-preview-list' }, otherMembers.map((member) => h('button', { key: member.id, type: 'button', className: 'hs-org-person-row', onClick: () => onOpenMember(member) },
        h('i', { className: `hs-demo-dot is-${member.status}` }),
        h('span', { style: { flex: 1, textAlign: 'left' } }, displayName(member)),
        h('span', { className: 'hs-small hs-muted' }, member.title || '成员'),
      ))),
    ) : null,
    h('section', { className: 'hs-org-preview-section' },
      h('strong', null, '下级部门'),
      childNodes.length ? h('div', { className: 'hs-org-preview-list' }, childNodes.map((child) => { const childLead = orgLeadMember(child, members); return h('button', { key: child.id, type: 'button', className: 'hs-org-person-row', onClick: () => onOpenNode(child) },
        h(Icon, { name: 'flow', size: 13 }),
        h('span', { style: { flex: 1, textAlign: 'left' } }, child.name),
        h('span', { className: 'hs-small hs-muted' }, childLead ? `负责人 ${displayName(childLead)}` : '未指定负责人'),
      ) })) : h('div', { className: 'hs-org-section-empty' }, '暂无下级部门'),
    ),
    relations.length ? h('section', { className: 'hs-org-preview-section' },
      h('strong', null, '关系'),
      relations.map((edge) => h('div', { key: edge.id, className: 'hs-org-preview-relation' }, `${endpoint(edge.from_type, edge.from_id)} → ${endpoint(edge.to_type, edge.to_id)}`, edge.label ? ` · ${edge.label}` : '')),
    ) : null,
  )
}

function OrgMemberPreview({ member, node, nodes, members, edges, pitch, displayName, visibleProfiles, canGoBack, onBack, onOpenNode, onOpenMember, onOpenTalent, onEdit, onClose }) {
  const meta = member.homepage_meta || null
  const summary = String((meta && meta.summary) || '').trim()
  const background = orgHomepageBackground(meta)
  const links = visibleProfiles(member)
  const leadingNodes = nodes.filter((entry) => entry.lead_member_id === member.id)
  const manager = member.manager_member_id ? members.find((entry) => entry.id === member.manager_member_id) : null
  const directReports = members.filter((entry) => entry.manager_member_id === member.id)
  const memberEdges = edges.filter((edge) => (edge.from_type === 'person' && edge.from_id === member.id) || (edge.to_type === 'person' && edge.to_id === member.id))
  const endpoint = (type, id) => type === 'node'
    ? ((nodes.find((entry) => entry.id === id) || {}).name || '节点')
    : (() => { const person = members.find((entry) => entry.id === id); return person ? displayName(person) : '成员' })()
  const status = ORG_STATUS[member.status] ? ORG_STATUS[member.status][0] : ''
  return h(Modal, {
    title: '成员预览', onClose, width: 640,
    className: 'hs-org-preview-modal', bodyClassName: 'hs-org-preview-body',
    footer: h(React.Fragment, null,
      member.talent_id ? h(Btn, { size: 'small', icon: 'link', onClick: onOpenTalent }, '查看人才档案') : null,
      h(Btn, { size: 'small', variant: 'primary', icon: 'edit', onClick: onEdit }, '编辑成员'),
    ),
  },
    h(OrgPreviewBack, { canGoBack, onBack }),
    h('div', { className: 'hs-org-preview-hero' },
      h('div', { className: 'hs-org-preview-kicker' }, [node?.name, status].filter(Boolean).join(' · ') || '组织成员'),
      h('h2', { className: 'hs-org-preview-name' }, displayName(member)),
      h('div', { className: 'hs-org-preview-sub' }, member.title || '未填写头衔'),
      h('div', { className: 'hs-org-preview-links' },
        node ? h('button', { type: 'button', className: 'hs-org-preview-quiet-link', onClick: () => onOpenNode(node) }, `所属节点：${node.name}`) : null,
        leadingNodes.map((entry) => h('button', { key: entry.id, type: 'button', className: 'hs-org-preview-quiet-link', onClick: () => onOpenNode(entry) }, `负责：${entry.name}`)),
      ),
    ),
    h('section', { className: 'hs-org-preview-section' },
      h('strong', null, '汇报关系'),
      h('div', { className: 'hs-org-preview-report-line' },
        h('span', { className: 'hs-org-preview-label' }, '直属上级'),
        manager ? h('button', { type: 'button', className: 'hs-org-preview-quiet-link', onClick: () => onOpenMember(manager) }, displayName(manager))
          : h('span', { className: 'hs-small hs-muted' }, member.manager_member_id ? '直属上级成员不可用' : '未设置'),
      ),
      directReports.length ? h('div', { className: 'hs-org-preview-report-line' },
        h('span', { className: 'hs-org-preview-label' }, `直属下属 ${directReports.length} 人`),
        h('span', { className: 'hs-small hs-muted' }, directReports.map((entry) => displayName(entry)).join('、')),
      ) : h('div', { className: 'hs-org-preview-report-line' }, h('span', { className: 'hs-org-preview-label' }, '直属下属'), h('span', { className: 'hs-small hs-muted' }, '暂无')),
    ),
    summary ? h('div', { className: 'hs-org-member-summary' }, summary) : null,
    (member.tags || []).length ? h('div', { className: 'hs-row hs-wrap', style: { gap: 5 } }, member.tags.map((tag) => h('span', { key: tag, className: 'hs-md-tag' }, tag))) : null,
    links.length ? h('section', { className: 'hs-org-preview-section' },
      h('strong', null, '主页'),
      h('div', { className: 'hs-org-homepage-links' }, links.map((profile, index) => profile.url
        ? h('a', { key: index, href: profile.url, target: '_blank', rel: 'noreferrer', className: 'hs-org-homepage-link' }, h(Icon, { name: 'link', size: 12 }), h('span', null, profile.platform || profile.url))
        : h('span', { key: index, className: 'hs-org-homepage-link' }, h(Icon, { name: 'link', size: 12 }), h('span', null, profile.platform || '主页')),
      )),
    ) : null,
    background || (meta && meta.location) ? h('details', { className: 'hs-org-preview-more' },
      h('summary', null, '更多背景'),
      h('div', { className: 'hs-org-homepage-more-body' },
        meta && meta.location ? h('div', { className: 'hs-small hs-muted' }, meta.location) : null,
        background ? h('div', { className: 'hs-small', style: { whiteSpace: 'pre-wrap' } }, background) : null,
      ),
    ) : null,
    pitch === 'internal' && member.internal_note ? h('div', { className: 'hs-org-preview-note' }, h('div', { className: 'hs-small hs-muted' }, '内部备注'), h('div', { className: 'hs-small', style: { whiteSpace: 'pre-wrap', marginTop: 3 } }, member.internal_note)) : null,
    memberEdges.length ? h('section', { className: 'hs-org-preview-section' },
      h('strong', null, '关系'),
      memberEdges.map((edge) => h('div', { key: edge.id, className: 'hs-org-preview-relation' }, `${ORG_EDGE_TYPES[edge.type] || edge.type} → ${endpoint(edge.from_type === 'person' && edge.from_id === member.id ? edge.to_type : edge.from_type, edge.from_type === 'person' && edge.from_id === member.id ? edge.to_id : edge.from_id)}`, edge.label ? ` · ${edge.label}` : '')),
    ) : null,
  )
}

function OrgMatrix({ nodes, members, edges, pitch, search, displayName, visibleProfiles, personMatch, openPerson, showMemberPreview, matrixNodeId, setMatrixNodeId, recursiveMembers, childrenOf, byId, ORG_STATUS }) {
  const candidates = nodes.filter((n) => recursiveMembers(n.id).length > 0)
  const nodeId = candidates.some((n) => n.id === matrixNodeId) ? matrixNodeId : (candidates[0]?.id || '')
  const people = nodeId ? recursiveMembers(nodeId) : []
  const lanes = Object.keys(ORG_STATUS).map((key) => ({ title: ORG_STATUS[key][0], items: people.filter((m) => m.status === key) })).filter((lane) => lane.items.length)
  return h('div', { className: 'hs-org-matrix-wrap' },
    h('div', { className: 'hs-row hs-wrap', style: { gap: 7, marginBottom: 10 } },
      h('div', { style: { width: 220 } }, h(Select, { value: nodeId, onChange: setMatrixNodeId, options: candidates.map((n) => ({ value: n.id, label: `${n.name} (${recursiveMembers(n.id).length}人)` })), placeholder: '选择部门' })),
      h('span', { className: 'hs-spacer' }), h('span', { className: 'hs-small hs-muted' }, `共 ${people.length} 人`),
    ),
    !nodeId ? h('div', { className: 'hs-empty-small' }, '暂无成员数据') : lanes.length === 0 ? h('div', { className: 'hs-empty-small' }, '当前部门暂无成员') : h('div', { className: 'hs-org-matrix-lanes' }, lanes.map((lane) => h('section', { key: lane.title, className: 'hs-org-lane' },
      h('div', { className: 'hs-org-lane-head' }, h('strong', null, lane.title), h('span', { className: 'hs-demo-count' }, lane.items.length)),
      h('div', { className: 'hs-org-lane-items' }, lane.items.map((m) => h('button', { key: m.id, type: 'button', className: 'hs-org-tile', onClick: (event) => openPerson(m, event), onDoubleClick: () => showMemberPreview(m) }, h('div', { className: 'hs-row' }, h('strong', null, displayName(m))), h('div', { className: 'hs-small hs-muted' }, m.title), h('div', { className: 'hs-small hs-muted' }, (m.tags || []).join(' / ') || '—'), pitch === 'internal' ? h('div', { className: 'hs-org-tile-status' }, h('i', { className: `hs-demo-dot is-${m.status}` }), ORG_STATUS[m.status][0]) : null))),
    ))),
  )
}

function OrgDirectory({ nodes, members, edges, pitch, search, displayName, visibleProfiles, personMatch, openPerson, showMemberPreview, dirNode, setDirNode, dirStatus, setDirStatus, dirSort, setDirSort, childrenOf, byId, ORG_STATUS }) {
  const nodeIds = new Set(dirNode === 'all' ? nodes.map((n) => n.id) : (() => { const ids = new Set([dirNode]); let changed = true; while (changed) { changed = false; for (const n of nodes) if (n.parent_id && ids.has(n.parent_id) && !ids.has(n.id)) { ids.add(n.id); changed = true } } return [...ids] })())
  let rows = members.filter((m) => nodeIds.has(m.node_id) && (dirStatus === 'all' || m.status === dirStatus) && (!search.trim() || personMatch(m)))
  rows = [...rows].sort((a, b) => { let va = '', vb = ''; if (dirSort.key === 'name') { va = displayName(a); vb = displayName(b) } else if (dirSort.key === 'title') { va = a.title; vb = b.title } else { va = a.status; vb = b.status } ; if (va === vb) return 0; return (va > vb ? 1 : -1) * (dirSort.asc ? 1 : -1) })
  const head = (key, label) => h('th', null, h('button', { type: 'button', className: 'hs-org-dir-sort', onClick: () => { if (dirSort.key === key) setDirSort({ ...dirSort, asc: !dirSort.asc }); else setDirSort({ key, asc: true }) } }, label, dirSort.key === key ? (dirSort.asc ? ' ↑' : ' ↓') : ''))
  return h('div', { className: 'hs-org-matrix-wrap' },
    h('div', { className: 'hs-row hs-wrap', style: { gap: 7, marginBottom: 10 } },
      h('div', { style: { width: 190 } }, h(Select, { value: dirNode, onChange: setDirNode, options: [{ value: 'all', label: '全部部门 / Pod' }, ...nodes.map((n) => ({ value: n.id, label: n.name }))] })),
      h('div', { style: { width: 120 } }, h(Select, { value: dirStatus, onChange: setDirStatus, options: [{ value: 'all', label: '全部状态' }, ...Object.entries(ORG_STATUS).map(([id, meta]) => ({ value: id, label: meta[0] }))] })),
      h('span', { className: 'hs-spacer' }), h('span', { className: 'hs-small hs-muted' }, `显示 ${rows.length} / ${members.length} 人`),
    ),
    h('table', { className: 'hs-org-table' }, h('thead', null, h('tr', null, head('name', '姓名'), h('th', null, '所属部门'), head('title', '职级 / 头衔'), head('status', '状态'), h('th', null, '主页'), h('th', null, '标签'), h('th', null, '关系'))),
      h('tbody', null, rows.length === 0 ? h('tr', null, h('td', { colSpan: 7, className: 'hs-org-table-empty' }, '没有匹配的成员')) : rows.map((m) => { const node = byId.get(m.node_id); const rel = edges.filter((e) => (e.from_type === 'person' && e.from_id === m.id) || (e.to_type === 'person' && e.to_id === m.id)).length; return h('tr', { key: m.id, onClick: (event) => openPerson(m, event), onDoubleClick: () => showMemberPreview(m), style: { cursor: 'pointer' } }, h('td', { className: 'hs-org-table-title' }, displayName(m)), h('td', null, node?.name || '—'), h('td', null, m.title || '—'), h('td', null, h('span', { className: cls('hs-org-dir-status', `is-${m.status}`) }, ORG_STATUS[m.status][0])), h('td', null, visibleProfiles(m).length ? '主' : m.homepage_meta ? '档案' : '—'), h('td', null, (m.tags || []).join(' / ') || '—'), h('td', null, rel ? `${rel} 条` : '—')) })),
    ),
    h('div', { className: 'hs-small hs-muted', style: { marginTop: 8 } }, '点击成员打开右侧检查器。'),
  )
}

function OrgMemberDrawer({ api, t, entity, member, node, nodes, members, edges, memberEdges, pitch, displayName, visibleProfiles, ORG_STATUS, ORG_EDGE_TYPES, canGoBack, onBack, onClose, onEdit, onDelete, onOpenTalent, onOpenNode, onPreviewNode, onEdgeForm, onDeleteEdge }) {
  const meta = member.homepage_meta || null
  const summary = String((meta && meta.summary) || '').trim()
  const background = orgHomepageBackground(meta)
  const links = visibleProfiles(member)
  const hasHomepage = Boolean(summary || background || (meta && meta.location) || links.length)
  const manager = member.manager_member_id ? (members || []).find((entry) => entry.id === member.manager_member_id) : null
  const directReports = (members || []).filter((entry) => entry.manager_member_id === member.id)
  const [menuAnchor, setMenuAnchor] = useState(null)
  const closeMenu = () => setMenuAnchor(null)
  const afterMenu = (action) => () => { closeMenu(); action() }
  const otherEnd = (edge) => {
    const other = edge.from_type === 'person' && edge.from_id === member.id
      ? { type: edge.to_type, id: edge.to_id }
      : { type: edge.from_type, id: edge.from_id }
    if (other.type === 'node') return (nodes.find((entry) => entry.id === other.id) || {}).name || '节点'
    const person = (members || []).find((entry) => entry.id === other.id)
    return person ? displayName(person) : '成员'
  }
  return h(React.Fragment, null,
    h('div', { className: 'hs-org-inspector-head' },
      canGoBack ? h('button', { type: 'button', className: 'hs-org-inspector-back', onClick: onBack }, h(Icon, { name: 'chevronLeft', size: 14 }), '返回') : null,
      h('div', { className: 'hs-org-inspector-head-main' },
        h('h3', null, displayName(member)),
        h('div', { className: 'hs-small hs-muted' }, [member.title, node?.name].filter(Boolean).join(' · ')),
      ),
      h('div', { className: 'hs-org-inspector-actions' },
        h(IconBtn, { name: 'more', label: '成员操作', active: Boolean(menuAnchor), onClick: (event) => setMenuAnchor(menuAnchor ? null : event.currentTarget) }),
        h(IconBtn, { name: 'close', label: '关闭', onClick: onClose }),
      ),
    ),
    menuAnchor ? h(Popover, { anchor: menuAnchor, onClose: closeMenu, width: 190, align: 'right' },
      h('button', { type: 'button', className: 'hs-menu-item', onClick: afterMenu(onEdit) }, h(Icon, { name: 'edit', size: 14 }), '编辑成员'),
      h('button', { type: 'button', className: 'hs-menu-item is-danger', onClick: afterMenu(onDelete) }, h(Icon, { name: 'trash', size: 14 }), '移除成员'),
    ) : null,
    h('div', { className: 'hs-org-inspector-body' },
      h('div', { className: 'hs-col', style: { gap: 12 } },
        summary ? h('div', { className: 'hs-org-member-summary' }, summary) : null,
        h('div', { className: 'hs-org-drawer-facts' },
          h('div', null, h('span', null, '所属节点'), node ? h('button', { type: 'button', className: 'hs-org-linkbtn', onClick: (event) => onOpenNode(event), onDoubleClick: onPreviewNode }, node.name) : h('strong', null, '—')),
          h('div', null, h('span', null, '状态'), h('strong', null, pitch === 'internal' ? ORG_STATUS[member.status][0] : '已脱敏')),
          h('div', null, h('span', null, '直属上级'), manager ? h('strong', null, displayName(manager)) : h('strong', null, member.manager_member_id ? '成员不可用' : '—')),
          h('div', null, h('span', null, '直属下属'), h('strong', null, `${directReports.length} 人`)),
        ),
        (member.tags || []).length ? h('div', { className: 'hs-row hs-wrap', style: { gap: 5 } }, member.tags.map((tag) => h('span', { key: tag, className: 'hs-md-tag' }, tag))) : null,
        links.length ? h('section', { className: 'hs-org-inspector-section' },
          h('div', { className: 'hs-org-section-head' },
            h('strong', null, '主页'), h('span', { className: 'hs-org-count-badge' }, links.length), h('span', { className: 'hs-spacer' }),
            h(Btn, { size: 'small', icon: 'edit', onClick: onEdit }, '编辑'),
          ),
          h('div', { className: 'hs-org-homepage-links' }, links.map((pf, index) => pf.url
            ? h('a', { key: index, href: pf.url, target: '_blank', rel: 'noreferrer', className: 'hs-org-homepage-link', title: pf.url }, h(Icon, { name: 'link', size: 12 }), h('span', null, pf.platform || pf.url))
            : h('span', { key: index, className: 'hs-org-homepage-link' }, h(Icon, { name: 'link', size: 12 }), h('span', null, pf.platform || '主页')),
          )),
        ) : null,
        background || (meta && meta.location) ? h('details', { className: 'hs-org-homepage-more' },
          h('summary', null, '更多背景'),
          h('div', { className: 'hs-org-homepage-more-body' },
            meta && meta.location ? h('div', { className: 'hs-small hs-muted' }, meta.location) : null,
            background ? h('div', { className: 'hs-small', style: { whiteSpace: 'pre-wrap' } }, background) : null,
          ),
        ) : null,
        hasHomepage ? null : h('button', { type: 'button', className: 'hs-org-linkbtn', onClick: onEdit }, '补充主页档案'),
        pitch === 'internal' && member.internal_note ? h('div', { className: 'hs-org-drawer-note' }, h('div', { className: 'hs-small hs-muted' }, '内部备注'), h('div', { className: 'hs-small', style: { whiteSpace: 'pre-wrap', marginTop: 3 } }, member.internal_note)) : null,
        member.talent_id ? h(Btn, { size: 'small', icon: 'link', onClick: onOpenTalent }, '关联人才档案') : null,
        h('section', { className: 'hs-org-inspector-section' },
          h('div', { className: 'hs-org-section-head' },
            h('strong', null, '跨组关系'), h('span', { className: 'hs-org-count-badge' }, memberEdges.length), h('span', { className: 'hs-spacer' }),
            h(Btn, { size: 'small', icon: 'plus', onClick: () => onEdgeForm({ fromType: 'person', fromId: member.id, toType: 'node', toId: '', type: 'dotted_report', label: '' }) }, '添加关系'),
          ),
          memberEdges.length ? memberEdges.map((edge) => h('div', { key: edge.id, className: 'hs-org-edge-row' },
            h('span', { className: 'hs-small' }, `${ORG_EDGE_TYPES[edge.type] || edge.type} → ${otherEnd(edge)}`),
            edge.label ? h('span', { className: 'hs-small hs-muted' }, edge.label) : null,
            h('span', { className: 'hs-spacer' }),
            h(IconBtn, { name: 'trash', size: 12, label: '删除关系', onClick: () => onDeleteEdge(edge.id) }),
          )) : h('div', { className: 'hs-org-section-empty' }, '暂无跨组关系'),
        ),
      ),
    ),
  )
}

function OrgNodeDrawer({ node, members, otherMembers = [], allMembers, nodes, edges, childNodes, pitch, displayName, openPerson, showMemberPreview, openNode, showNodePreview, onAddMember, onAddChild, onEdit, onDelete, onEdgeForm, onCollapse, onPromoteLead, leadBusy, canGoBack, onBack, onClose }) {
  const [menuAnchor, setMenuAnchor] = useState(null)
  const closeMenu = () => setMenuAnchor(null)
  const afterMenu = (action) => () => { closeMenu(); action() }
  const rel = edges.filter((e) => (e.from_type === 'node' && e.from_id === node.id) || (e.to_type === 'node' && e.to_id === node.id))
  const parentNode = node.parent_id ? nodes.find((entry) => entry.id === node.parent_id) : null
  const leadMember = orgLeadMember(node, (allMembers && allMembers.length) ? allMembers : members)
  const legacyLead = !leadMember && !node.lead_member_id ? String(node.lead_note || '').trim() : ''
  const leadSummary = leadMember ? `负责人：${displayName(leadMember)}` : (node.lead_member_id ? '负责人成员暂不可用' : legacyLead ? `原负责人：${legacyLead}` : '未指定负责人')
  const parentLead = parentNode ? orgLeadMember(parentNode, allMembers || members) : null
  const leadManager = leadMember && leadMember.manager_member_id ? (allMembers || members || []).find((member) => member.id === leadMember.manager_member_id) : null
  const leadMismatch = Boolean(leadMember && parentLead && leadMember.id !== parentLead.id && leadMember.manager_member_id !== parentLead.id)
  const endpointName = (type, id) => {
    if (type === 'node') return (nodes.find((entry) => entry.id === id) || {}).name || '节点'
    const person = (allMembers || members || []).find((entry) => entry.id === id)
    return person ? displayName(person) : '成员'
  }
  return h(React.Fragment, null,
    h('div', { className: 'hs-org-inspector-head' },
      canGoBack ? h('button', { type: 'button', className: 'hs-org-inspector-back', onClick: onBack }, h(Icon, { name: 'chevronLeft', size: 14 }), '返回') : null,
      h('div', { className: 'hs-org-inspector-head-main' },
        h('span', { className: 'hs-org-node-kind' }, !node.parent_id ? '公司' : node.is_pod ? '虚拟小组 · Pod' : '部门'),
        h('h3', null, node.name),
        h('div', { className: 'hs-small hs-muted' }, `${leadSummary} · ${members.length} 名直属汇报`),
        parentNode ? h('button', { type: 'button', className: 'hs-org-parent-link', onClick: (event) => openNode(parentNode, event), onDoubleClick: () => showNodePreview(parentNode) }, `上级节点：${parentNode.name}`) : null,
      ),
      h('div', { className: 'hs-org-inspector-actions' },
        h(IconBtn, { name: 'more', label: '节点操作', active: Boolean(menuAnchor), onClick: (event) => setMenuAnchor(menuAnchor ? null : event.currentTarget) }),
        h(IconBtn, { name: 'close', label: '关闭', onClick: onClose }),
      ),
    ),
    menuAnchor ? h(Popover, { anchor: menuAnchor, onClose: closeMenu, width: 190, align: 'right' },
      h('button', { type: 'button', className: 'hs-menu-item', onClick: afterMenu(onEdit) }, h(Icon, { name: 'edit', size: 14 }), '编辑节点'),
      h('button', { type: 'button', className: 'hs-menu-item', onClick: afterMenu(onCollapse) }, h(Icon, { name: 'flow', size: 14 }), node.collapsed ? '展开下级' : '收起下级'),
      h('button', { type: 'button', className: 'hs-menu-item is-danger', onClick: afterMenu(onDelete) }, h(Icon, { name: 'trash', size: 14 }), '删除节点及下级'),
    ) : null,
    h('div', { className: 'hs-org-inspector-body' },
      h('section', { className: 'hs-org-inspector-section' },
        h('div', { className: 'hs-org-section-head' },
          h('strong', null, '负责人'), h('span', { className: 'hs-spacer' }),
          h(Btn, { size: 'small', icon: 'edit', onClick: onEdit }, leadMember ? '更换' : '选择'),
        ),
        leadMember ? h('button', { type: 'button', className: 'hs-org-person-row', onClick: (event) => openPerson(leadMember, event), onDoubleClick: () => showMemberPreview(leadMember) },
          h('i', { className: `hs-demo-dot is-${leadMember.status}` }),
          h('span', { style: { flex: 1, textAlign: 'left' } }, displayName(leadMember)),
          h('span', { className: 'hs-small hs-muted' }, leadMember.title || '成员'),
        ) : node.lead_member_id ? h('div', { className: 'hs-org-section-empty' }, '负责人成员暂不可用，可重新选择')
          : legacyLead ? h('div', { className: 'hs-org-lead-legacy' },
            h('div', { className: 'hs-org-lead-legacy-text' },
              h('div', { className: 'hs-small hs-muted' }, '原负责人记录'),
              h('strong', { className: 'hs-small' }, legacyLead),
            ),
            h(Btn, { size: 'small', icon: 'plus', onClick: onPromoteLead, disabled: leadBusy }, leadBusy ? '处理中…' : '转为负责人成员'),
          ) : h('div', { className: 'hs-org-section-empty' }, '未指定负责人'),
        leadMismatch ? h('div', { className: 'hs-org-line-warning' }, leadManager ? `负责人未直接向 ${displayName(parentLead)} 汇报` : leadMember.manager_member_id ? '负责人的直属上级成员暂不可用' : `负责人尚未设置直属上级（上级负责人：${displayName(parentLead)}）`) : null,
      ),
      h('div', { className: 'hs-org-inspector-notes' },
        node.pitch_summary ? h('div', { className: 'hs-org-drawer-note' }, h('div', { className: 'hs-small hs-muted' }, 'Pitch 摘要'), h('div', { className: 'hs-small', style: { marginTop: 3 } }, node.pitch_summary)) : null,
        pitch === 'internal' && node.internal_note ? h('div', { className: 'hs-org-drawer-note' }, h('div', { className: 'hs-small hs-muted' }, '内部备注'), h('div', { className: 'hs-small', style: { whiteSpace: 'pre-wrap', marginTop: 3 } }, node.internal_note)) : null,
      ),
      h('section', { className: 'hs-org-inspector-section' },
        h('div', { className: 'hs-org-section-head' },
          h('strong', null, '直属汇报'), h('span', { className: 'hs-org-count-badge' }, members.length), h('span', { className: 'hs-spacer' }),
          h(Btn, { size: 'small', icon: 'plus', onClick: onAddMember }, '添加成员'),
        ),
        members.length ? members.map((m) => h('button', { key: m.id, type: 'button', className: 'hs-org-person-row', onClick: (event) => openPerson(m, event), onDoubleClick: () => showMemberPreview(m) }, h('i', { className: `hs-demo-dot is-${m.status}` }), h('span', { style: { flex: 1, textAlign: 'left' } }, displayName(m)), h('span', { className: 'hs-small hs-muted' }, m.title))) : h('div', { className: 'hs-org-section-empty' }, '暂无直属汇报'),
      ),
      otherMembers.length ? h('section', { className: 'hs-org-inspector-section' },
        h('div', { className: 'hs-org-section-head' },
          h('strong', null, '其他归属成员'), h('span', { className: 'hs-org-count-badge' }, otherMembers.length), h('span', { className: 'hs-spacer' }),
        ),
        otherMembers.map((m) => h('button', { key: m.id, type: 'button', className: 'hs-org-person-row', onClick: (event) => openPerson(m, event), onDoubleClick: () => showMemberPreview(m) }, h('i', { className: `hs-demo-dot is-${m.status}` }), h('span', { style: { flex: 1, textAlign: 'left' } }, displayName(m)), h('span', { className: 'hs-small hs-muted' }, m.title || '成员'))),
      ) : null,
      h('section', { className: 'hs-org-inspector-section' },
        h('div', { className: 'hs-org-section-head' },
          h('strong', null, '下级部门'), h('span', { className: 'hs-org-count-badge' }, childNodes.length), h('span', { className: 'hs-spacer' }),
          h(Btn, { size: 'small', icon: 'plus', onClick: onAddChild }, '添加子节点'),
        ),
        childNodes.length ? childNodes.map((c) => { const childLead = orgLeadMember(c, allMembers || members); return h('button', { key: c.id, type: 'button', className: 'hs-org-person-row', onClick: (event) => openNode(c, event), onDoubleClick: () => showNodePreview(c) }, h(Icon, { name: 'flow', size: 13 }), h('span', { style: { flex: 1, textAlign: 'left' } }, c.name), h('span', { className: 'hs-small hs-muted' }, childLead ? `负责人 ${displayName(childLead)}` : '未指定负责人')) }) : h('div', { className: 'hs-org-section-empty' }, '暂无下级部门'),
      ),
      h('section', { className: 'hs-org-inspector-section' },
        h('div', { className: 'hs-org-section-head' },
          h('strong', null, '关系'), h('span', { className: 'hs-org-count-badge' }, rel.length), h('span', { className: 'hs-spacer' }),
          h(Btn, { size: 'small', icon: 'link', onClick: onEdgeForm }, '新增关系'),
        ),
        rel.length ? rel.map((e) => h('div', { key: e.id, className: 'hs-org-edge-row' },
          h('span', { className: 'hs-small' }, `${endpointName(e.from_type, e.from_id)} → ${endpointName(e.to_type, e.to_id)}`),
          h('span', { className: 'hs-small hs-muted' }, `${ORG_EDGE_TYPES[e.type] || e.type}${e.label ? ` · ${e.label}` : ''}`),
        )) : h('div', { className: 'hs-org-section-empty' }, '暂无关系'),
      ),
    ),
  )
}

function OrgForm({ form, setForm, nodes, members, entityId, api, t, saveNode, saveMember, saveEdge, byId }) {
  const data = form.data || {}
  const set = (patch) => setForm({ ...form, data: { ...data, ...patch } })
  const field = (label, control) => h('div', { className: 'hs-field' }, h('label', null, label), control)
  const creatingLead = Object.prototype.hasOwnProperty.call(data, 'newLeadName')
  const leadValue = data.lead_member_id ?? data.leadMemberId ?? ''
  const leadOptions = [
    { value: '', label: '未指定' },
    { value: '__new__', label: '＋ 新增负责人…' },
    ...members.map((member) => ({ value: member.id, label: [member.name, member.title, byId.get(member.node_id)?.name].filter(Boolean).join(' · ') })),
    ...(leadValue && !members.some((member) => member.id === leadValue) ? [{ value: leadValue, label: '负责人成员不可用' }] : []),
  ]
  const changeLead = (value) => {
    const nextData = { ...data, lead_member_id: value === '__new__' ? null : (value || null), leadMemberId: value === '__new__' ? null : (value || null) }
    if (value === '__new__') {
      nextData.newLeadName = ''
      nextData.newLeadTitle = ''
    } else {
      delete nextData.newLeadName
      delete nextData.newLeadTitle
    }
    setForm({ ...form, data: nextData })
  }
  const managerValue = data.manager_member_id ?? data.managerMemberId ?? ''
  const managerOptions = [
    { value: '', label: '未指定' },
    ...members.filter((member) => member.id !== data.id).map((member) => ({ value: member.id, label: [member.name, member.title, byId.get(member.node_id)?.name].filter(Boolean).join(' · ') })),
    ...(managerValue && !members.some((member) => member.id === managerValue) ? [{ value: managerValue, label: '直属上级成员不可用' }] : []),
  ]
  const toast = useToast()
  const [busy, setBusy] = useState(false)
  const [summaryBusy, setSummaryBusy] = useState(false)
  const homepage = data.homepage && typeof data.homepage === 'object' ? data.homepage : {}
  const links = Array.isArray(data.links) ? data.links : []
  const changeMemberNode = (value) => {
    const nextLead = orgLeadMember(byId.get(value), members)?.id || ''
    const patch = { node_id: value, nodeId: value }
    if (!data.id && nextLead) patch.manager_member_id = nextLead
    set(patch)
  }
  const updateHomepage = (patch) => set({ homepage: { ...homepage, ...patch } })
  const updateLink = (index, patch) => set({ links: links.map((entry, i) => i === index ? { ...(entry || {}), ...patch } : entry) })
  const addLink = () => set({ links: [...links, { platform: '', url: '' }] })
  const removeLink = (index) => set({ links: links.filter((_, i) => i !== index) })
  const cancel = () => { if (!busy && !summaryBusy) setForm(null) }
  const submit = async () => {
    if (busy || summaryBusy) return
    if (form.kind === 'node') {
      const newLeadName = String(data.newLeadName || '').trim()
      if (creatingLead && !newLeadName) { toast('请先填写新负责人姓名，或把负责人改回已有成员', 'error'); return }
      const nodePayload = {
        id: data.id,
        parentId: data.parent_id ?? data.parentId ?? null,
        name: data.name,
        leadNote: data.lead_note ?? data.leadNote,
        leadMemberId: creatingLead ? null : (data.lead_member_id ?? data.leadMemberId ?? null),
        pitchSummary: data.pitch_summary ?? data.pitchSummary,
        internalNote: data.internal_note ?? data.internalNote,
        isPod: data.is_pod ?? data.isPod,
        collapsed: data.collapsed,
      }
      if (creatingLead) {
        nodePayload.newLeadName = newLeadName
        nodePayload.newLeadTitle = String(data.newLeadTitle || '').trim()
      }
      setBusy(true)
      try { await saveNode(nodePayload) } finally { setBusy(false) }
      return
    }
    if (form.kind === 'edge') {
      setBusy(true)
      try { await saveEdge({ id: data.id, fromType: data.from_type || data.fromType, fromId: data.from_id || data.fromId, toType: data.to_type || data.toType, toId: data.to_id || data.toId, type: data.type, label: data.label }) } finally { setBusy(false) }
      return
    }
    const homepage = data.homepage && typeof data.homepage === 'object' ? data.homepage : {}
    const summary = String(homepage.summary || '').trim()
    const homepageMeta = {
      ...homepage,
      summary,
      background: String(homepage.background || '').trim(),
      location: String(homepage.location || '').trim(),
    }
    if (summary) {
      homepageMeta.summary_source = homepage.summary_source || 'manual'
      homepageMeta.summary_confirmed_at = new Date().toISOString()
    } else {
      delete homepageMeta.summary_source
      delete homepageMeta.summary_source_url
      delete homepageMeta.summary_talent_id
      delete homepageMeta.summary_generated_at
      delete homepageMeta.summary_confirmed_at
    }
    const homepageHasContent = Object.entries(homepageMeta).some(([key, value]) => !key.startsWith('summary_') && value !== '' && value !== null && value !== undefined && (!Array.isArray(value) || value.length > 0))
    const homepageMetaPayload = homepageHasContent ? homepageMeta : null
    const profiles = []
    for (const entry of Array.isArray(data.links) ? data.links : (Array.isArray(data.profiles) ? data.profiles : [])) {
      const platform = String((entry && entry.platform) || '').trim()
      const rawUrl = String((entry && entry.url) || '').trim()
      if (!platform && !rawUrl) continue
      const url = orgNormalizeLinkUrl(rawUrl)
      if (url && !/^https?:\/\//i.test(url)) { toast('主页链接需为 http 或 https 地址', 'error'); return }
      profiles.push({ ...(entry || {}), platform, url })
    }
    setBusy(true)
    try {
      await saveMember({
        id: data.id, nodeId: data.node_id || data.nodeId, name: data.name, title: data.title, status: data.status,
        tags: data.tagsText ?? data.tags ?? '', isPublic: Boolean(data.is_public ?? data.isPublic), internalNote: data.internal_note ?? data.internalNote ?? '',
        profiles, homepageMeta: homepageMetaPayload, talentId: data.talent_id || data.talentId || null, managerMemberId: data.manager_member_id ?? data.managerMemberId ?? null,
      })
    } finally { setBusy(false) }
  }
  const generateSummary = async () => {
    if (summaryBusy || busy) return
    if (!String(data.name || '').trim()) { toast('请先填写成员姓名', 'error'); return }
    setSummaryBusy(true)
    try {
      const result = await api.call('org/member/summary', {
        entityId,
        member: {
          name: data.name,
          title: data.title || '',
          nodeId: data.node_id || data.nodeId || '',
          tags: String(data.tagsText ?? (data.tags || []).join(', ') ?? '').split(/[,，、\n]/).map((tag) => tag.trim()).filter(Boolean),
          internalNote: data.internal_note ?? data.internalNote ?? '',
          talentId: data.talent_id || data.talentId || null,
          profiles: (Array.isArray(data.links) ? data.links : []).filter((entry) => entry && (entry.platform || entry.url)).map((entry) => ({ ...entry, url: orgNormalizeLinkUrl(entry.url) })),
        },
      })
      const generated = String((result && result.summary) || '').trim()
      if (!generated) throw new Error('AI 没有返回有效简介')
      setForm((previous) => {
        if (!previous || previous.kind !== 'member') return previous
        const current = previous.data || {}
        const currentHomepage = current.homepage && typeof current.homepage === 'object' ? current.homepage : {}
        return {
          ...previous,
          data: {
            ...current,
            homepage: {
              ...currentHomepage,
              summary: generated,
              summary_source: result.source || 'role',
              summary_source_url: result.sourceUrl || '',
              summary_talent_id: result.sourceTalentId || '',
              summary_generated_at: result.generatedAt || new Date().toISOString(),
              summary_confirmed_at: null,
            },
          },
        }
      })
      toast('简介已生成，可继续修改')
    } catch (error) {
      toast(String((error && error.message) || error), 'error')
    } finally { setSummaryBusy(false) }
  }
  const owningNode = form.kind === 'node' ? byId.get(data.parent_id ?? data.parentId) : form.kind === 'member' ? byId.get(data.node_id || data.nodeId) : null
  const title = form.kind === 'node'
    ? (data.id ? '编辑组织节点' : '新增子节点')
    : form.kind === 'member'
      ? (data.id ? '编辑成员' : '新增成员')
      : '新增关系'
  const subtitle = form.kind === 'node'
    ? (owningNode ? `上级节点：${owningNode.name}` : (data.id ? '公司（无上级）' : '不设上级，将创建公司'))
    : form.kind === 'member'
      ? (owningNode ? `所属节点：${owningNode.name}` : '请选择所属节点')
      : '关系保存后会显示在当前对象的关系列表中'
  return h(React.Fragment, null,
    h('div', { className: 'hs-org-inspector-head' },
      h('button', { type: 'button', className: 'hs-org-inspector-back', onClick: cancel, disabled: busy || summaryBusy }, h(Icon, { name: 'chevronLeft', size: 14 }), '返回'),
      h('div', { className: 'hs-org-inspector-head-main' }, h('h3', null, title), h('div', { className: 'hs-small hs-muted' }, subtitle)),
    ),
    h('div', { className: 'hs-org-inspector-body' },
      form.kind === 'node' ? h('div', { className: 'hs-org-form' },
        field('节点名称', h(Input, { value: data.name || '', onChange: (v) => set({ name: v }), autoFocus: true })),
        field('负责人', h('div', { className: 'hs-org-lead-picker' },
          h(Select, { value: creatingLead ? '__new__' : leadValue, onChange: changeLead, options: leadOptions }),
          creatingLead ? h('div', { className: 'hs-org-new-lead' },
            h('div', { className: 'hs-org-new-lead-fields' },
              h(Input, { value: data.newLeadName || '', onChange: (v) => set({ newLeadName: v }), placeholder: '新负责人姓名（必填）', autoFocus: true }),
              h(Input, { value: data.newLeadTitle || '', onChange: (v) => set({ newLeadTitle: v }), placeholder: '职务 / 头衔（可选）' }),
            ),
            h('div', { className: 'hs-org-new-lead-foot' },
              h('span', { className: 'hs-tiny hs-muted' }, '保存节点时会同时创建这位成员，并设为负责人。'),
              h('span', { className: 'hs-spacer' }),
              h('button', { type: 'button', className: 'hs-org-linkbtn', onClick: () => changeLead('') }, '取消新增'),
            ),
          ) : null,
        )),
        field('上级节点', h(Select, { value: data.parent_id ?? data.parentId ?? '', onChange: (v) => set({ parent_id: v || null, parentId: v || null }), options: [{ value: '', label: '无（根节点）' }, ...nodes.filter((n) => n.id !== data.id).map((n) => ({ value: n.id, label: n.name }))] })),
        h('details', { className: 'hs-org-form-advanced', open: Boolean(data.pitch_summary || data.pitchSummary || data.internal_note || data.internalNote || data.is_pod || data.isPod) },
          h('summary', null, '补充信息（Pitch / 内部备注）'),
          h('div', { className: 'hs-col', style: { gap: 9, marginTop: 8 } },
            field('Pitch 摘要', h(TextArea, { value: data.pitch_summary ?? data.pitchSummary ?? '', onChange: (v) => set({ pitch_summary: v }), rows: 3 })),
            field('内部备注', h(TextArea, { value: data.internal_note ?? data.internalNote ?? '', onChange: (v) => set({ internal_note: v }), rows: 3 })),
            h('label', { className: 'hs-row', style: { gap: 6 } }, h('input', { type: 'checkbox', checked: Boolean(data.is_pod ?? data.isPod), onChange: (e) => set({ is_pod: e.target.checked, isPod: e.target.checked }) }), h('span', { className: 'hs-small' }, '虚拟小组（Pod）')),
          ),
        ),
      ) : form.kind === 'member' ? h('div', { className: 'hs-org-form' },
        h('div', { className: 'hs-row', style: { gap: 10 } }, field('姓名', h(Input, { value: data.name || '', onChange: (v) => set({ name: v }), autoFocus: true })), field('职级 / 头衔', h(Input, { value: data.title || '', onChange: (v) => set({ title: v }) }))),
        field('所属节点', h(Select, { value: data.node_id || data.nodeId || '', onChange: changeMemberNode, options: nodes.map((n) => ({ value: n.id, label: n.name })) })),
        field('直属上级', h(Select, { value: managerValue, onChange: (v) => set({ manager_member_id: v || null, managerMemberId: v || null }), options: managerOptions })),
        h('div', { className: 'hs-row', style: { gap: 10 } }, field('跟进状态', h(Select, { value: data.status || 'uncontacted', onChange: (v) => set({ status: v }), options: Object.entries(ORG_STATUS).map(([id, m]) => ({ value: id, label: m[0] })) })), field('领域标签', h(Input, { value: data.tagsText ?? (data.tags || []).join(', '), onChange: (v) => set({ tagsText: v }) }))),
        h('div', { className: 'hs-org-form-section' },
          h('div', { className: 'hs-org-form-section-head' },
            h('label', null, '一句话介绍'),
            h('span', { className: 'hs-spacer' }),
            h(Btn, { size: 'small', icon: 'sparkles', onClick: generateSummary, disabled: summaryBusy || busy || !String(data.name || '').trim() }, summaryBusy ? '生成中…' : (String(homepage.summary || '').trim() ? '重新生成' : 'AI 生成简介')),
          ),
          h(TextArea, { value: homepage.summary || '', onChange: (v) => updateHomepage({ summary: v }), rows: 3, disabled: summaryBusy, placeholder: '一句话说明他是谁、负责什么' }),
        ),
        h('datalist', { id: 'hs-org-profile-platforms' }, ['LinkedIn', '脉脉', 'GitHub', '公司主页', '个人主页'].map((platform) => h('option', { key: platform, value: platform }))),
        h('div', { className: 'hs-org-form-section' },
          h('div', { className: 'hs-org-form-section-head' },
            h('label', null, '主页链接'),
            h('span', { className: 'hs-spacer' }),
            h(Btn, { size: 'small', icon: 'plus', onClick: addLink }, '添加链接'),
          ),
          links.length ? h('div', { className: 'hs-org-link-rows' }, links.map((entry, index) => h('div', { key: index, className: 'hs-org-link-row' },
            h(Input, { value: entry.platform || '', onChange: (v) => updateLink(index, { platform: v }), placeholder: '平台', list: 'hs-org-profile-platforms' }),
            h(Input, { value: entry.url || '', onChange: (v) => updateLink(index, { url: v }), placeholder: 'https://…' }),
            h(IconBtn, { name: 'trash', size: 12, label: '删除链接', onClick: () => removeLink(index) }),
          ))) : null,
        ),
        h('details', { className: 'hs-org-form-advanced', open: Boolean(homepage.location || homepage.background) },
          h('summary', null, '更多背景'),
          h('div', { className: 'hs-col', style: { gap: 9, marginTop: 8 } },
            field('所在地', h(Input, { value: homepage.location || '', onChange: (v) => updateHomepage({ location: v }) })),
            field('背景摘要', h(TextArea, { value: homepage.background || '', onChange: (v) => updateHomepage({ background: v }), rows: 4, placeholder: '教育、经历、关注亮点等' })),
          ),
        ),
        field('内部备注', h(TextArea, { value: data.internal_note ?? data.internalNote ?? '', onChange: (v) => set({ internal_note: v }), rows: 3 })),
        field('关联人才', h(EntityRefPicker, { api, type: 'talent', value: data.talent_id ? { id: data.talent_id, label: orgTalentLabel(data) } : null, onChange: (v) => set({ talent_id: v && v.id ? v.id : null, talent_name: v && v.label ? v.label : '' }), t })),
        h('details', { className: 'hs-org-form-advanced', open: Boolean(data.is_public ?? data.isPublic) },
          h('summary', null, '展示设置'),
          h('label', { className: 'hs-row', style: { gap: 6, marginTop: 8 } }, h('input', { type: 'checkbox', checked: Boolean(data.is_public ?? data.isPublic), onChange: (e) => set({ is_public: e.target.checked, isPublic: e.target.checked }) }), h('span', { className: 'hs-small' }, '公开人物（强脱敏保留姓名）')),
        ),
      ) : h('div', { className: 'hs-org-form' },
        field('起点', h('div', { className: 'hs-row', style: { gap: 6 } }, h(Select, { value: data.from_type || data.fromType || 'person', onChange: (v) => set({ from_type: v, fromType: v }), options: [{ value: 'person', label: '成员' }, { value: 'node', label: '节点' }] }), h(Select, { value: data.from_id || data.fromId || '', onChange: (v) => set({ from_id: v, fromId: v }), options: (data.from_type || data.fromType) === 'node' ? nodes.map((n) => ({ value: n.id, label: n.name })) : members.map((m) => ({ value: m.id, label: m.name })) }))),
        field('终点', h('div', { className: 'hs-row', style: { gap: 6 } }, h(Select, { value: data.to_type || data.toType || 'node', onChange: (v) => set({ to_type: v, toType: v }), options: [{ value: 'node', label: '节点' }, { value: 'person', label: '成员' }] }), h(Select, { value: data.to_id || data.toId || '', onChange: (v) => set({ to_id: v, toId: v }), options: (data.to_type || data.toType) === 'node' ? nodes.map((n) => ({ value: n.id, label: n.name })) : members.map((m) => ({ value: m.id, label: m.name })) }))),
        field('关系类型', h(Select, { value: data.type || 'collab', onChange: (v) => set({ type: v }), options: Object.entries(ORG_EDGE_TYPES).map(([id, label]) => ({ value: id, label })) })),
        field('关系说明', h(Input, { value: data.label || '', onChange: (v) => set({ label: v }) })),
      ),
    ),
    h('div', { className: 'hs-org-inspector-foot' },
      h(Btn, { size: 'small', onClick: cancel, disabled: busy || summaryBusy }, '取消'),
      h('span', { className: 'hs-spacer' }),
      h(Btn, { size: 'small', variant: 'primary', onClick: submit, disabled: busy || summaryBusy }, busy ? '保存中…' : '保存'),
    ),
  )
}

    // ---------------------------------------------------------------- 27-pipeline-dates.js
/* Pipeline progress timestamps, reminders and the global reminder bell. */
const PIPELINE_EVENT_LABELS = { stage: '阶段变化', state: '状态变化', note: '备注', contact: '沟通', recommend: '推荐', feedback: '反馈', interview: '面试', offer: 'Offer', onboarding: '入职', archive: '归档', unarchive: '恢复归档', report: '报告', other: '进展' }

function notifyRemindersChanged() {
  if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('hiresynapse:reminders-changed'))
}

function PipelineProgressDialog({ api, pipeline, mode = 'event', targetStage = '', targetLabel = '', currentLabel = '', reminder = null, presetKind = '', autoStage = '', onClose, onSaved }) {
  const isReminder = mode === 'reminder'
  const isStage = mode === 'stage'
  const isInterviewPlan = mode === 'interviewPlan'
  const kindOptions = [['contact', '沟通'], ['recommend', '推荐'], ['feedback', '反馈'], ['interview', '面试'], ['offer', 'Offer'], ['onboarding', '入职'], ['other', '其他']]
  const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 1); tomorrow.setHours(10, 0, 0, 0)
  const [kind, setKind] = useState(isInterviewPlan ? 'interview' : isStage ? 'stage' : isReminder ? 'follow_up' : (presetKind || (reminder && reminder.kind === 'interview' ? 'interview' : 'contact')))
  const [round, setRound] = useState('一面')
  const [interviewer, setInterviewer] = useState('')
  const [advanceStage, setAdvanceStage] = useState(true)
  const [title, setTitle] = useState(isReminder ? (reminder && reminder.title) || '跟进这个流程' : isInterviewPlan ? '' : isStage ? `推进到${targetLabel || '新阶段'}` : '')
  const [note, setNote] = useState(isReminder ? (reminder && reminder.note) || '' : '')
  const [occurredAt, setOccurredAt] = useState(toLocalDateTimeInput())
  const [withReminder, setWithReminder] = useState(false)
  const [reminderTitle, setReminderTitle] = useState('')
  const [dueAt, setDueAt] = useState(toLocalDateTimeInput(tomorrow))
  const [leadMinutes, setLeadMinutes] = useState(() => reminder && reminder.remind_at ? Math.max(0, Math.round((new Date(reminder.due_at).getTime() - new Date(reminder.remind_at).getTime()) / 60000)) : 5)
  const [busy, setBusy] = useState(false)
  const toast = useToast()
  const setTimePreset = (offsetMs) => setOccurredAt(toLocalDateTimeInput(new Date(Date.now() + offsetMs)))
  const leadSelect = h(Select, { value: String(leadMinutes), onChange: (value) => setLeadMinutes(Number(value)), options: [{ value: '0', label: '到期时提醒' }, { value: '5', label: '提前 5 分钟' }, { value: '15', label: '提前 15 分钟' }, { value: '30', label: '提前 30 分钟' }, { value: '60', label: '提前 1 小时' }, { value: '1440', label: '提前 1 天' }] })

  const submit = async () => {
    if (!isReminder && !String(title || '').trim() && !String(note || '').trim()) { toast('请填写进展内容', 'error'); return }
    if (isReminder && !dueAt) { toast('请选择提醒时间', 'error'); return }
    setBusy(true)
    try {
      if (isReminder) {
        await api.call('pipelines/reminder/save', { id: reminder && reminder.id, pipelineId: pipeline.id, kind, title: title || '跟进这个流程', note, dueAt: new Date(dueAt).toISOString(), remindAt: null, leadMinutes })
      } else if (isInterviewPlan) {
        const noteText = [note, interviewer ? `面试官：${interviewer}` : ''].filter(Boolean).join('\n')
        await api.call('pipelines/reminder/save', { pipelineId: pipeline.id, kind: 'interview', title: title || `${round}安排`, note: noteText, dueAt: new Date(dueAt).toISOString(), remindAt: null, leadMinutes })
        if (advanceStage && !['interview', 'offer', 'onboarding'].includes(pipeline.stage)) await api.call('pipelines/move', { id: pipeline.id, stage: 'interview', note: `安排${round}，${round}时间：${dueAt.replace('T', ' ')}`, title: `安排${round}`, occurredAt: new Date().toISOString() })
      } else {
        const at = new Date(occurredAt).toISOString()
        if (isStage) await api.call('pipelines/move', { id: pipeline.id, stage: targetStage, note, title, occurredAt: at })
        else {
          await api.call('pipelines/event/save', { pipelineId: pipeline.id, kind, title, note, occurredAt: at })
          if (autoStage && pipeline.stage !== autoStage) await api.call('pipelines/move', { id: pipeline.id, stage: autoStage, note, title, occurredAt: at })
        }
        if (withReminder) {
          if (!dueAt) throw new Error('请选择提醒时间')
          await api.call('pipelines/reminder/save', { pipelineId: pipeline.id, kind: kind === 'interview' ? 'interview' : 'follow_up', title: reminderTitle || title || '跟进这个流程', note, dueAt: new Date(dueAt).toISOString(), remindAt: null, leadMinutes })
        }
      }
      notifyRemindersChanged()
      await onSaved()
      onClose()
    } catch (error) { toast(String(error.message || error), 'error') } finally { setBusy(false) }
  }

  const clearReminder = async () => {
    if (!reminder) return
    setBusy(true)
    try { await api.call('pipelines/reminder/status', { id: reminder.id, status: 'dismissed' }); notifyRemindersChanged(); await onSaved(); onClose() } catch (error) { toast(String(error.message || error), 'error') } finally { setBusy(false) }
  }
  return h(Modal, { title: isReminder ? (reminder ? '编辑提醒' : '添加提醒') : isInterviewPlan ? '安排面试' : isStage ? '推进阶段' : kind === 'recommend' ? '推荐进展' : '记录进展', onClose: busy ? () => {} : onClose, width: 620, footer: [isReminder && reminder ? h(Btn, { key: 'clear', variant: 'danger', onClick: clearReminder, disabled: busy }, '清除提醒') : null, h(Btn, { key: 'c', onClick: onClose, disabled: busy }, '取消'), h(Btn, { key: 's', variant: 'primary', onClick: submit, disabled: busy }, busy ? '保存中…' : isReminder ? '保存提醒' : isInterviewPlan ? '保存面试安排' : isStage ? '确认推进' : '记录进展')] },
    h('div', { className: 'hs-col hs-progress-dialog', style: { gap: 9 } },
      isStage ? h('div', { className: 'hs-progress-stage-hint' }, h(Icon, { name: 'flow', size: 15 }), h('span', null, `当前阶段：${currentLabel || pipeline.stage} → ${targetLabel}`)) : null,
      isReminder || isInterviewPlan ? null : h('div', { className: 'hs-field' },
        h('label', null, '发生时间'),
        h(Input, { type: 'datetime-local', value: occurredAt, onChange: setOccurredAt }),
        h('div', { className: 'hs-row hs-wrap', style: { gap: 4, marginTop: 5 } },
          h('button', { type: 'button', className: 'hs-progress-quick', onClick: () => setTimePreset(0) }, '现在'),
          h('button', { type: 'button', className: 'hs-progress-quick', onClick: () => setTimePreset(-3600000) }, '1 小时前'),
          h('button', { type: 'button', className: 'hs-progress-quick', onClick: () => setTimePreset(-86400000) }, '昨天'),
        ),
      ),
      isInterviewPlan ? h('div', { className: 'hs-row', style: { gap: 8 } },
        h('div', { className: 'hs-field', style: { width: 150 } }, h('label', null, '面试轮次'), h(Select, { value: round, onChange: setRound, options: ['一面', '二面', '三面', '交叉面', 'HR面'].map((value) => ({ value, label: value })) })),
        h('div', { className: 'hs-field', style: { flex: 1 } }, h('label', null, '面试时间 *'), h(Input, { type: 'datetime-local', value: dueAt, onChange: setDueAt })),
        h('div', { className: 'hs-field', style: { width: 150 } }, h('label', null, '面试官'), h(Input, { value: interviewer, onChange: setInterviewer, placeholder: '可选' })),
      ) : isStage ? null : h('div', { className: 'hs-row', style: { gap: 8 } },
        isReminder ? h('div', { className: 'hs-field', style: { flex: 1 } }, h('label', null, '提醒类型'), h(Select, { value: kind, onChange: setKind, options: [{ value: 'follow_up', label: '跟进沟通' }, { value: 'interview', label: '面试' }, { value: 'offer', label: 'Offer' }, { value: 'onboarding', label: '入职' }, { value: 'other', label: '其他' }] })) : h('div', { className: 'hs-field', style: { width: 160 } }, h('label', null, '进展类型'), h(Select, { value: kind, onChange: setKind, options: kindOptions.map(([value, label]) => ({ value, label })) })),
        h('div', { className: 'hs-field', style: { flex: 1 } }, h('label', null, isReminder ? '提醒标题' : isInterviewPlan ? '面试安排标题' : '标题（可选）'), h(Input, { value: title, onChange: setTitle, placeholder: isReminder ? '跟进这个流程' : isInterviewPlan ? `${round}安排` : kind === 'feedback' ? '例如：收到客户反馈' : '给这次进展一个标题' })),
      ),
      h('div', { className: 'hs-field' }, h('label', null, '备注'), h(TextArea, { value: note, onChange: setNote, rows: 3, placeholder: '补充具体沟通内容、判断或后续事项…' })),
      isReminder ? h('div', { className: 'hs-field' }, h('label', null, '提醒时间'), h(Input, { type: 'datetime-local', value: dueAt, onChange: setDueAt }), h('div', { className: 'hs-row hs-wrap', style: { gap: 4, marginTop: 5 } }, h('button', { type: 'button', className: 'hs-progress-quick', onClick: () => setDueAt(toLocalDateTimeInput(new Date(Date.now() + 86400000))) }, '明天同一时间'), h('button', { type: 'button', className: 'hs-progress-quick', onClick: () => { const d = new Date(); d.setDate(d.getDate() + 3); d.setHours(10, 0, 0, 0); setDueAt(toLocalDateTimeInput(d)) } }, '3 天后 10:00'))) : null,
      isReminder || isInterviewPlan ? h('div', { className: 'hs-field' }, h('label', null, '提前提醒'), leadSelect) : null,
      isInterviewPlan ? h('label', { className: 'hs-row', style: { gap: 6 } }, h('input', { type: 'checkbox', checked: advanceStage, onChange: (event) => setAdvanceStage(event.target.checked) }), h('span', { className: 'hs-small' }, '同时进入「面试推进中」阶段')) : null,
      !isReminder && !isInterviewPlan ? h('div', { className: 'hs-progress-reminder' },
        h('label', { className: 'hs-row', style: { gap: 6, cursor: 'pointer' } }, h('input', { type: 'checkbox', checked: withReminder, onChange: (event) => setWithReminder(event.target.checked) }), h('span', { className: 'hs-small', style: { fontWeight: 650 } }, '同时设置下次提醒')),
        withReminder ? h('div', { className: 'hs-col', style: { gap: 7, marginTop: 7 } }, h('div', { className: 'hs-row', style: { gap: 8 } }, h('div', { className: 'hs-field', style: { flex: 1 } }, h('label', null, '提醒标题'), h(Input, { value: reminderTitle, onChange: setReminderTitle, placeholder: title || '跟进这个流程' })), h('div', { className: 'hs-field', style: { width: 220 } }, h('label', null, '提醒时间'), h(Input, { type: 'datetime-local', value: dueAt, onChange: setDueAt }))), h('div', { className: 'hs-field', style: { width: 160 } }, h('label', null, '提前提醒'), leadSelect)) : null,
      ) : null,
      autoStage && !isStage ? h('div', { className: 'hs-small hs-muted' }, `保存后会同时进入「${({ recommended: '已推荐', offer: 'Offer', onboarding: '待入职/保证期' })[autoStage] || autoStage}」阶段`) : null,
    ))
}

function RemindersBell({ api, t, onOpen }) {
  const [list, setList] = useState([])
  const [queueItems, setQueueItems] = useState([])
  const [anchor, setAnchor] = useState(null)
  const [busy, setBusy] = useState(false)
  const load = useCallback(async () => {
    const [reminders, queue] = await Promise.all([
      api.call('reminders/list', { status: 'pending', limit: 100 }).catch(() => []),
      api.call('queue/list', { status: 'open' }).catch(() => []),
    ])
    setList(Array.isArray(reminders) ? reminders : [])
    setQueueItems(Array.isArray(queue) ? queue : [])
  }, [api])
  useEffect(() => {
    void load()
    const timer = setInterval(load, 30000)
    const listener = () => { void load() }
    window.addEventListener('hiresynapse:reminders-changed', listener)
    window.addEventListener('hiresynapse:queue-changed', listener)
    return () => {
      clearInterval(timer)
      window.removeEventListener('hiresynapse:reminders-changed', listener)
      window.removeEventListener('hiresynapse:queue-changed', listener)
    }
  }, [load])
  const now = Date.now()
  const notifyAt = (item) => new Date(item.remind_at || item.due_at).getTime()
  const ordered = [...list].sort((a, b) => notifyAt(a) - notifyAt(b))
  const due = list.filter((item) => notifyAt(item) <= now)
  const total = list.length + queueItems.length
  const toggle = (event) => {
    if (anchor) { setAnchor(null); return }
    setAnchor(event.currentTarget)
    void load()
  }
  const act = async (action, item) => {
    if (busy) return
    setBusy(true)
    try {
      if (action === 'done') await api.call('pipelines/reminder/status', { id: item.id, status: 'done' })
      else await api.call('pipelines/reminder/status', { id: item.id, status: 'snoozed', until: new Date(Math.max(Date.now(), new Date(item.due_at).getTime()) + 86400000).toISOString() })
      notifyRemindersChanged(); await load()
    } catch (error) { try { console.warn(error) } catch {} } finally { setBusy(false) }
  }
  return h('span', { className: 'hs-reminder-bell-wrap' },
    h('button', { type: 'button', className: cls('hs-reminder-bell', anchor && 'is-open', total && 'has-due'), title: '待处理', 'aria-label': '待处理', onClick: toggle }, h(Icon, { name: 'bell', size: 16 }), total ? h('span', { className: 'hs-reminder-badge' }, total > 99 ? '99+' : total) : null),
    anchor ? h(Popover, { anchor, onClose: () => setAnchor(null), width: 420, align: 'right' },
      h('div', { className: 'hs-reminder-pop-head' }, h('strong', null, '待处理'), h('span', { className: 'hs-small hs-muted' }, `共 ${total} 项`)),
      list.length
        ? h('section', { className: 'hs-inbox-section' },
            h('div', { className: 'hs-inbox-section-title' }, h(Icon, { name: 'clock', size: 13 }), h('span', null, '流程提醒'), h('span', { className: 'hs-inbox-section-count' }, list.length)),
            h('div', { className: 'hs-reminder-pop-list' }, ordered.slice(0, 8).map((item) => {
              const overdue = notifyAt(item) <= now
              return h('div', { key: item.id, className: cls('hs-reminder-item', overdue && 'is-overdue') },
                h('button', { type: 'button', className: 'hs-reminder-open', onClick: () => { setAnchor(null); onOpen({ name: 'pipeline', id: item.pipeline_id }) } }, h('span', { className: 'hs-reminder-time' }, formatDateTime(item.due_at)), h('strong', null, item.title), h('span', { className: 'hs-small hs-muted' }, [item.talent_title, item.job_title].filter(Boolean).join(' × '))),
                h('div', { className: 'hs-reminder-actions' }, h('button', { type: 'button', onClick: () => act('done', item), disabled: busy }, '完成'), h('button', { type: 'button', onClick: () => act('snooze', item), disabled: busy }, '延后 1 天')),
              )
            })),
            list.length > 8 ? h('div', { className: 'hs-inbox-more-note' }, `还有 ${list.length - 8} 条提醒，可在流程详情中查看`) : null,
          )
        : null,
      queueItems.length
        ? h('section', { className: 'hs-inbox-section' },
            h('div', { className: 'hs-inbox-section-title' }, h(Icon, { name: 'inbox', size: 13 }), h('span', null, '文件与数据待处理'), h('span', { className: 'hs-inbox-section-count' }, queueItems.length)),
            h('div', { className: 'hs-inbox-queue-list' }, queueItems.slice(0, 6).map((item) => h('button', {
              key: item.id, type: 'button', className: 'hs-inbox-queue-item',
              onClick: () => { setAnchor(null); onOpen({ name: 'queue', focusId: item.id }) },
            },
              h('span', { className: 'hs-inbox-queue-kind' }, t(`queue.kind.${item.kind}`) || item.kind),
              h('span', { className: 'hs-inbox-queue-reason' }, item.reason || '待处理'),
              h(Icon, { name: 'chevronRight', size: 13 }),
            ))),
            queueItems.length > 6 ? h('div', { className: 'hs-inbox-more-note' }, `还有 ${queueItems.length - 6} 项`) : null,
          )
        : null,
      total === 0 ? h('div', { className: 'hs-empty-small' }, '暂无待处理事项') : null,
      total > 0 ? h('div', { className: 'hs-inbox-foot' }, h('button', { type: 'button', className: 'hs-inbox-view-all', onClick: () => { setAnchor(null); onOpen({ name: 'queue' }) } }, '进入待处理中心', h(Icon, { name: 'chevronRight', size: 13 }))) : null,
    ) : null,
  )
}

function PipelineReferenceDialog({ api, pipeline, rules, value, onClose, onSaved }) {
  const [chosen, setChosen] = useState(() => new Set(value))
  const [busy, setBusy] = useState(false)
  const toast = useToast()
  const sources = [['talent', '人才'], ['job', '职位'], ['client', '客户']]
  const toggle = (key) => setChosen((prev) => { const next = new Set(prev); if (next.has(key)) next.delete(key); else next.add(key); return next })
  const save = async () => {
    setBusy(true)
    try {
      await api.call('pipelines/update', { id: pipeline.id, data: { ref_fields: [...chosen] } })
      await onSaved(); onClose()
    } catch (error) { toast(String(error.message || error), 'error') } finally { setBusy(false) }
  }
  return h(Modal, { title: '自定义引用信息', onClose: busy ? () => {} : onClose, width: 720, footer: [h(Btn, { key: 'c', onClick: onClose, disabled: busy }, '取消'), h(Btn, { key: 's', variant: 'primary', onClick: save, disabled: busy }, '保存')] },
    h('div', { className: 'hs-col', style: { gap: 12 } },
      h('div', { className: 'hs-small hs-muted' }, '这里只选择要展示哪些字段，不会复制字段值。被引用的人才、职位、客户信息更新后会实时同步；点击引用可跳转原档案。'),
      h('div', { className: 'hs-pipe-ref-picker' }, sources.map(([source, label]) => {
        const fields = ((rules.fields && rules.fields[source]) || []).filter((field) => field && !field.hidden && !field.archiveOnly && !['json', 'longtext'].includes(field.type))
        return h('section', { key: source, className: 'hs-pipe-ref-pick-group' },
          h('h4', null, label),
          h('div', { className: 'hs-col', style: { gap: 3 } }, fields.map((field) => {
            const key = `${source}.${field.id}`
            return h('label', { key, className: 'hs-row', style: { gap: 6, padding: '4px 2px', cursor: 'pointer' } }, h('input', { type: 'checkbox', checked: chosen.has(key), onChange: () => toggle(key) }), h('span', { className: 'hs-small' }, field.label || field.id))
          })),
        )
      })),
    ))
}


function PipelineReminderQuick({ api, pipeline, nextReminder, onChanged }) {
  const [due, setDue] = useState(() => toLocalDateTimeInput(nextReminder && nextReminder.due_at || new Date(Date.now() + 86400000)))
  const [title, setTitle] = useState('')
  const [busy, setBusy] = useState(false)
  const toast = useToast()
  useEffect(() => {
    setDue(toLocalDateTimeInput(nextReminder && nextReminder.due_at || new Date(Date.now() + 86400000)))
    setTitle(nextReminder && nextReminder.title || '')
  }, [nextReminder && nextReminder.id, nextReminder && nextReminder.due_at, nextReminder && nextReminder.title])
  const setQuick = (value) => { setDue(toLocalDateTimeInput(value)) }
  const plusHours = (hours) => setQuick(new Date(Date.now() + hours * 3600000))
  const tomorrow10 = () => { const d = new Date(); d.setDate(d.getDate() + 1); d.setHours(10, 0, 0, 0); setQuick(d) }
  const nextMonday = () => { const d = new Date(); const diff = ((8 - d.getDay()) % 7) || 7; d.setDate(d.getDate() + diff); d.setHours(10, 0, 0, 0); setQuick(d) }
  const save = async () => {
    if (!due) { toast('请选择提醒时间', 'error'); return }
    setBusy(true)
    try {
      await api.call('pipelines/reminder/save', { id: nextReminder && nextReminder.id, pipelineId: pipeline.id, kind: nextReminder && nextReminder.kind || 'follow_up', title: title || '跟进这个流程', note: nextReminder && nextReminder.note || '', dueAt: new Date(due).toISOString(), remindAt: null })
      notifyRemindersChanged(); await onChanged(); toast('提醒已保存')
    } catch (error) { toast(String(error.message || error), 'error') } finally { setBusy(false) }
  }
  const clear = async () => {
    if (!nextReminder) { setTitle(''); return }
    setBusy(true)
    try { await api.call('pipelines/reminder/status', { id: nextReminder.id, status: 'dismissed' }); notifyRemindersChanged(); await onChanged(); toast('提醒已清除') } catch (error) { toast(String(error.message || error), 'error') } finally { setBusy(false) }
  }
  return h('div', { className: 'hs-pipe-quick-reminder' },
    h('div', { className: 'hs-pipe-quick-reminder-label' }, '下次提醒管理'),
    h('div', { className: 'hs-row hs-wrap', style: { gap: 5, marginBottom: 7 } },
      h('button', { type: 'button', className: 'hs-progress-quick', onClick: () => plusHours(2) }, '+2h'),
      h('button', { type: 'button', className: 'hs-progress-quick', onClick: tomorrow10 }, '明天10:00'),
      h('button', { type: 'button', className: 'hs-progress-quick', onClick: () => plusHours(72) }, '+3天'),
      h('button', { type: 'button', className: 'hs-progress-quick', onClick: nextMonday }, '下周一'),
      h('button', { type: 'button', className: 'hs-progress-quick', onClick: () => { const d = new Date(); d.setDate(d.getDate() + 90); d.setHours(10, 0, 0, 0); setQuick(d) } }, '过保 +90天'),
      h('button', { type: 'button', className: 'hs-progress-quick is-danger', onClick: clear, disabled: busy }, '清除'),
    ),
    h('div', { className: 'hs-row', style: { gap: 6, flexWrap: 'wrap' } },
      h('div', { style: { flex: '0 0 190px' } }, h(Input, { type: 'datetime-local', value: due, onChange: setDue })),
      h('div', { style: { flex: 1, minWidth: 160 } }, h(Input, { value: title, onChange: setTitle, placeholder: '下次提醒要做什么' })),
      h(Btn, { size: 'small', variant: 'primary', onClick: save, disabled: busy }, '保存'),
    ),
  )
}

function PipelineScheduleDialog({ api, pipeline, currentStageAt, onClose, onSaved }) {
  const [stageAt, setStageAt] = useState(toLocalDateTimeInput(currentStageAt || pipeline.data && pipeline.data.stage_since || new Date()))
  const [busy, setBusy] = useState(false)
  const toast = useToast()
  const save = async () => {
    if (!stageAt) { toast('请选择当前阶段开始时间', 'error'); return }
    setBusy(true)
    try {
      await api.call('pipelines/time/save', { pipelineId: pipeline.id, occurredAt: new Date(stageAt).toISOString() })
      await onSaved(); onClose()
    } catch (error) { toast(String(error.message || error), 'error') } finally { setBusy(false) }
  }
  return h(Modal, { title: '修改当前阶段开始时间', onClose: busy ? () => {} : onClose, width: 460, footer: [h(Btn, { key: 'c', onClick: onClose, disabled: busy }, '取消'), h(Btn, { key: 's', variant: 'primary', onClick: save, disabled: busy }, '保存')] },
    h('div', { className: 'hs-col', style: { gap: 9 } },
      h('div', { className: 'hs-field' }, h('label', null, '当前阶段开始时间'), h(Input, { type: 'datetime-local', value: stageAt, onChange: setStageAt, autoFocus: true })),
      h('div', { className: 'hs-small hs-muted' }, '这里只修正当前阶段（及子阶段）的开始时间，不会修改提醒。'),
    ))
}

function PipelineEventTimeDialog({ api, pipeline, event, onClose, onSaved }) {
  const [at, setAt] = useState(toLocalDateTimeInput(event.occurred_at || event.at))
  const [busy, setBusy] = useState(false)
  const toast = useToast()
  const save = async () => {
    if (!at) { toast('请选择时间', 'error'); return }
    setBusy(true)
    try { await api.call('pipelines/event/time', { pipelineId: pipeline.id, eventId: event.id, occurredAt: new Date(at).toISOString() }); await onSaved(); onClose() } catch (error) { toast(String(error.message || error), 'error') } finally { setBusy(false) }
  }
  return h(Modal, { title: '修改阶段时间', onClose: busy ? () => {} : onClose, width: 430, footer: [h(Btn, { key: 'c', onClick: onClose, disabled: busy }, '取消'), h(Btn, { key: 's', variant: 'primary', onClick: save, disabled: busy }, '保存')] },
    h('div', { className: 'hs-field' }, h('label', null, '发生时间'), h(Input, { type: 'datetime-local', value: at, onChange: setAt, autoFocus: true })),
  )
}

    // ---------------------------------------------------------------- 30-pages.js
/**
 * HireSynapse client — dashboard, pipeline board, files, inbox and settings.
 */

function StatCard({ label, value, hint, onClick }) {
  return h(
    'div',
    {
      className: cls('hs-card', onClick && 'hs-clickable'),
      onClick,
      role: onClick ? 'button' : undefined,
      tabIndex: onClick ? 0 : undefined,
      onKeyDown: onClick ? (event) => { if (event.key === 'Enter') onClick() } : undefined,
      style: onClick ? { cursor: 'pointer' } : undefined,
    },
    h('div', { className: 'n' }, value),
    h('div', { className: 'l' }, label),
    hint ? h('div', { className: 'hs-tiny hs-faint', style: { marginTop: 4 } }, hint) : null,
  )
}

function DashAlertCard({ label, value, hint, tone = 'info', onClick }) {
  return h('button', { type: 'button', className: cls('hs-dash-focus-card', `is-${tone}`), onClick },
    h('span', { className: 'hs-dash-focus-value' }, value),
    h('span', { className: 'hs-dash-focus-label' }, label),
    h('span', { className: 'hs-dash-focus-hint' }, hint),
  )
}

function DashboardPage({ api, t, bootstrap, onNavigate, onOpen }) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const toast = useToast()
  const load = useCallback(async () => {
    try {
      setData(await api.call('stats/overview', {}))
      setError('')
    } catch (err) {
      setError(String(err.message || err))
    } finally {
      setLoading(false)
    }
  }, [api])
  useEffect(() => {
    void load()
    const timer = setInterval(load, 30000)
    return () => clearInterval(timer)
  }, [load])
  const scanNow = async () => {
    try {
      await api.call('scan/now', {})
      toast(t('top.scanning'))
      await load()
    } catch (err) {
      toast(String(err.message || err), 'error')
    }
  }
  if (loading && !data) return h('div', { className: 'hs-page' }, h(Spinner, null))
  if (!data) {
    return h('div', { className: 'hs-page' },
      h('div', { className: 'hs-error' }, error || t('common.error')),
      h(Btn, { onClick: load, style: { marginTop: 10 } }, t('app.retry')),
    )
  }
  const stages = bootstrap.rules.stages || []
  const counting = data.counts || {}
  const week = data.newThisWeek || {}
  const stageRows = data.stageCounts || []
  const outcome = data.outcome || { active: 0, won: 0, lost: 0 }
  const stageCount = (stage) => stageRows.filter((row) => row.stage === stage.id || row.stage === stage.label).reduce((sum, row) => sum + row.count, 0)
  const maxStage = Math.max(1, ...stages.map(stageCount))
  const stageColors = { screening: '#64748b', recommended: '#0ea5e9', interview: '#8b5cf6', offer: '#d97706', onboarding: '#059669' }
  const docs = data.documents || {}
  const ready = docs.ready || 0
  const failed = (docs.failed || 0) + (docs.unsupported || 0)
  const pending = (docs.new || 0) + (docs.pending || 0) + (docs.extracting || 0) + (docs.analyzing || 0)
  const reminders = Array.isArray(data.reminders) ? data.reminders : []
  const nowMs = Date.now()
  const dayStart = new Date(); dayStart.setHours(0, 0, 0, 0)
  const dayEnd = new Date(dayStart); dayEnd.setDate(dayEnd.getDate() + 1)
  const timeOf = (item) => Date.parse(item.due_at || '') || 0
  const overdueReminders = reminders.filter((item) => timeOf(item) > 0 && timeOf(item) < nowMs).sort((a, b) => timeOf(a) - timeOf(b))
  const todayReminders = reminders.filter((item) => timeOf(item) >= nowMs && timeOf(item) < dayEnd.getTime()).sort((a, b) => timeOf(a) - timeOf(b))
  const nextReminders = reminders.filter((item) => timeOf(item) >= dayEnd.getTime() && timeOf(item) < nowMs + 3 * 864e5).sort((a, b) => timeOf(a) - timeOf(b))
  const laterReminderCount = reminders.filter((item) => timeOf(item) >= nowMs + 3 * 864e5).length
  const stageOverdue = Array.isArray(data.stageOverdue) ? data.stageOverdue : []
  const jobs = Array.isArray(data.jobs) ? data.jobs : []
  const sourcing = data.sourcing || { counts: {}, total: 0, ready: [], inPipeline: 0 }
  const sourcingStatuses = [
    { key: 'pending', label: '待联系', color: '#64748b' },
    { key: 'contacted', label: '已联系', color: '#2563eb' },
    { key: 'interested', label: '有意向', color: '#059669' },
    { key: 'not_interested', label: '不考虑', color: '#94a3b8' },
  ]
  const scrollTo = (id) => { const node = document.getElementById(id); if (node) node.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
  const stageLabel = (id) => stages.find((entry) => entry.id === id || entry.label === id)?.label || id || ''
  const taskRow = (key, title, subtitle, metaTitle, metaDate, overdue, onClick) => h('button', { key, type: 'button', className: cls('hs-dash-task-row', overdue && 'is-danger'), onClick },
    h('span', { className: 'hs-dash-task-main' }, h('strong', null, title), h('span', { className: 'hs-dash-task-sub' }, subtitle)),
    h('span', { className: 'hs-dash-task-meta' }, h('span', { className: 'hs-dash-task-title' }, metaTitle), h('span', { className: 'hs-dash-task-date' }, metaDate)),
  )
  const reminderGroup = (label, items, tone = '') => items.length ? h('div', { className: 'hs-dash-task-group' },
    h('div', { className: 'hs-dash-task-group-head' }, h('span', { className: 'hs-dash-task-group-dot', style: { background: tone === 'danger' ? '#dc2626' : tone === 'info' ? '#2563eb' : '#64748b' } }), label, h('span', { className: 'hs-dash-task-group-count' }, items.length)),
    items.map((item) => taskRow(`rem-${item.id}`, `${item.talent_title || '?'} × ${item.job_title || '?'}`, [stageLabel(item.stage), item.ball].filter(Boolean).join(' · ') || '流程提醒', item.title || '跟进提醒', formatDateTime(item.due_at), tone === 'danger', () => onOpen({ name: 'pipeline', id: item.pipeline_id }))),
  ) : null
  const taskCount = overdueReminders.length + todayReminders.length + nextReminders.length + stageOverdue.length
  return h('div', { className: 'hs-page hs-dashboard' },
    h(PageHead, { title: t('nav.dashboard'), sub: data.source },
      h(IconBtn, { name: 'refresh', label: t('dashboard.refresh'), onClick: load }),
    ),
    h('div', { className: 'hs-dash-resource-strip' },
      [
        { key: 'talent', label: '人才', value: counting.talent || 0, route: 'talent' },
        { key: 'job', label: '职位', value: counting.job || 0, route: 'job' },
        { key: 'client', label: '公司', value: counting.client || 0, route: 'client' },
        { key: 'pipeline', label: '进行中流程', value: outcome.active || 0, route: 'pipelines' },
      ].map((item) => h('button', { key: item.key, type: 'button', className: 'hs-dash-resource-link', onClick: () => onNavigate({ name: item.route }) }, item.label, h('strong', null, item.value))),
      h('span', { className: 'hs-spacer' }),
      h('span', { className: 'hs-dash-resource-week' }, `本周新增：人才 ${week.talent || 0} · 职位 ${week.job || 0} · 公司 ${week.client || 0}`),
    ),
    h('div', { className: 'hs-dash-focus-grid' },
      h(DashAlertCard, { value: overdueReminders.length, label: '逾期提醒', hint: '已经到期，需要跟进', tone: overdueReminders.length ? 'danger' : 'good', onClick: () => scrollTo('dashboard-tasks') }),
      h(DashAlertCard, { value: todayReminders.length, label: '今天到期', hint: '今天还需要处理', tone: todayReminders.length ? 'warn' : 'good', onClick: () => scrollTo('dashboard-tasks') }),
      h(DashAlertCard, { value: stageOverdue.length, label: '阶段超期', hint: '当前阶段停留过久', tone: stageOverdue.length ? 'warn' : 'good', onClick: () => scrollTo('dashboard-tasks') }),
      h(DashAlertCard, { value: pending + failed, label: '待处理文件', hint: `${pending} 个处理中 · ${failed} 个异常`, tone: pending + failed ? 'info' : 'good', onClick: () => onNavigate({ name: 'files' }) }),
    ),
    h('div', { className: 'hs-dash-grid' },
      h('section', { id: 'dashboard-tasks', className: 'hs-dash-panel hs-dash-tasks' },
        h('div', { className: 'hs-dash-panel-head' }, h('h3', null, '今天要处理'), h('span', { className: 'hs-dash-panel-sub' }, taskCount ? `${taskCount} 项` : '暂无'), h('span', { className: 'hs-spacer' }), h('span', { className: 'hs-dash-panel-note' }, data.lastScanAt ? `扫描于 ${timeAgo(data.lastScanAt, t)}` : '')),
        taskCount === 0
          ? h('div', { className: 'hs-dash-task-empty' }, '今天没有到期的提醒或超期流程。')
          : h('div', { className: 'hs-dash-task-groups' },
              reminderGroup('已逾期', overdueReminders, 'danger'),
              reminderGroup('今天', todayReminders, 'info'),
              reminderGroup('未来 3 天', nextReminders),
              stageOverdue.length ? h('div', { className: 'hs-dash-task-group' },
                h('div', { className: 'hs-dash-task-group-head' }, h('span', { className: 'hs-dash-task-group-dot', style: { background: '#d97706' } }), '阶段超期', h('span', { className: 'hs-dash-task-group-count' }, stageOverdue.length)),
                stageOverdue.map((item) => taskRow(`stage-${item.id}`, `${item.talent_title || '?'} × ${item.job_title || '?'}`, `${stageLabel(item.stage)} · ${item.data?.ball || '待我动作'}`, `${stageLabel(item.stage)} · 停留 ${item.stayDays} 天`, `更新 ${formatDate(item.updated_at)}`, true, () => onOpen({ name: 'pipeline', id: item.id }))),
              ) : null,
              laterReminderCount ? h('div', { className: 'hs-dash-task-foot' }, `另有 ${laterReminderCount} 条更晚的提醒`) : null,
            ),
      ),
      h('div', { className: 'hs-dash-side-col' },
        h('section', { className: 'hs-dash-panel' },
          h('div', { className: 'hs-dash-panel-head' }, h('h3', null, 'Pipeline 概览'), h('span', { className: 'hs-spacer' }), h('span', { className: 'hs-dash-panel-sub' }, `进行中 ${outcome.active || 0}`)),
          h('div', { className: 'hs-dash-funnel' }, stages.map((stage) => {
            const count = stageCount(stage)
            const color = stageColors[stage.id] || '#64748b'
            return h('div', { key: stage.id, className: 'hs-dash-funnel-row' },
              h('span', { className: 'hs-dash-funnel-label' }, h('span', { className: 'hs-dash-funnel-dot', style: { background: color } }), stage.label || stage.id),
              h('span', { className: 'hs-dash-funnel-track' }, h('span', { className: 'hs-dash-funnel-bar', style: { width: `${count ? Math.max(4, count / maxStage * 100) : 0}%`, background: color } })),
              h('span', { className: 'hs-dash-funnel-count' }, count),
            )
          })),
          h('div', { className: 'hs-dash-outcome' }, `已入职 ${outcome.won || 0}  ·  已失败 ${outcome.lost || 0}`),
        ),
        h('section', { className: 'hs-dash-panel' },
          h('div', { className: 'hs-dash-panel-head' }, h('h3', null, '寻访进展'), h('span', { className: 'hs-spacer' }), h('span', { className: 'hs-dash-panel-sub' }, `共 ${sourcing.total || 0} 人`)),
          h('div', { className: 'hs-dash-sourcing-grid' }, sourcingStatuses.map((entry) => h('div', { key: entry.key, className: 'hs-dash-sourcing-item' },
            h('span', { className: 'hs-dash-sourcing-dot', style: { background: entry.color } }), h('span', null, entry.label), h('strong', null, (sourcing.counts && sourcing.counts[entry.key]) || 0),
          ))),
          h('div', { className: 'hs-dash-sourcing-foot' }, `已加入流程 ${sourcing.inPipeline || 0} 人`),
          (sourcing.ready || []).length ? h('div', { className: 'hs-dash-ready' },
            h('div', { className: 'hs-dash-ready-title' }, '有意向，尚未加入流程'),
            sourcing.ready.map((row) => h('button', { key: row.id, type: 'button', className: 'hs-dash-ready-row', onClick: () => onOpen({ name: 'detail', type: 'talent', id: row.talent_id }) }, h('span', null, row.talent_title || '?'), h('span', null, '›'), h('span', { className: 'hs-ellipsis' }, row.job_title || '?'))),
          ) : null,
        ),
      ),
    ),
    h('section', { className: 'hs-dash-panel hs-dash-jobs' },
      h('div', { className: 'hs-dash-panel-head' }, h('h3', null, '职位进展'), h('span', { className: 'hs-dash-panel-sub' }, `${jobs.length} 个开放职位`), h('span', { className: 'hs-spacer' }), h(Btn, { size: 'small', onClick: () => onNavigate({ name: 'job' }) }, '查看全部职位')),
      jobs.length === 0
        ? h('div', { className: 'hs-dash-task-empty' }, '暂无开放职位')
        : h('div', { className: 'hs-dash-job-list' }, jobs.map((job) => {
            const base = valueLabel(job.data && job.data.base_location)
            return h('button', { key: job.id, type: 'button', className: 'hs-dash-job-row', onClick: () => onOpen({ name: 'detail', type: 'job', id: job.id }) },
              h('span', { className: 'hs-dash-job-main' }, h('strong', null, job.title || '未命名职位'), h('span', { className: 'hs-dash-job-sub' }, [base, job.data?.domain ? valueLabel(job.data.domain) : ''].filter(Boolean).join(' · ') || '—')),
              job.urgency ? h('span', { className: `hs-company-job-urgency is-${job.urgency}` }, `紧急度 ${job.urgency}`) : null,
              h('span', { className: 'hs-dash-job-stats' }, `寻访 ${job.sourcing_count || 0} · 流程 ${job.pipeline_count || 0}${job.interview_count ? ` · 面试 ${job.interview_count}` : ''}${job.offer_count ? ` · Offer ${job.offer_count}` : ''}`),
              h(Icon, { name: 'chevronRight', size: 14 }),
            )
          })),
    ),
    h('section', { className: 'hs-dash-panel hs-dash-health' },
      h('div', { className: 'hs-dash-panel-head' }, h('h3', null, '数据健康'), h('span', { className: 'hs-spacer' }), h('span', { className: cls('hs-dash-health-state', (pending + failed + (data.queueOpen || 0)) === 0 && 'is-good') }, pending + failed + (data.queueOpen || 0) === 0 ? '状态正常' : '有待处理事项')),
      h('div', { className: 'hs-dash-health-row' },
        h('span', null, '可预览文档 ', h('strong', null, ready)),
        h('span', null, '处理中 ', h('strong', null, pending)),
        h('span', null, '异常 ', h('strong', null, failed)),
        h('span', null, '待确认队列 ', h('strong', null, data.queueOpen || 0)),
        h('span', { className: 'hs-spacer' }),
        h(Btn, { size: 'small', icon: 'refresh', onClick: scanNow }, t('dashboard.scanNow')),
        h(Btn, { size: 'small', icon: 'inbox', onClick: () => onNavigate({ name: 'queue' }) }, t('dashboard.goQueue')),
        h(Btn, { size: 'small', icon: 'file', onClick: () => onNavigate({ name: 'files' }) }, t('dashboard.goFiles')),
      ),
    ),
  )
}

function StageMenu({ api, t, stages, pipeline, onClose, onMoved }) {
  const toast = useToast()
  const move = async (stage) => {
    try {
      await api.call('pipelines/move', { id: pipeline.id, stage })
      onMoved()
      onClose()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  return h(
    'div',
    { className: 'hs-col', style: { minWidth: 160 } },
    stages.map((stage) =>
      h(
        'button',
        { key: stage.id, type: 'button', className: cls('hs-menu-item', (pipeline.stage === stage.id || pipeline.stage === stage.label) && 'is-active'), onClick: () => move(stage.id) },
        (pipeline.stage === stage.id || pipeline.stage === stage.label) ? h(Icon, { name: 'check', size: 14 }) : h('span', { style: { width: 14 } }),
        stage.label,
      ),
    ),
  )
}

function PipelinesPage({ api, t, rules, onOpen, onChanged }) {
  const toast = useToast()
  const [view, setView] = useState(() => {
    try { return localStorage.getItem('hiresynapse.pipelinesView') || 'board' } catch { return 'board' }
  })
  const [rows, setRows] = useState([])
  const [reminders, setReminders] = useState([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [quick, setQuick] = useState('')
  const [jobFilter, setJobFilter] = useState(null)
  const [clientFilter, setClientFilter] = useState(null)
  const [groupBy, setGroupBy] = useState(() => { try { return localStorage.getItem('hiresynapse.pipelineGroupBy') || 'stage' } catch { return 'stage' } })
  const [collapsed, setCollapsed] = useState(() => new Set())
  const [menu, setMenu] = useState(null)
  const [dragOver, setDragOver] = useState('')
  const dragRef = useRef(false)
  const requestRef = useRef(0)
  const [createOpen, setCreateOpen] = useState(false)
  const [talent, setTalent] = useState(null)
  const [job, setJob] = useState(null)
  const [createStage, setCreateStage] = useState((rules.stages[0] || {}).id || 'screening')
  const debounced = useDebounced(query, 240)
  const stages = rules.stages || []
  const stageMap = new Map(stages.map((entry) => [entry.id, entry]))
  const stageLabel = (id) => (stageMap.get(id) || {}).label || id
  const dataOf = (row) => {
    let data = {}
    try { data = typeof row.data === 'string' ? JSON.parse(row.data || '{}') : row.data || {} } catch {}
    return data
  }
  const talentDataOf = (row) => { try { return typeof row.talent_data === 'string' ? JSON.parse(row.talent_data || '{}') : row.talent_data || {} } catch { return {} } }
  const days = (row) => {
    const at = Date.parse(dataOf(row).stage_since || row.updated_at || '')
    return Number.isFinite(at) ? Math.max(0, Math.floor((Date.now() - at) / 86400000)) : 0
  }
  const load = useCallback(async () => {
    const requestId = ++requestRef.current
    setLoading(true)
    try {
      const [page, pending] = await Promise.all([api.call('pipelines/list', { query: debounced, limit: 300 }), api.call('reminders/list', { status: 'pending', limit: 300 }).catch(() => [])])
      if (requestId !== requestRef.current) return
      setRows(page.items || [])
      setReminders(Array.isArray(pending) ? pending : [])
    } catch (error) { if (requestId === requestRef.current) toast(String(error.message || error), 'error') } finally { if (requestId === requestRef.current) setLoading(false) }
  }, [api, debounced])
  useEffect(() => { void load(); return () => { requestRef.current += 1 } }, [load])
  const switchView = (next) => {
    setView(next)
    try { localStorage.setItem('hiresynapse.pipelinesView', next) } catch {}
  }
  const isOverdue = (row) => {
    const data = dataOf(row)
    const wait = days(row)
    const threshold = pipelineStageThreshold(rules, row.stage)
    const today = new Date().toISOString().slice(0, 10)
    return (data.ball === '等客户反馈' && wait >= threshold)
      || wait > threshold
      || remindersFor(row).some((item) => new Date(item.due_at).getTime() < Date.now())
  }
  const remindersFor = (row) => reminders.filter((item) => item.pipeline_id === row.id).sort((a, b) => new Date(a.due_at).getTime() - new Date(b.due_at).getTime())
  const nextReminderFor = (row) => remindersFor(row)[0] || null
  const sameLocalDay = (value, date = new Date()) => { const d = new Date(value); return d.getFullYear() === date.getFullYear() && d.getMonth() === date.getMonth() && d.getDate() === date.getDate() }
  const inThisWeek = (value) => { const date = new Date(value); if (Number.isNaN(date.getTime())) return false; const now = new Date(); const start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7)); const end = new Date(start); end.setDate(start.getDate() + 7); return date >= start && date < end }
  const activeRows = rows.filter((row) => row.status !== 'archived')
  const archivedRows = rows.filter((row) => row.status === 'archived')
  const filtered = activeRows.filter((row) => {
    if (jobFilter && jobFilter.id && row.job_id !== jobFilter.id) return false
    if (clientFilter && clientFilter.id && row.client_id !== clientFilter.id) return false
    if (quick === 'today' && !remindersFor(row).some((item) => sameLocalDay(item.due_at))) return false
    if (quick === 'overdue' && !isOverdue(row)) return false
    if (quick === 'week' && !remindersFor(row).some((item) => inThisWeek(item.due_at))) return false
    return true
  })
  const moveTo = async (id, nextStage) => {
    const row = rows.find((item) => item.id === id)
    if (!row || row.stage === nextStage) return
    try {
      await api.call('pipelines/move', { id, stage: nextStage })
      setRows((prev) => prev.map((item) => item.id === id ? { ...item, stage: nextStage } : item))
      toast(`已移至「${stageLabel(nextStage)}」`)
      onChanged && onChanged()
      await load()
    } catch (error) { toast(String(error.message || error), 'error') }
  }
  const card = (row) => {
    const data = dataOf(row)
    const talentData = talentDataOf(row)
    const company = (talentData.current_company && talentData.current_company.label) || talentData.current_company || ''
    const ball = data.ball || '待我动作'
    const cardTone = ball === '等客户反馈' ? '#d97706' : ball === '等人选' ? '#2563eb' : '#dc2626'
    const cardOverdue = isOverdue(row)
    return h('div', {
      key: row.id, className: cls('hs-board-card', 'hs-pipe-card', cardOverdue && 'is-overdue'), tabIndex: 0, style: { borderLeftColor: cardTone }, draggable: true,
      onDragStart: (event) => { dragRef.current = true; try { event.dataTransfer.effectAllowed = 'move'; event.dataTransfer.setData('text/plain', row.id) } catch {} },
      onDragEnd: () => { setTimeout(() => { dragRef.current = false }, 60) },
      onClick: () => { if (dragRef.current) return; onOpen({ name: 'pipeline', id: row.id }) },
      onKeyDown: (event) => { if (event.key === 'Enter') onOpen({ name: 'pipeline', id: row.id }) },
    },
      h('div', { className: 'hs-row', style: { gap: 6 } }, h('div', { className: 't', style: { flex: 1 } }, row.talent_title || '?')),
      h('div', { className: 'hs-tiny', style: { color: 'var(--dsw-alias-label-secondary)' } }, h('strong', null, row.client_title || '未填客户'), h('span', null, ' · '), h('span', null, row.job_title || '未填岗位')),
      company ? h('div', { className: 'hs-tiny hs-muted' }, `人选现司 · ${company}`) : null,
      h('div', { className: 'hs-row hs-wrap', style: { gap: 4, marginTop: 7 } },
        data.substage ? h(Chip, null, data.substage) : null,
        h(Chip, { tone: data.ball === '等客户反馈' ? 'warn' : data.ball === '等人选' ? 'accent' : 'bad' }, `${data.ball || '待我动作'} · ${days(row)}天`),
        nextReminderFor(row) ? h('span', { className: 'hs-tiny hs-muted' }, `下一步 · ${formatDateTime(nextReminderFor(row).due_at)}`) : null,
        h('span', { className: 'hs-spacer' }),
      ),
    )
  }
  const board = h('div', { className: 'hs-board' }, stages.map((column) => {
    const items = filtered.filter((row) => row.stage === column.id)
    return h('div', { key: column.id, className: cls('hs-board-col', dragOver === column.id && 'is-drag-over'),
      onDragOver: (event) => { event.preventDefault(); setDragOver(column.id) },
      onDragLeave: () => setDragOver((value) => (value === column.id ? '' : value)),
      onDrop: (event) => { event.preventDefault(); setDragOver(''); const id = event.dataTransfer.getData('text/plain'); if (id) void moveTo(id, column.id) },
    },
      h('h4', null, h('span', { className: 'hs-pipe-col-dot', style: { background: column.id === 'screening' ? '#64748b' : column.id === 'recommended' ? '#0ea5e9' : column.id === 'interview' ? '#8b5cf6' : column.id === 'offer' ? '#d97706' : '#059669' } }), h('span', { style: { color: column.id === 'screening' ? '#475569' : column.id === 'recommended' ? '#0284c7' : column.id === 'interview' ? '#7c3aed' : column.id === 'offer' ? '#b45309' : '#047857' } }, column.label), h('span', { className: 'hs-spacer' }), h(Chip, null, items.length)),
      items.length ? items.map(card) : h('div', { className: 'hs-empty-small' }, t('board.empty')),
    )
  }))
  const stageColors = { screening: '#64748b', recommended: '#0ea5e9', interview: '#8b5cf6', offer: '#d97706', onboarding: '#059669' }
  const groupFor = (row) => {
    if (groupBy === 'client') return { key: row.client_id || '', label: row.client_title || '未填客户' }
    if (groupBy === 'job') return { key: row.job_id || '', label: `${row.client_title || '未填客户'} · ${row.job_title || '未填岗位'}` }
    return { key: row.stage || '', label: stageLabel(row.stage) }
  }
  const grouped = new Map()
  for (const row of filtered) {
    const group = groupFor(row)
    if (!grouped.has(group.key)) grouped.set(group.key, { ...group, rows: [] })
    grouped.get(group.key).rows.push(row)
  }
  const orderedGroups = [...grouped.values()].sort((a, b) => {
    if (groupBy === 'stage') return stages.findIndex((stage) => stage.id === a.key) - stages.findIndex((stage) => stage.id === b.key)
    return String(a.label).localeCompare(String(b.label), 'zh-CN')
  })
  const toggleGroup = (key) => {
    setCollapsed((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key); else next.add(key)
      return next
    })
  }
  const list = h('div', { className: 'hs-col', style: { gap: 10 } }, orderedGroups.map((group) => {
    const isCollapsed = collapsed.has(group.key)
    return h('div', { key: group.key || 'empty', className: 'hs-card hs-pipeline-list-group' },
      h('button', { type: 'button', className: 'hs-pipeline-list-head', onClick: () => toggleGroup(group.key) },
        h(Icon, { name: isCollapsed ? 'chevronRight' : 'chevronDown', size: 14 }),
        h('span', { style: { fontWeight: 700 } }, group.label),
        h(Chip, null, group.rows.length),
        h('span', { className: 'hs-spacer' }),
        h('span', { className: 'hs-tiny hs-muted' }, isCollapsed ? '展开' : '收起'),
      ),
      isCollapsed ? null : h('div', { className: 'hs-col' }, group.rows.map((row) => {
        const data = dataOf(row)
        const talentData = talentDataOf(row)
        const company = (talentData.current_company && talentData.current_company.label) || talentData.current_company || '—'
        const idx = Math.max(0, stages.findIndex((entry) => entry.id === row.stage))
        const ball = data.ball || '待我动作'
        const ballTone = ball === '等客户反馈' ? 'warn' : ball === '等人选' ? 'accent' : 'bad'
        return h('div', { key: row.id, className: 'hs-pipeline-list-row', tabIndex: 0, onClick: () => onOpen({ name: 'pipeline', id: row.id }), onKeyDown: (event) => { if (event.key === 'Enter') onOpen({ name: 'pipeline', id: row.id }) } },
          h('div', { className: 'hs-pipeline-list-identity' },
            h('div', { className: 'hs-pipeline-list-name' }, row.talent_title || '?'),
            h('div', { className: 'hs-tiny hs-muted' }, `现司 · ${company}`),
          ),
          h('div', { className: 'hs-pipeline-list-progress' },
            h('div', { className: 'hs-pipeline-list-target' }, h('strong', null, row.client_title || '未填客户'), h('span', null, ` · ${row.job_title || '未填岗位'}`)),
            (() => {
              const currentStage = stages[idx]
              const subs = Array.isArray(currentStage?.substages) ? currentStage.substages : []
              if (!subs.length) return null
              const currentSub = data.substage || subs[0]
              const subIdx = Math.max(0, subs.indexOf(currentSub))
              const gradient = currentStage.id === 'interview'
                ? 'linear-gradient(90deg,#6366f1,#a855f7)'
                : currentStage.id === 'offer'
                  ? 'linear-gradient(90deg,#f59e0b,#f97316)'
                  : currentStage.id === 'onboarding'
                    ? 'linear-gradient(90deg,#10b981,#06b6d4)'
                    : 'linear-gradient(90deg,#64748b,#94a3b8)'
              return h('div', { className: 'hs-pipeline-substeps', style: { '--sub-gradient': gradient } },
                h('div', { className: 'hs-substep-bars' }, subs.map((sub, index) => h('span', { key: sub, className: cls('hs-pipeline-substep', index < subIdx && 'is-done', index === subIdx && 'is-current'), title: sub }))),
              )
            })(),
          ),
          h('div', { className: 'hs-pipeline-list-right' },
            h(Chip, { tone: ballTone }, `${ball} · ${days(row)}天`),
            nextReminderFor(row) ? h('span', { className: 'hs-tiny hs-muted' }, `下一步 · ${formatDateTime(nextReminderFor(row).due_at)}`) : null,
          ),
        )
      })),
    )
  }))
  const table = h('div', { className: 'hs-table-wrap' },
    h('table', { className: 'hs-table' },
      h('thead', null, h('tr', null, ['姓名', '现司', '客户 / 岗位', '领域 / 方向', '阶段 / 子阶段', '球权', '阶段开始', '下一步提醒', '服务费', '操作'].map((label) => h('th', { key: label }, label)))),
      h('tbody', null, filtered.map((row) => {
        const data = dataOf(row)
        const talentData = talentDataOf(row)
        const company = (talentData.current_company && talentData.current_company.label) || ''
        return h('tr', { key: row.id, style: { cursor: 'pointer' }, onClick: () => onOpen({ name: 'pipeline', id: row.id }) },
          h('td', { className: 'hs-cell-title' }, row.talent_title || '—'),
          h('td', null, company || '—'),
          h('td', null, `${row.client_title || '—'} · ${row.job_title || '—'}`),
          h('td', null, [talentData.domain, ...(talentData.tags || []).map((tag) => tag.label || tag.id)].filter(Boolean).join(' / ') || '—'),
          h('td', null, `${stageLabel(row.stage)}${data.substage ? ` / ${data.substage}` : ''}`),
          h('td', null, h(Chip, { tone: data.ball === '等客户反馈' ? 'warn' : data.ball === '等人选' ? 'accent' : 'bad' }, data.ball || '待我动作')),
          h('td', null, data.stage_since ? formatDate(data.stage_since) : '—'),
          h('td', null, nextReminderFor(row) ? formatDateTime(nextReminderFor(row).due_at) : '—'),
          h('td', null, data.fee ? `¥${data.fee}万` : '—'),
          h('td', null, h(IconBtn, { name: 'chevronRight', size: 13, label: t('detail.open'), onClick: (event) => { event.stopPropagation(); onOpen({ name: 'pipeline', id: row.id }) } })),
        )
      })),
    ),
  )
  const archive = archivedRows.length
    ? h('div', { className: 'hs-table-wrap' },
        h('table', { className: 'hs-table' },
          h('thead', null, h('tr', null, ['人选 / 职位', '最终阶段', '结果 / 原因', '开始', '归档', '操作'].map((label) => h('th', { key: label }, label)))),
          h('tbody', null, archivedRows.map((row) => {
            const d = dataOf(row)
            return h('tr', { key: row.id, style: { cursor: 'pointer' }, onClick: () => onOpen({ name: 'pipeline', id: row.id }) },
              h('td', { className: 'hs-cell-title' }, h('div', null, row.talent_title || '—'), h('div', { className: 'hs-small hs-muted' }, `${row.client_title || '—'} · ${row.job_title || '—'}`)),
              h('td', null, `${stageLabel(row.stage)}${d.substage ? ` · ${d.substage}` : ''}`),
              h('td', null, [d.close_reason || row.status, d.outcome === 'won' ? '成功' : ''].filter(Boolean).join(' · ') || '—'),
              h('td', null, row.created_at ? formatDate(row.created_at) : '—'),
              h('td', null, d.archived_at ? formatDate(d.archived_at) : (row.updated_at ? formatDate(row.updated_at) : '—')),
              h('td', null, h(IconBtn, { name: 'chevronRight', size: 13, label: t('detail.open'), onClick: () => onOpen({ name: 'pipeline', id: row.id }) })),
            )
          })),
        ),
      )
    : h(Empty, { title: t('pipelines.archive'), hint: t('pipelines.noArchive') })
  return h('div', { className: 'hs-page' },
    h('div', { className: 'hs-col', style: { gap: 8, marginBottom: 12 } },
      h('div', { className: 'hs-pipeline-topbar' },
        h('div', { className: 'hs-pipeline-topbar-main' },
          [['board', t('pipelines.board')], ['list', t('pipelines.list')], ['table', t('pipelines.table')], ['archive', t('pipelines.archive')]].map(([id, label]) =>
            h('button', { key: id, type: 'button', className: cls('hs-pill is-small', view === id && 'is-primary'), onClick: () => switchView(id) }, label),
          ),
          h(SearchBox, { value: query, onChange: setQuery, t }),
          [['', '全部'], ['today', '今日待推进'], ['overdue', `超期 ${rules.pipelines?.overdueDays ?? 3} 天`], ['week', '本周面试']].map(([id, label]) =>
            h('button', { key: id, type: 'button', className: cls('hs-pill is-small', quick === id && 'is-primary'), onClick: () => setQuick(id) }, label),
          ),
        ),
        h('div', { className: 'hs-pipeline-topbar-action' }, h(Btn, { size: 'small', variant: 'primary', icon: 'plus', onClick: () => setCreateOpen(true) }, t('board.add'))),
      ),
      h('div', { className: 'hs-row', style: { gap: 8, flexWrap: 'wrap' } },
        view === 'list' ? h(Select, { value: groupBy, onChange: (value) => { setGroupBy(value); try { localStorage.setItem('hiresynapse.pipelineGroupBy', value) } catch {} }, options: [{ value: 'stage', label: '按阶段分组' }, { value: 'client', label: '按公司分组' }, { value: 'job', label: '按职位分组' }], className: 'is-small', style: { width: 130 } }) : null,
        clientFilter ? h(Chip, { tone: 'accent', onRemove: () => setClientFilter(null) }, `客户：${clientFilter.label}`) : h('div', { style: { width: 170 } }, h(EntityRefPicker, { api, type: 'client', value: clientFilter, onChange: (value) => setClientFilter(value && value.id ? value : null), t })),
        jobFilter ? h(Chip, { tone: 'accent', onRemove: () => setJobFilter(null) }, `职位：${jobFilter.label}`) : h('div', { style: { width: 190 } }, h(EntityRefPicker, { api, type: 'job', value: jobFilter, onChange: (value) => setJobFilter(value && value.id ? value : null), t })),
        h('span', { className: 'hs-spacer' }),
        h(IconBtn, { name: 'refresh', label: t('settings.rescan'), onClick: load }),
      ),
    ),
    loading && rows.length === 0 ? h('div', { className: 'hs-empty-small' }, t('list.loading')) : view === 'board' ? board : view === 'list' ? list : view === 'table' ? table : archive,
    menu ? h(Popover, { anchor: menu.el, onClose: () => setMenu(null), width: 200 }, h(StageMenu, { api, t, stages, pipeline: menu.pipeline, onClose: () => setMenu(null), onMoved: load })) : null,
    createOpen ? h(Modal, { title: t('board.add'), onClose: () => setCreateOpen(false), footer: [h(Btn, { key: 'c', onClick: () => setCreateOpen(false) }, t('common.cancel')), h(Btn, { key: 's', variant: 'primary', onClick: async () => { if (!talent || !job) return; try { await api.call('pipelines/create', { talentId: talent.id, jobId: job.id, stage: createStage }); setCreateOpen(false); setTalent(null); setJob(null); await load(); onChanged && onChanged() } catch (error) { toast(String(error.message || error), 'error') } } }, t('detail.save'))] },
      h('div', { className: 'hs-col' }, h('div', { className: 'hs-field' }, h('label', null, t('board.pickTalent')), h(EntityRefPicker, { api, type: 'talent', value: talent, onChange: setTalent, t, autoFocus: true })), h('div', { className: 'hs-field' }, h('label', null, t('board.pickJob')), h(EntityRefPicker, { api, type: 'job', value: job, onChange: setJob, t })), h('div', { className: 'hs-field' }, h('label', null, t('detail.stage')), h(Select, { value: createStage, onChange: setCreateStage, options: stages.map((entry) => ({ value: entry.id, label: entry.label })) }))),
    ) : null,
  )
}

function ArchivePage({ api, t, onOpen, onChanged }) {
  const [data, setData] = useState({ items: [], total: 0 })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [kind, setKind] = useState('')
  const [confirm, setConfirm] = useState(null)
  const [busy, setBusy] = useState('')
  const toast = useToast()
  const load = async () => {
    setLoading(true)
    setError('')
    try {
      const result = await api.call('archive/list', {})
      setData(result || { items: [], total: 0 })
    } catch (err) { setError(String(err.message || err)) } finally { setLoading(false) }
  }
  useEffect(() => { void load() }, [api])
  const labelOf = (item) => item.kind === 'pipeline' ? '流程' : item.kind === 'talent' ? '人才' : item.kind === 'job' ? '职位' : '公司'
  const iconOf = (item) => item.kind === 'pipeline' ? 'flow' : item.kind === 'talent' ? 'people' : item.kind === 'job' ? 'briefcase' : 'building'
  const items = (data.items || []).filter((item) => !kind || item.kind === kind)
  const counts = { '': data.items?.length || 0, talent: 0, job: 0, client: 0, pipeline: 0 }
  for (const item of data.items || []) counts[item.kind] = (counts[item.kind] || 0) + 1
  const openItem = (item) => item.kind === 'pipeline'
    ? onOpen({ name: 'pipeline', id: item.id })
    : onOpen({ name: 'detail', type: item.kind, id: item.id })
  const restore = async (item) => {
    setBusy(item.id)
    try {
      await api.call('archive/restore', { kind: item.kind, id: item.id })
      toast('已恢复')
      setConfirm(null)
      await load()
      if (onChanged) onChanged()
    } catch (err) { toast(String(err.message || err), 'error') } finally { setBusy('') }
  }
  const remove = async (item) => {
    setBusy(item.id)
    try {
      await api.call('archive/delete', { kind: item.kind, id: item.id, cascade: item.kind === 'client' })
      toast('已移入回收站')
      setConfirm(null)
      await load()
      if (onChanged) onChanged()
    } catch (err) { toast(String(err.message || err), 'error') } finally { setBusy('') }
  }
  return h('div', { className: 'hs-page' },
    h('div', { className: 'hs-page-head' },
      h('h2', { className: 'hs-crumb-current', style: { margin: 0 } }, '归档'),
      h('span', { className: 'hs-spacer' }),
      h('span', { className: 'hs-small hs-muted' }, `${data.total || 0} 项`),
    ),
    h('div', { className: 'hs-small hs-muted', style: { marginBottom: 10 } }, '归档内容不会出现在活跃列表和检索中。点击查看原内容；可恢复，也可删除到回收站。'),
    h('div', { className: 'hs-row hs-wrap', style: { gap: 5, marginBottom: 10 } },
      [['', '全部'], ['talent', '人才'], ['job', '职位'], ['client', '公司'], ['pipeline', '流程']].map(([id, label]) =>
        h('button', { key: id, type: 'button', className: cls('hs-pill is-small', kind === id && 'is-primary'), onClick: () => setKind(id) }, `${label} ${counts[id] || 0}`),
      ),
    ),
    error ? h('div', { className: 'hs-error', style: { marginBottom: 10 } }, error) : null,
    loading ? h(Spinner, null) : items.length === 0 ? h('div', { className: 'hs-empty-small' }, kind ? `暂无已归档的${labelOf({ kind })}` : '暂无归档内容') : h('div', { className: 'hs-col', style: { gap: 6 } },
      items.map((item) => h('div', { key: `${item.kind}-${item.id}`, className: 'hs-card hs-archive-row', role: 'button', tabIndex: 0, onClick: () => openItem(item), onKeyDown: (event) => { if (event.key === 'Enter') openItem(item) } },
        h(Icon, { name: iconOf(item), size: 17 }),
        h('div', { className: 'hs-archive-main' },
          h('div', { className: 'hs-archive-title' }, item.title || '—'),
          item.subtitle ? h('div', { className: 'hs-small hs-muted' }, item.subtitle) : null,
        ),
        h(Chip, null, labelOf(item)),
        h('span', { className: 'hs-small hs-muted' }, formatDate(item.archived_at)),
        h('div', { className: 'hs-row', style: { gap: 4 } },
          h(Btn, { size: 'small', icon: 'refresh', disabled: busy === item.id, onClick: (event) => { event.stopPropagation(); void restore(item) } }, '恢复'),
          h(Btn, { size: 'small', variant: 'danger', disabled: busy === item.id, onClick: (event) => { event.stopPropagation(); setConfirm(item) } }, '删除'),
        ),
      )),
    ),
    confirm ? h(Confirm, {
      title: '删除归档内容',
      danger: true,
      t,
      onCancel: () => setConfirm(null),
      onConfirm: () => { const item = confirm; void remove(item) },
      children: `确认删除「${confirm.title || ''}」？删除后将进入回收站，可在回收站恢复。`,
    }) : null,
  )
}

function RecyclePage({ api, t, onChanged }) {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [confirm, setConfirm] = useState(null)
  const [busy, setBusy] = useState('')
  const toast = useToast()
  const load = async () => {
    setLoading(true)
    setError('')
    try {
      setRows(await api.call('recycle/list', {}))
    } catch (err) {
      setError(String(err.message || err))
    } finally {
      setLoading(false)
    }
  }
  useEffect(() => { void load() }, [api])
  const restore = async (row) => {
    setBusy(row.id)
    try {
      const result = await api.call('recycle/restore', { id: row.id })
      toast(result.warnings && result.warnings.length ? result.warnings.join('；') : t('recycle.restored'))
      await load()
      if (onChanged) onChanged()
    } catch (err) {
      toast(String(err.message || err), 'error')
    } finally {
      setBusy('')
    }
  }
  const purge = async (row) => {
    setBusy(row.id)
    try {
      await api.call('recycle/purge', { id: row.id })
      toast(t('recycle.purged'))
      await load()
      if (onChanged) onChanged()
    } catch (err) {
      toast(String(err.message || err), 'error')
    } finally {
      setBusy('')
    }
  }
  const emptyAll = async () => {
    setBusy('*')
    try {
      await api.call('recycle/empty', {})
      toast(t('recycle.purged'))
      await load()
      if (onChanged) onChanged()
    } catch (err) {
      toast(String(err.message || err), 'error')
    } finally {
      setBusy('')
    }
  }
  const daysLeft = (row) => Math.max(0, Math.ceil((Date.parse(row.purge_at) - Date.now()) / 86400000))
  return h(
    'div',
    { className: 'hs-page' },
    h('div', { className: 'hs-page-head' }, h('h2', { className: 'hs-crumb-current', style: { margin: 0 } }, t('recycle.title')), h('span', { className: 'hs-spacer' }), rows.length ? h(Btn, { size: 'small', variant: 'danger', onClick: () => setConfirm({ kind: 'empty' }), disabled: Boolean(busy) }, t('recycle.emptyAll')) : null),
    h('div', { className: 'hs-small hs-muted', style: { marginBottom: 12 } }, t('recycle.hint')),
    error ? h('div', { className: 'hs-error', style: { marginBottom: 10 } }, error) : null,
    loading ? h(Spinner, null) : rows.length === 0 ? h('div', { className: 'hs-empty-small' }, t('recycle.empty')) : h(
      'div',
      { className: 'hs-col', style: { gap: 10 } },
      rows.map((row) => h(
        'div',
        { key: row.id, className: 'hs-card' },
        h(
          'div',
          { className: 'hs-row', style: { gap: 8, alignItems: 'flex-start' } },
          h(Icon, { name: row.entity_type === 'client' ? 'building' : row.entity_type === 'job' ? 'briefcase' : 'people', size: 18 }),
          h(
            'div',
            { style: { minWidth: 0, flex: 1 } },
            h('div', { style: { fontWeight: 700 } }, row.title),
            h('div', { className: 'hs-small hs-muted' }, `${formatDateTime(row.created_at)} · ${t('recycle.remaining', { n: daysLeft(row) })}`),
            h(
              'div',
              { className: 'hs-row hs-wrap', style: { gap: 5, marginTop: 6 } },
              String(row.entity_type || '').startsWith('org') ? h('span', null,
                row.summary.orgNodes ? h(Chip, null, `组织节点 ${row.summary.orgNodes}`) : null,
                row.summary.orgMembers ? h(Chip, null, `成员 ${row.summary.orgMembers}`) : null,
                row.summary.orgEdges ? h(Chip, null, `关系 ${row.summary.orgEdges}`) : null,
              ) : h('span', null,
                h(Chip, null, `${t('recycle.entities')} ${row.summary.entities || 0}`),
                row.summary.jobs ? h(Chip, null, `${t('recycle.jobs')} ${row.summary.jobs}`) : null,
                h(Chip, null, `${t('recycle.pipelines')} ${row.summary.pipelines || 0}`),
                h(Chip, null, `${t('recycle.documents')} ${row.summary.documents || 0}`),
                h(Chip, null, `${t('recycle.files')} ${row.summary.files || 0}`),
              ),
            ),
          ),
          h('div', { className: 'hs-row', style: { gap: 4 } },
            h(Btn, { size: 'small', icon: 'refresh', onClick: () => setConfirm({ kind: 'restore', row }), disabled: Boolean(busy) }, t('recycle.restore')),
            h(Btn, { size: 'small', variant: 'danger', onClick: () => setConfirm({ kind: 'purge', row }), disabled: Boolean(busy) }, t('recycle.purge')),
          ),
        ),
        h('div', { className: 'hs-small hs-muted', style: { marginTop: 6 } }, `${t('recycle.purgeAt')}：${formatDateTime(row.purge_at)}`),
      )),
    ),
    confirm
      ? h(Confirm, {
          title: confirm.kind === 'empty' ? t('recycle.emptyAll') : confirm.kind === 'restore' ? t('recycle.restore') : t('recycle.purge'),
          danger: confirm.kind !== 'restore',
          t,
          onCancel: () => setConfirm(null),
          onConfirm: () => {
            const current = confirm
            setConfirm(null)
            if (current.kind === 'empty') void emptyAll()
            else if (current.kind === 'restore') void restore(current.row)
            else void purge(current.row)
          },
          children: confirm.kind === 'empty' ? t('recycle.emptyConfirm') : confirm.kind === 'restore' ? t('recycle.restoreConfirm') : t('recycle.purgeConfirm'),
        })
      : null,
  )
}

function FilesPage({ api, t, onOpen }) {
  const fileColumns = [
    { id: 'name', label: t('files.name'), width: 260 },
    { id: 'status', label: t('files.status'), width: 130 },
    { id: 'entities', label: t('files.entities'), width: 220 },
    { id: 'location', label: t('files.location'), width: 320 },
    { id: 'actions', label: '', width: 104 },
  ]
  const { widthOf, resize, reset } = useColumnWidths('files', fileColumns, (column) => column.width)
  const [state, setState] = useState(() => {
    let saved = null
    try {
      saved = JSON.parse(localStorage.getItem('hiresynapse.fileFilters') || 'null')
    } catch {}
    return {
      loading: true,
      rows: [],
      total: 0,
      status: saved && typeof saved.status === 'string' ? saved.status : '',
      query: saved && typeof saved.query === 'string' ? saved.query : '',
      error: '',
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem('hiresynapse.fileFilters', JSON.stringify({ status: state.status, query: state.query }))
    } catch {}
  }, [state.status, state.query])
  const [preview, setPreview] = useState(null)
  const [previewRow, setPreviewRow] = useState(null)
  const debounced = useDebounced(state.query, 260)
  const toast = useToast()
  const load = useCallback(async () => {
    setState((prev) => ({ ...prev, loading: true, error: '' }))
    try {
      const page = await api.call('documents/list', { status: state.status, query: debounced, limit: 200 })
      setState((prev) => ({ ...prev, loading: false, rows: page.items, total: page.total }))
    } catch (error) {
      setState((prev) => ({ ...prev, loading: false, error: String(error.message || error) }))
    }
  }, [api, state.status, debounced])
  useEffect(() => {
    void load()
    const refresh = () => { if (!document.hidden) void load() }
    window.addEventListener('focus', refresh)
    document.addEventListener('visibilitychange', refresh)
    return () => { window.removeEventListener('focus', refresh); document.removeEventListener('visibilitychange', refresh) }
  }, [load])
  const act = async (endpoint, payload) => {
    try {
      await api.call(endpoint, payload)
      await load()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  const STATUSES = ['', 'new', 'pending', 'extracting', 'analyzing', 'ready', 'failed', 'unsupported', 'skipped']
  return h(
    'div',
    { className: 'hs-page' },
    h(
      'div',
      { className: 'hs-toolbar' },
      h(SearchBox, { value: state.query, onChange: (query) => setState((prev) => ({ ...prev, query })), t }),
      h(Select, { value: state.status, onChange: (status) => setState((prev) => ({ ...prev, status })), options: STATUSES.map((status) => ({ value: status, label: status ? t(`files.status.${status}`) : t('list.any') })), className: 'is-small' }),
      state.status || state.query ? h(Btn, { size: 'small', variant: 'ghost', icon: 'close', onClick: () => setState((prev) => ({ ...prev, status: '', query: '' })) }, t('list.clearFilters')) : null,
      h('span', { className: 'hs-spacer' }),
      h(Btn, { size: 'small', icon: 'refresh', onClick: load }, t('settings.rescan')),
    ),
    state.error ? h('div', { className: 'hs-error' }, state.error) : null,
    state.loading && state.rows.length === 0
      ? h('div', { className: 'hs-empty-small' }, t('list.loading'))
      : state.rows.length === 0
        ? h(Empty, { title: t('files.empty'), hint: t('list.emptyHint') })
        : h(
            'div',
            { className: 'hs-table-wrap' },
            h(
              'table',
              { className: 'hs-table', style: { minWidth: fileColumns.reduce((sum, column) => sum + widthOf(column), 0) } },
              h('colgroup', null, fileColumns.map((column) => h('col', { key: column.id, style: { width: widthOf(column) } }))),
              h('thead', null, h('tr', null, fileColumns.map((column) => h(ResizableTh, {
                key: column.id,
                width: widthOf(column),
                label: column.label,
                hint: t('list.resizeHint'),
                onResize: (width) => resize(column, width),
                onReset: () => reset(column),
              })))),
              h(
                'tbody',
                null,
                state.rows.map((row) =>
                  h(
                    'tr',
                    { key: row.id, tabIndex: 0, onClick: () => { setPreviewRow(row); setPreview(row.id) }, onKeyDown: (event) => { if (event.key === 'Enter') { setPreviewRow(row); setPreview(row.id) } } },
                    h('td', { className: 'hs-cell-title', title: row.name }, h('span', { className: 'hs-row', style: { gap: 8, overflow: 'hidden' } }, h(Icon, { name: 'file', size: 15 }), h('span', { className: 'hs-ellipsis', style: { minWidth: 0 } }, row.name))),
                    h('td', null, h(CellStatus, { value: t(`files.status.${row.status}`), tone: row.status === 'ready' ? 'good' : row.status === 'failed' || row.status === 'missing' ? 'bad' : row.status === 'unsupported' ? 'warn' : undefined })),
                    h('td', { className: 'hs-small', title: row.entity_titles || '' }, row.entity_titles || '—'),
                    h('td', { className: 'hs-small hs-muted hs-ellipsis', title: row.primary_path || row.rel_path || '' }, row.primary_path || row.rel_path),
                    h(
                      'td',
                      { onClick: (event) => event.stopPropagation() },
                      h(
                        'div',
                        { className: 'hs-row', style: { gap: 2, justifyContent: 'flex-end' } },
                        h(IconBtn, { name: 'folder', label: t('detail.reveal'), onClick: () => act('documents/reveal', { id: row.id }) }),
                        row.organized
                          ? h(IconBtn, { name: 'arrowLeft', label: t('detail.undoOrganize'), onClick: () => act('documents/undoOrganize', { id: row.id }) })
                          : h(IconBtn, { name: 'folder', label: t('detail.organize'), onClick: () => act('documents/organize', { id: row.id }) }),
                        h(IconBtn, { name: 'refresh', label: t('files.reprocess'), onClick: () => act('documents/reprocess', { id: row.id }) }),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ),
    preview && previewRow
      ? h(
          Modal,
          { title: previewRow.name, onClose: () => { setPreview(null); setPreviewRow(null) }, width: 760 },
          h(FilePreview, { api, t, document: previewRow, onInvalid: () => { setPreview(null); setPreviewRow(null); void load() } }),
        )
      : null,
  )
}

function QueueAssistModal({ api, t, item, onClose, onChanged }) {
  const [instruction, setInstruction] = useState('')
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const examples = [t('queue.assistExample1'), t('queue.assistExample2'), t('queue.assistExample3'), t('queue.assistExample4')]
  const run = async () => {
    const text = instruction.trim()
    if (!text) return
    setBusy(true)
    setError('')
    try {
      const value = await api.call('queue/assist', { id: item.id, instruction: text })
      setResult(value)
      if (value && value.queueResolved) onChanged()
    } catch (err) {
      setError(String(err.message || err))
    } finally {
      setBusy(false)
    }
  }
  return h(
    Modal,
    {
      title: t('queue.assist'),
      onClose,
      width: 680,
      footer: [
        h(Btn, { key: 'cancel', onClick: onClose }, t('common.close')),
        h(Btn, { key: 'run', variant: 'primary', icon: 'sparkles', onClick: run, disabled: busy || !instruction.trim() }, busy ? t('detail.generating') : t('queue.assistRun')),
      ],
    },
    h('div', { className: 'hs-small hs-muted' }, `${t(`queue.kind.${item.kind}`)} · ${item.reason || ''}`),
    h('p', { className: 'hs-small hs-muted', style: { margin: '8px 0' } }, t('queue.assistHint')),
    h(TextArea, {
      value: instruction,
      onChange: setInstruction,
      rows: 5,
      autoFocus: true,
      placeholder: t('queue.assistPlaceholder'),
      onKeyDown: (event) => {
        if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
          event.preventDefault()
          void run()
        }
      },
    }),
    h(
      'div',
      { className: 'hs-row hs-wrap', style: { marginTop: 6, gap: 6 } },
      examples.map((example) =>
        h('span', { key: example, className: 'hs-chip', style: { cursor: 'pointer' }, onClick: () => setInstruction(example) }, example),
      ),
    ),
    result
      ? h(
          'div',
          { className: 'hs-card', style: { marginTop: 12 } },
          h(
            'div',
            { className: 'hs-row' },
            h(Chip, { tone: result.queueResolved ? 'good' : undefined }, result.queueResolved ? t('queue.assistResolved') : t('queue.assistNoChange')),
            h('span', { className: 'hs-spacer' }),
            h('span', { className: 'hs-tiny hs-muted' }, t('queue.assistAction', { action: result.action })),
          ),
          h('div', { className: 'hs-small', style: { marginTop: 6, whiteSpace: 'pre-wrap' } }, result.explanation || ''),
        )
      : null,
    error ? h('div', { className: 'hs-error', style: { marginTop: 10 } }, error) : null,
  )
}

function QueuePage({ api, t, rules, onNavigate, focusId = '' }) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [rawOpen, setRawOpen] = useState({})
  const [confirmed, setConfirmed] = useState({})
  const [dictDrafts, setDictDrafts] = useState({})
  const [assistItem, setAssistItem] = useState(null)
  const toast = useToast()
  const load = useCallback(async () => {
    setLoading(true)
    try {
      setItems(await api.call('queue/list', { status: 'open' }))
      if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('hiresynapse:queue-changed'))
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setLoading(false)
    }
  }, [api])
  useEffect(() => {
    void load()
  }, [load])
  useEffect(() => {
    if (!focusId || loading || !items.some((item) => item.id === focusId)) return
    if (typeof document === 'undefined' || typeof document.getElementById !== 'function') return
    const node = document.getElementById(`hs-queue-item-${focusId}`)
    if (node && typeof node.scrollIntoView === 'function') node.scrollIntoView({ block: 'center', behavior: 'smooth' })
  }, [focusId, loading, items])
  const resolve = async (item, action = 'done') => {
    try {
      await api.call('queue/resolve', { id: item.id, action })
      await load()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  const reprocess = async (item) => {
    if (!item.ref_id) return resolve(item, 'done')
    try {
      await api.call('documents/reprocess', { id: item.ref_id })
      await resolve(item, 'done')
      toast(t('queue.reprocessQueued'))
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  const reveal = async (item) => {
    if (!item.ref_id) return
    try {
      await api.call('documents/reveal', { id: item.ref_id })
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  const rescan = async (item) => {
    try {
      await api.call('scan/now', {})
      await resolve(item, 'done')
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  const confirmEntry = async (entry) => {
    try {
      await api.call('dict/upsert', { dict: entry.dict, id: entry.id, canonical: entry.canonical, status: 'verified' })
      setConfirmed((prev) => ({ ...prev, [entry.id]: true }))
      toast(t('settings.saved'))
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  const resolveDictIssue = async (item, index, mode = 'alias') => {
    const key = `${item.id}:${index}`
    const canonical = String(dictDrafts[key] || '').trim()
    if (mode !== 'ignore' && !canonical) {
      toast(t('queue.dictStandardPlaceholder'), 'error')
      return
    }
    try {
      const result = await api.call('dict/pending/resolve', { queueId: item.id, index, mode, canonical })
      if (result && result.resumed === 'import') toast('字典已确认，导入已继续')
      else if (result && result.resumed === 'document') toast('字典已确认，正在重新解析文档')
      else toast(t('queue.dictResolved'))
      await load()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  const resolveContentReview = async (item, apply) => {
    try {
      await api.call(apply ? 'content/review/apply' : 'content/review/reject', { id: item.id })
      await load()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  const groups = {}
  for (const item of items) (groups[item.kind] = groups[item.kind] || []).push(item)
  const renderActions = (item) => {
    const buttons = []
    if (item.kind === 'content_review') {
      buttons.push(h(Btn, { size: 'small', onClick: () => resolveContentReview(item, false) }, t('queue.ignore')))
      buttons.push(h(Btn, { size: 'small', variant: 'primary', onClick: () => resolveContentReview(item, true) }, t('queue.resolve')))
      return h('div', { className: 'hs-row hs-wrap', style: { marginTop: 8 } }, buttons)
    }
    if (item.kind === 'wiki_review') {
      if (item.payload && item.payload.entityId) {
        buttons.push(h(Btn, { size: 'small', variant: 'primary', icon: 'user', onClick: () => onNavigate({ name: 'detail', type: 'client', id: item.payload.entityId }) }, t('queue.openRecord')))
      }
      return h('div', { className: 'hs-row hs-wrap', style: { marginTop: 8 } }, buttons)
    }
    if (item.kind === 'dict_pending') {
      buttons.push(h(Btn, { key: 'settings', size: 'small', icon: 'settings', onClick: () => onNavigate({ name: 'settings', section: 'dicts' }) }, t('queue.dictOpenSettings')))
      return h('div', { className: 'hs-row hs-wrap', style: { marginTop: 8 } }, buttons)
    }
    buttons.push(h(Btn, { key: 'assist', size: 'small', icon: 'sparkles', onClick: () => setAssistItem(item) }, t('queue.assist')))
    if (item.kind === 'extract_failed' || item.kind === 'unknown_type' || item.kind === 'low_confidence') {
      buttons.push(h(Btn, { key: 'retry', size: 'small', variant: 'primary', icon: 'refresh', onClick: () => reprocess(item) }, t('queue.retryAnalyze')))
      if (item.ref_id) buttons.push(h(Btn, { key: 'reveal', size: 'small', icon: 'folder', onClick: () => reveal(item) }, t('queue.reveal')))
    } else if (item.kind === 'organize_failed') {
      buttons.push(h(Btn, { key: 'retry', size: 'small', variant: 'primary', icon: 'folder', onClick: () => resolve(item, 'retry') }, t('queue.retryOrganize')))
      if (item.ref_id) buttons.push(h(Btn, { key: 'reveal', size: 'small', icon: 'search', onClick: () => reveal(item) }, t('queue.reveal')))
    } else if (item.kind === 'missing_file') {
      buttons.push(h(Btn, { key: 'rescan', size: 'small', variant: 'primary', icon: 'refresh', onClick: () => rescan(item) }, t('queue.rescan')))
    } else if (item.kind === 'duplicate') {
      if (item.payload && item.payload.existingEntityId) {
        buttons.push(h(Btn, {
          key: 'existing',
          size: 'small',
          icon: 'user',
          onClick: () => onNavigate({ name: 'detail', type: item.payload.existingEntityType || 'talent', id: item.payload.existingEntityId }),
        }, t('queue.openExisting')))
      }
      if (item.ref_id) buttons.push(h(Btn, { key: 'reveal', size: 'small', icon: 'folder', onClick: () => reveal(item) }, t('queue.reveal')))
      buttons.push(h(Btn, { key: 'done', size: 'small', variant: 'primary', onClick: () => resolve(item, 'done') }, t('queue.markDone')))
    } else if (item.kind === 'review') {
      if (item.payload && item.payload.entityId) {
        buttons.push(h(Btn, {
          key: 'entity',
          size: 'small',
          icon: 'user',
          onClick: () => onNavigate({ name: 'detail', type: item.payload.entityType || 'talent', id: item.payload.entityId }),
        }, t('queue.openRecord')))
      }
      if (item.ref_id) buttons.push(h(Btn, { key: 'reveal', size: 'small', icon: 'folder', onClick: () => reveal(item) }, t('queue.reveal')))
      if (item.ref_id) buttons.push(h(Btn, { key: 'retry', size: 'small', icon: 'refresh', onClick: () => reprocess(item) }, t('queue.retryAnalyze')))
      buttons.push(h(Btn, { key: 'done', size: 'small', variant: 'primary', onClick: () => resolve(item, 'done') }, t('queue.markDone')))
    } else if (item.kind === 'dict_proposed') {
      const entries = item.payload && Array.isArray(item.payload.entries) ? item.payload.entries : []
      const allConfirmed = entries.length > 0 && entries.every((entry) => confirmed[entry.id])
      buttons.push(h(Btn, { key: 'settings', size: 'small', icon: 'settings', onClick: () => onNavigate({ name: 'settings', section: 'dicts' }) }, t('queue.openSettings')))
      buttons.push(h(Btn, { key: 'done', size: 'small', variant: allConfirmed ? 'primary' : 'default', onClick: () => resolve(item, 'done') }, t('queue.dictDone')))
    }
    buttons.push(h('span', { key: 'spacer', className: 'hs-spacer' }))
    buttons.push(h(Btn, { key: 'ignore', size: 'small', variant: 'ghost', onClick: () => resolve(item, 'ignore') }, t('queue.ignore')))
    return h('div', { className: 'hs-row hs-wrap', style: { marginTop: 8 } }, buttons)
  }
  const renderPayload = (item) => {
    const payload = item.payload || {}
    const lines = []
    if (payload.relPath) lines.push(h('div', { key: 'path', className: 'hs-small hs-muted' }, payload.relPath))
    if (payload.warning) lines.push(h('div', { key: 'warning', className: 'hs-small' }, payload.warning))
    if (payload.summary) lines.push(h('div', { key: 'summary', className: 'hs-small hs-muted' }, payload.summary))
    if (item.kind === 'missing_file') lines.push(h('div', { key: 'hint', className: 'hs-small hs-muted' }, t('queue.missingHint')))
    if (item.kind === 'duplicate') {
      if (payload.existingRelPath) lines.push(h('div', { key: 'existingPath', className: 'hs-small hs-muted' }, `${t('queue.openExisting')}：${payload.existingRelPath}`))
      lines.push(h('div', { key: 'dupHint', className: 'hs-small hs-muted' }, t('queue.duplicateHint')))
    }
    if (item.kind === 'dict_proposed' && payload.entries) {
      lines.push(h('div', { key: 'hint', className: 'hs-small hs-muted', style: { marginTop: 4 } }, t('queue.entriesHint')))
      lines.push(
        h(
          'div',
          { key: 'entries', className: 'hs-col', style: { marginTop: 6, gap: 4 } },
          payload.entries.map((entry) =>
            h(
              'div',
              { key: entry.id, className: 'hs-row', style: { gap: 8 } },
              h(Chip, { tone: 'accent' }, entry.dict),
              h('span', { className: 'hs-small hs-ellipsis', style: { flex: 1 } }, entry.canonical),
              confirmed[entry.id]
                ? h(Chip, { tone: 'good' }, t('queue.confirmed'))
                : h(Btn, { size: 'small', onClick: () => confirmEntry(entry) }, t('queue.confirmEntry')),
            ),
          ),
        ),
      )
    }
    if (item.kind === 'content_review') {
      lines.push(h('div', { key: 'reviewHint', className: 'hs-small hs-muted' }, `AI 建议更新：${payload.source || '文件解析'}`))
      lines.push(h('div', { key: 'reviewAfter', className: 'hs-preview-text hs-small', style: { marginTop: 5 } }, String(payload.after || '').slice(0, 1200)))
    }
    if (item.kind === 'dict_pending' && Array.isArray(payload.issues)) {
      lines.push(h('div', { key: 'dictHint', className: 'hs-small hs-muted', style: { marginBottom: 6 } }, t('queue.dictPendingHint')))
      lines.push(h('div', { key: 'dictIssues', className: 'hs-col', style: { gap: 8 } }, payload.issues.map((issue, index) => {
        const key = `${item.id}:${index}`
        if (issue.status && issue.status !== 'open') {
          return h('div', { key: index, className: 'hs-row', style: { gap: 8 } },
            h(Chip, { tone: 'good' }, t('queue.dictResolved')),
            h('span', { className: 'hs-small' }, `${issue.fieldLabel || issue.fieldId}：${issue.raw}`),
            issue.canonical ? h('span', { className: 'hs-small hs-muted' }, `→ ${issue.canonical}`) : null,
          )
        }
        return h('div', { key: index, className: 'hs-card', style: { padding: 8 } },
          h('div', { className: 'hs-row', style: { gap: 6, marginBottom: 6 } },
            h(Chip, { tone: 'warn' }, issue.dict),
            h('span', { className: 'hs-small' }, issue.fieldLabel || issue.fieldId),
            h('span', { className: 'hs-small hs-muted' }, `原始值：${issue.raw}`),
          ),
          h('div', { className: 'hs-row hs-wrap', style: { gap: 6 } },
            h(Input, { value: dictDrafts[key] || '', onChange: (value) => setDictDrafts((prev) => ({ ...prev, [key]: value })), placeholder: t('queue.dictStandardPlaceholder'), style: { minWidth: 220, flex: 1 } }),
            h(Btn, { size: 'small', variant: 'primary', icon: 'check', onClick: () => resolveDictIssue(item, index, 'alias') }, t('queue.dictConfirmAlias')),
            h(Btn, { size: 'small', variant: 'ghost', onClick: () => resolveDictIssue(item, index, 'ignore') }, t('queue.dictIgnoreField')),
          ),
        )
      })))
    }
    if (payload.raw) {
      lines.push(
        h(
          'div',
          { key: 'raw' },
          h(Btn, { size: 'small', variant: 'ghost', onClick: () => setRawOpen((prev) => ({ ...prev, [item.id]: !prev[item.id] })) }, rawOpen[item.id] ? t('queue.hideRaw') : t('queue.viewRaw')),
          rawOpen[item.id] ? h('pre', { className: 'hs-raw' }, payload.raw) : null,
        ),
      )
    }
    return lines.length ? h('div', { style: { marginTop: 4 } }, lines) : null
  }
  return h(
    'div',
    { className: 'hs-page' },
    loading && items.length === 0
      ? h('div', { className: 'hs-empty-small' }, t('list.loading'))
      : items.length === 0
        ? h(Empty, { title: t('queue.empty') })
        : Object.keys(groups).map((kind) =>
            h(
              'div',
              { key: kind, className: 'hs-card', style: { marginBottom: 12 } },
              h('h3', null, t(`queue.kind.${kind}`), h(Chip, { tone: 'warn' }, groups[kind].length)),
              groups[kind].map((item) =>
                h(
                  'div',
                  { key: item.id, id: `hs-queue-item-${item.id}`, className: cls('hs-note', focusId === item.id && 'is-focused') },
                  h('div', { className: 'hs-note-head' }, h('span', { className: 'hs-ellipsis' }, item.reason || ''), h('span', { className: 'hs-spacer' }), h('span', null, timeAgo(item.created_at, t))),
                  renderPayload(item),
                  renderActions(item),
                ),
              ),
            ),
          ),
    assistItem ? h(QueueAssistModal, { api, t, item: assistItem, onClose: () => setAssistItem(null), onChanged: load }) : null,
  )
}

// ---------------------------------------------------------------- settings

function SettingsSection({ title, sub, children }) {
  return h('div', { className: 'hs-settings-section' }, h('h3', null, title), sub ? h('p', { className: 'hs-sub' }, sub) : null, children)
}

function useFullRules(api) {
  const [rules, setRules] = useState(null)
  const [error, setError] = useState('')
  const load = useCallback(async () => {
    setError('')
    try {
      setRules(await api.call('rules/get'))
    } catch (err) {
      setError(String(err.message || err))
    }
  }, [api])
  useEffect(() => {
    void load()
  }, [load])
  return { rules, setRules, error, reload: load }
}

const SYSTEM_PROMPT_IDS = ['parse', 'import', 'tagging']

function PromptEditor({ api, t, rules, promptMeta, promptIds = SYSTEM_PROMPT_IDS, onSaved }) {
  const [promptId, setPromptId] = useState(promptIds[0] || '')
  const [draft, setDraft] = useState(rules.prompts[promptId] ? rules.prompts[promptId].text : '')
  const toast = useToast()
  const [saving, setSaving] = useState(false)
  useEffect(() => {
    if (!promptIds.includes(promptId)) setPromptId(promptIds[0] || '')
  }, [promptId, promptIds.join('|')])
  useEffect(() => {
    setDraft(rules.prompts[promptId] ? rules.prompts[promptId].text : '')
  }, [promptId, rules])
  const save = async () => {
    setSaving(true)
    try {
      const next = JSON.parse(JSON.stringify(rules))
      next.prompts[promptId] = { ...next.prompts[promptId], text: draft }
      const result = await api.call('rules/save', { rules: next })
      if (!result.ok) throw new Error((result.errors || []).join('\n'))
      toast(t('settings.rulesSaved'))
      onSaved()
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setSaving(false)
    }
  }
  const meta = (promptMeta && promptMeta[promptId]) || {}
  const vars = Array.isArray(meta.vars) ? meta.vars : []
  return h(
    'div',
    null,
    h(
      'div',
      { className: 'hs-row', style: { marginBottom: 8 } },
      h(Select, { value: promptId, onChange: setPromptId, options: Object.entries(rules.prompts).filter(([id]) => promptIds.includes(id)).map(([id, prompt]) => ({ value: id, label: prompt.title || id })), className: 'is-small' }),
      h('span', { className: 'hs-spacer' }),
      h(Btn, { size: 'small', variant: 'primary', onClick: save, disabled: saving }, t('detail.save')),
    ),
    meta.usage ? h('div', { className: 'hs-small hs-muted', style: { marginBottom: 8 } }, meta.usage) : null,
    h(TextArea, { value: draft, onChange: setDraft, rows: 16, style: { minHeight: 320 } }),
    h(
      'div',
      { className: 'hs-row hs-wrap', style: { marginTop: 6 } },
      h('span', { className: 'hs-tiny hs-muted' }, t('settings.promptVars')),
      vars.length
        ? vars.map((name) => h('span', { key: name, className: 'hs-token', onClick: () => setDraft((prev) => `${prev}{{${name}}}`) }, `{{${name}}}`))
        : h('span', { className: 'hs-small hs-muted' }, '当前提示词没有可用变量'),
    ),
  )
}

const SKILL_CATEGORIES = [
  { id: 'common', label: '通用', hint: '所有详情页都会显示' },
  { id: 'talent', label: '人才', hint: '仅在人才详情页显示' },
  { id: 'job', label: '职位', hint: '仅在职位详情页显示' },
  { id: 'client', label: '公司', hint: '仅在公司详情页显示' },
  { id: 'pipeline', label: '流程', hint: '仅在流程/寻访匹配中显示，可使用 job_json' },
]

function newSkillTemplate(category = 'common') {
  const prompt = category === 'pipeline'
    ? '对比给定的人才资料与职位资料完成分析，并输出 Markdown 正文。\n\n<talent>\n{{entity_json}}\n</talent>\n\n<job>\n{{job_json}}\n</job>\n\n<notes>\n{{notes}}\n</notes>\n\n今天：{{today}}'
    : '根据以下资料完成处理，并输出 Markdown 正文。\n\n<entity>\n{{entity_json}}\n</entity>\n\n<notes>\n{{notes}}\n</notes>\n\n<source>\n{{source_text}}\n</source>\n\n<pipelines>\n{{pipelines}}\n</pipelines>\n\n<files>\n{{files}}\n</files>\n\n今天：{{today}}'
  return {
    id: `skill_${Date.now().toString(36)}`,
    title: '',
    category,
    description: '',
    destination: 'auto',
    prompt,
  }
}

function SkillEditModal({ api, t, skill, isNew, busy, onSave, onDelete, onClose, skillVars }) {
  const [draft, setDraft] = useState(() => ({ ...skill }))
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [confirmGenerate, setConfirmGenerate] = useState(false)
  const [request, setRequest] = useState('')
  const [generating, setGenerating] = useState(false)
  const [generateError, setGenerateError] = useState('')
  const [generated, setGenerated] = useState(false)
  const update = (patch) => setDraft((previous) => ({ ...previous, ...patch }))
  const category = ['common', 'talent', 'job', 'client', 'pipeline'].includes(draft.category) ? draft.category : 'common'
  const vars = skillVars && Array.isArray(skillVars[category]) ? skillVars[category] : []
  const close = () => { if (!busy && !generating) onClose() }
  const changeCategory = (value) => {
    const previousTemplate = newSkillTemplate(category).prompt
    const previousPrompt = String(draft.prompt || '')
    const patch = { category: value }
    if (!previousPrompt.trim() || previousPrompt === previousTemplate) patch.prompt = newSkillTemplate(value).prompt
    update(patch)
  }
  const defaultPrompt = newSkillTemplate(category).prompt
  const hasEditableContent = Boolean(String(draft.title || '').trim() || String(draft.description || '').trim() || (String(draft.prompt || '').trim() && String(draft.prompt || '') !== defaultPrompt) || category !== 'common')
  const requestGenerate = () => {
    if (!request.trim() || generating) return
    if (hasEditableContent) setConfirmGenerate(true)
    else void generateDraft()
  }
  const generateDraft = async () => {
    const text = request.trim()
    if (!text || generating) return
    setGenerating(true)
    setGenerateError('')
    try {
      const result = await api.call('skills/draft', { description: text })
      const next = result && result.skill
      if (!next) throw new Error('AI 没有返回快捷技能草稿，请重试')
      setDraft((previous) => ({ ...previous, ...next, id: previous.id || next.id, destination: previous.destination || next.destination || 'auto' }))
      setGenerated(true)
    } catch (error) {
      setGenerateError(String(error.message || error))
    } finally {
      setGenerating(false)
    }
  }
  const modal = h(Modal, {
    title: isNew ? '新建快捷技能' : '快捷技能详情', onClose: close, width: 700,
    footer: [
      !isNew && onDelete ? h(Btn, { key: 'd', variant: 'danger', onClick: () => setConfirmDelete(true), disabled: busy || generating }, '删除') : null,
      h(Btn, { key: 'c', onClick: close, disabled: busy || generating }, t('common.cancel')),
      h(Btn, { key: 's', variant: 'primary', onClick: () => onSave(draft), disabled: busy || generating || !String(draft.title || '').trim() }, busy ? '保存中…' : '保存更改'),
    ].filter(Boolean),
  }, h('div', { className: 'hs-skill-editor' },
    isNew ? h('div', { className: 'hs-skill-draft' },
      h('div', { className: 'hs-skill-draft-title' }, h(Icon, { name: 'sparkles', size: 14 }), h('strong', null, '描述需求，让 AI 生成快捷技能草稿')),
      h(TextArea, {
        value: request,
        onChange: (value) => { setRequest(value); setGenerateError('') },
        rows: 4,
        maxLength: 4000,
        disabled: generating,
        placeholder: '例如：根据候选人的项目经历，提炼 3 个最有说服力的推荐亮点，每点附原文依据，并给出可追问的面试问题。',
      }),
      h('div', { className: 'hs-skill-draft-actions' },
        generateError
          ? h('span', { className: 'hs-small hs-error', title: generateError }, generateError)
          : h('span', { className: 'hs-skill-draft-note' }, generated ? '草稿已生成，请在下方检查并微调；重新生成前会确认是否覆盖当前字段。' : '生成后仍可修改；如果已填写字段，重新生成前会确认。'),
        h('span', { className: 'hs-spacer' }),
        h(Btn, { size: 'small', variant: 'primary', icon: 'sparkles', onClick: requestGenerate, disabled: generating || !request.trim() }, generating ? '生成中…' : generated ? '重新生成' : 'AI 生成草稿'),
      ),
    ) : null,
    h('div', { className: 'hs-field' }, h('label', null, '名称'), h(Input, { value: draft.title || '', onChange: (value) => update({ title: value }), placeholder: '例如：推荐评语', autoFocus: !isNew, disabled: generating })),
    h('div', { className: 'hs-field' }, h('label', null, '说明'), h(TextArea, { value: draft.description || '', onChange: (value) => update({ description: value }), rows: 2, placeholder: '这个快捷技能用来做什么', disabled: generating })),
    h('div', { className: 'hs-grid', style: { gridTemplateColumns: '1fr 1fr' } },
      h('div', { className: 'hs-field' }, h('label', null, '分类'), h(Select, { value: category, onChange: changeCategory, disabled: generating, options: SKILL_CATEGORIES.map((entry) => ({ value: entry.id, label: entry.label })) })),
      h('div', { className: 'hs-field' }, h('label', null, '输出到'), h(Select, { value: draft.destination || 'auto', onChange: (value) => update({ destination: value }), disabled: generating, options: [{ value: 'auto', label: '自动（按记录类型）' }, { value: 'record', label: '保存为 Skill 记录' }, { value: 'wiki', label: '写入公司档案' }] })),
    ),
    h('details', { className: 'hs-skill-advanced' },
      h('summary', null, '高级设置'),
      h('div', { className: 'hs-col', style: { gap: 10, marginTop: 8 } },
        h('div', { className: 'hs-field' }, h('label', null, '内部 ID'), h(Input, { value: draft.id || '', onChange: (value) => update({ id: value }), placeholder: t('settings.skillId'), disabled: generating })),
        h('div', { className: 'hs-field' }, h('label', null, '提示词'), h(TextArea, { value: draft.prompt || '', onChange: (value) => update({ prompt: value }), rows: 12, placeholder: t('settings.skillPrompt'), disabled: generating })),
        vars.length ? h('div', { className: 'hs-small hs-muted' }, `${t('settings.skillVars')}${vars.map((name) => `{{${name}}}`).join('、')}`) : null,
      ),
    ),
  ))
  return h('div', null, modal, confirmDelete ? h(Confirm, {
    title: '删除快捷技能', danger: true, t,
    onCancel: () => setConfirmDelete(false), onConfirm: () => onDelete(),
  }, `确定删除「${draft.title || draft.id}」吗？`) : null, confirmGenerate ? h(Confirm, {
    title: 'AI 生成将覆盖当前字段', t,
    onCancel: () => setConfirmGenerate(false),
    onConfirm: () => { setConfirmGenerate(false); void generateDraft() },
  }, '继续后，AI 会覆盖当前填写的名称、说明、分类和提示词。确定继续吗？') : null)
}

function SkillsEditor({ api, t, rules, onSaved, skillVars }) {
  const [busy, setBusy] = useState(false)
  const [editing, setEditing] = useState(null)
  const toast = useToast()
  const skills = Array.isArray(rules.skills) ? rules.skills : []
  const persist = async (nextSkills) => {
    setBusy(true)
    try {
      const next = JSON.parse(JSON.stringify(rules))
      next.skills = nextSkills
      const result = await api.call('rules/save', { rules: next })
      if (!result.ok) throw new Error((result.errors || []).join('\n'))
      rules.skills = result.rules ? result.rules.skills : nextSkills
      toast(t('settings.rulesSaved'))
      await onSaved()
      return true
    } catch (error) { toast(String(error.message || error), 'error'); return false } finally { setBusy(false) }
  }
  const saveSkill = async (draft) => {
    if (!editing) return
    const next = skills.slice()
    if (editing.index >= 0) next[editing.index] = draft
    else next.push(draft)
    if (await persist(next)) setEditing(null)
  }
  const deleteSkill = async () => {
    if (!editing) return
    const next = skills.filter((_, index) => index !== editing.index)
    if (await persist(next)) setEditing(null)
  }
  return h('div', { className: 'hs-skills-settings' },
    h('div', { className: 'hs-row', style: { marginBottom: 10 } },
      h('span', { className: 'hs-small hs-muted' }, `共 ${skills.length} 个快捷技能`),
      h('span', { className: 'hs-spacer' }),
      h(Btn, { size: 'small', variant: 'primary', icon: 'plus', onClick: () => setEditing({ index: -1, skill: newSkillTemplate() }) }, '新建快捷技能'),
    ),
    h('div', { className: 'hs-small hs-muted', style: { marginBottom: 12 } }, '快捷技能是 HireSynapse 自己的 AI 生成能力。点击一项查看名称、说明和配置；分类决定它在哪些详情页的快捷技能中显示。'),
    SKILL_CATEGORIES.map((category) => {
      const items = skills.map((skill, index) => ({ skill, index })).filter(({ skill }) => (skill.category || 'common') === category.id)
      return h('section', { key: category.id, className: 'hs-skill-group' },
        h('div', { className: 'hs-skill-group-head' },
          h('h4', null, category.label), h('span', { className: 'hs-skill-count' }, items.length), h('span', { className: 'hs-skill-group-hint' }, category.hint),
        ),
        items.length
          ? h('div', { className: 'hs-skill-rows' }, items.map(({ skill, index }) => h('button', {
              key: `${skill.id || index}`, type: 'button', className: 'hs-skill-row',
              onClick: () => setEditing({ index, skill: { ...skill } }),
            },
              h('span', { className: 'hs-skill-row-main' }, h('strong', null, skill.title || skill.id || '未命名快速技能'), h('span', { className: 'hs-skill-row-desc' }, skill.description || '—')),
              h(Icon, { name: 'chevronRight', size: 14 }),
            )))
          : h('div', { className: 'hs-skill-empty' }, '暂无'),
      )
    }),
    editing ? h(SkillEditModal, { api, t, skill: editing.skill, isNew: editing.index < 0, busy, skillVars, onSave: saveSkill, onDelete: deleteSkill, onClose: () => setEditing(null) }) : null,
  )
}

function ContentTemplatesEditor({ api, t, rules, onSaved }) {
  const [type, setType] = useState('talent')
  const [, force] = useState(0)
  const [busy, setBusy] = useState(false)
  const toast = useToast()
  const sections = rules.contentTemplates && Array.isArray(rules.contentTemplates[type]) ? rules.contentTemplates[type] : []
  const update = (index, patch) => {
    rules.contentTemplates[type][index] = { ...rules.contentTemplates[type][index], ...patch }
    force((value) => value + 1)
  }
  const add = () => {
    const slug = `custom_${Date.now()}`
    rules.contentTemplates[type] = [...sections, { slug, title: t('settings.newTemplateSection'), sort: (sections.length + 1) * 10, instruction: '', ...(type === 'job' ? { group: '职位详情' } : {}) }]
    force((value) => value + 1)
  }
  const remove = (index) => {
    rules.contentTemplates[type] = sections.filter((_, idx) => idx !== index)
    force((value) => value + 1)
  }
  const move = (index, delta) => {
    const target = index + delta
    if (target < 0 || target >= sections.length) return
    const next = sections.slice()
    const [item] = next.splice(index, 1)
    next.splice(target, 0, item)
    rules.contentTemplates[type] = next
    force((value) => value + 1)
  }
  const save = async () => {
    setBusy(true)
    try {
      const result = await api.call('rules/save', { rules: JSON.parse(JSON.stringify(rules)) })
      if (!result.ok) throw new Error((result.errors || []).join('\n'))
      toast(t('settings.rulesSaved'))
      await onSaved()
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setBusy(false)
    }
  }
  return h(
    'div',
    null,
    h('div', { className: 'hs-small hs-muted', style: { marginBottom: 10 } }, t('settings.contentTemplatesHint')),
    h('div', { className: 'hs-row hs-wrap', style: { gap: 4, marginBottom: 10 } },
      [['talent', t('nav.talent')], ['job', t('nav.job')], ['company', t('nav.client')]].map(([id, label]) =>
        h('button', { key: id, type: 'button', className: cls('hs-aside-tab', type === id && 'is-active'), onClick: () => setType(id) }, label),
      ),
    ),
    sections.map((section, index) =>
      h('div', { key: `${section.slug}-${index}`, className: 'hs-card', style: { padding: 10, marginBottom: 8 } },
        h('div', { className: 'hs-row', style: { gap: 6, marginBottom: 6 } },
          h('span', { className: 'hs-small hs-muted', style: { width: 22 } }, String(index + 1)),
          h(Input, { value: section.title || '', onChange: (value) => update(index, { title: value }), placeholder: t('settings.templateSectionTitle'), style: { flex: 1 } }),
          h(IconBtn, { name: 'chevronUp', size: 13, label: t('settings.moveUp'), onClick: () => move(index, -1) }),
          h(IconBtn, { name: 'chevronDown', size: 13, label: t('settings.moveDown'), onClick: () => move(index, 1) }),
          h(IconBtn, { name: 'trash', size: 13, label: t('common.delete'), onClick: () => remove(index) }),
        ),
        h('div', { className: 'hs-row', style: { gap: 6 } },
          type === 'job' ? h(Input, { value: section.group || '', onChange: (value) => update(index, { group: value }), placeholder: '目录分组（如 职位详情）', style: { width: 170 } }) : null,
          h(Input, { value: section.instruction || '', onChange: (value) => update(index, { instruction: value }), placeholder: t('settings.templateInstruction'), style: { flex: 1 } }),
        ),
      ),
    ),
    h('div', { className: 'hs-row', style: { marginTop: 12 } },
      h(Btn, { size: 'small', icon: 'plus', onClick: add }, t('settings.addTemplateSection')),
      h('span', { className: 'hs-spacer' }),
      h(Btn, { size: 'small', variant: 'primary', onClick: save, disabled: busy }, t('detail.save')),
    ),
  )
}

function ReportsEditor({ api, t, rules, onSaved }) {
  const [, force] = useState(0)
  const [busy, setBusy] = useState(false)
  const toast = useToast()
  const reports = rules.reports || { nameTemplate: '', templates: [] }
  const templates = Array.isArray(reports.templates) ? reports.templates : []
  const nameTemplates = Array.isArray(reports.nameTemplates) ? reports.nameTemplates : []
  const update = (index, patch) => {
    reports.templates[index] = { ...reports.templates[index], ...patch }
    force((value) => value + 1)
  }
  const updateNameTemplate = (index, patch) => {
    reports.nameTemplates[index] = { ...reports.nameTemplates[index], ...patch }
    if (index === 0) reports.nameTemplate = reports.nameTemplates[index].template || ''
    force((value) => value + 1)
  }
  const save = async () => {
    setBusy(true)
    try {
      const result = await api.call('rules/save', { rules: JSON.parse(JSON.stringify(rules)) })
      if (!result.ok) throw new Error((result.errors || []).join('\n'))
      toast(t('settings.rulesSaved'))
      await onSaved()
    } catch (error) { toast(String(error.message || error), 'error') } finally { setBusy(false) }
  }
  return h('div', null,
    h('div', { className: 'hs-field', style: { marginTop: 8 } }, h('label', null, '推荐报告命名模板（可配置多个，第一个为默认）')),
    nameTemplates.map((entry, index) => h('div', { key: entry.id || index, className: 'hs-row', style: { gap: 6, marginBottom: 6 } },
      h(Input, { value: entry.title || '', onChange: (value) => updateNameTemplate(index, { title: value }), placeholder: '模板名称', style: { width: 150 } }),
      h(Input, { value: entry.template || '', onChange: (value) => updateNameTemplate(index, { template: value }), placeholder: '{client}-{job}-{name}-{date}', style: { flex: 1 } }),
      h(IconBtn, { name: 'trash', size: 13, label: t('common.delete'), onClick: () => { if (reports.nameTemplates.length <= 1) return; reports.nameTemplates = reports.nameTemplates.filter((_, i) => i !== index); reports.nameTemplate = (reports.nameTemplates[0] || {}).template || ''; force((v) => v + 1) } }),
    )),
    h('div', { className: 'hs-row', style: { marginBottom: 6 } },
      h(Btn, { size: 'small', icon: 'plus', onClick: () => { reports.nameTemplates = [...nameTemplates, { id: `name_${Date.now()}`, title: '新命名模板', template: '{client}-{job}-{name}-{date}' }]; force((v) => v + 1) } }, '新增命名模板'),
    ),
    h('div', { className: 'hs-small hs-muted', style: { marginBottom: 8 } }, '可用变量：{client}、{job}、{name}、{talent}、{company}、{date}。日期示例：2026.12.21'),
    h('div', { className: 'hs-small hs-muted', style: { marginTop: 12, marginBottom: 6 } }, '推荐报告模版'),
    templates.map((template, index) => h('div', { key: template.id || index, className: 'hs-row', style: { gap: 6, marginBottom: 6 } },
      h(Input, { value: template.title || '', onChange: (value) => update(index, { title: value }), placeholder: '模版名称', style: { flex: 1 } }),
      h(Select, { value: template.kind || 'resume', onChange: (value) => update(index, { kind: value }), options: [{ value: 'resume', label: '复制原简历' }, { value: 'file', label: '自定义文件' }], className: 'is-small' }),
      template.kind === 'file' ? h(Input, { value: template.fileRel || '', onChange: (value) => update(index, { fileRel: value }), placeholder: '数据源内相对路径', style: { flex: 1 } }) : null,
      h(IconBtn, { name: 'trash', size: 13, label: t('common.delete'), onClick: () => { rules.reports.templates = templates.filter((_, i) => i !== index); force((v) => v + 1) } }),
    )),
    h('div', { className: 'hs-row', style: { marginTop: 8 } },
      h(Btn, { size: 'small', icon: 'plus', onClick: () => { rules.reports.templates = [...templates, { id: `report_${Date.now()}`, title: '新模版', kind: 'resume', fileRel: '' }]; force((v) => v + 1) } }, '新增模版'),
      h('span', { className: 'hs-spacer' }),
      h(Btn, { size: 'small', variant: 'primary', onClick: save, disabled: busy }, t('detail.save')),
    ),
  )
}

function FieldsEditor({ api, t, rules, onSaved }) {
  const [type, setType] = useState('talent')
  const [, force] = useState(0)
  const [advanced, setAdvanced] = useState(false)
  const toast = useToast()
  const fields = rules.fields[type] || []
  const update = (index, patch) => { rules.fields[type][index] = { ...rules.fields[type][index], ...patch }; force((value) => value + 1) }
  const remove = (index) => { if (rules.fields[type][index].required) return; rules.fields[type] = rules.fields[type].filter((_, i) => i !== index); force((value) => value + 1) }
  const add = () => {
    const id = `custom_${Date.now().toString(36)}`
    rules.fields[type] = [...fields, { id, label: '新字段', type: 'text' }]
    force((value) => value + 1)
  }
  const move = (index, direction) => {
    let target = index + direction
    while (target >= 0 && target < fields.length && fields[target].internal) target += direction
    if (target < 0 || target >= fields.length) return
    const list = [...fields]
    ;[list[index], list[target]] = [list[target], list[index]]
    rules.fields[type] = list
    force((value) => value + 1)
  }
  const save = async () => {
    try {
      const result = await api.call('rules/save', { rules: JSON.parse(JSON.stringify(rules)) })
      if (!result.ok) throw new Error((result.errors || []).join('\n'))
      toast(t('settings.rulesSaved'))
      onSaved()
    } catch (error) { toast(String(error.message || error), 'error') }
  }
  return h('div', null,
    h('div', { className: 'hs-row', style: { marginBottom: 8 } },
      h(Select, { value: type, onChange: setType, options: ['talent', 'job', 'client', 'pipeline'].map((entry) => ({ value: entry, label: t(`nav.${entry}`) })), className: 'is-small' }),
      h('span', { className: 'hs-spacer' }),
      h(Btn, { size: 'small', variant: advanced ? 'primary' : 'default', onClick: () => setAdvanced((value) => !value) }, advanced ? '收起高级字段选项' : '高级字段选项'),
      h(Btn, { size: 'small', icon: 'plus', onClick: add }, t('settings.addField')),
      h(Btn, { size: 'small', variant: 'primary', onClick: save }, t('detail.save')),
    ),
    h('div', { className: 'hs-small hs-muted', style: { marginBottom: 8 } }, '可以直接修改显示名称、列表显示和顺序。字段 ID 和类型属于高级选项，通常不需要修改。'),
    fields.map((field, index) => field.internal ? null : h('div', { key: index, className: 'hs-field-editor' },
      h('div', { className: 'hs-row', style: { gap: 6 } },
        advanced ? h('input', { className: 'hs-input', style: { width: 120 }, value: field.id, disabled: true, title: '字段 ID 创建后不可修改', placeholder: 'id' }) : null,
        h('input', { className: 'hs-input', style: advanced ? { width: 130 } : { flex: 1, minWidth: 140 }, value: field.label, onChange: (event) => update(index, { label: event.target.value }), placeholder: t('settings.fieldLabel') }),
        advanced ? h(Select, { value: field.type, onChange: (value) => update(index, { type: value }), options: UI.fieldTypes.map((entry) => ({ value: entry, label: entry })), className: 'is-small', disabled: Boolean(field.derived) }) : null,
        advanced ? (field.type === 'ref' && !field.derived
          ? h(Select, { value: field.dict || '', onChange: (value) => update(index, { dict: value }), options: Object.keys(rules.dictionaries || {}).map((name) => ({ value: name, label: name })), className: 'is-small' })
          : field.type === 'entity'
            ? h(Select, { value: field.entity || '', onChange: (value) => update(index, { entity: value }), options: ['client', 'job', 'talent'].map((entry) => ({ value: entry, label: entry })), className: 'is-small' })
            : field.type === 'select'
              ? h('input', { className: 'hs-input', style: { flex: 1, minWidth: 120 }, value: (field.options || []).join('/'), onChange: (event) => update(index, { options: event.target.value.split('/').filter(Boolean) }), placeholder: '选项/用/斜杠' })
              : null) : null,
        field.derived
          ? h('span', { className: 'hs-small hs-muted' }, '自动计算')
          : field.required
            ? h('span', { className: 'hs-small hs-muted' }, '必须字段')
            : h('label', { className: 'hs-row hs-tiny hs-muted', style: { gap: 4 } }, h('input', { type: 'checkbox', checked: Boolean(field.list), onChange: (event) => update(index, { list: event.target.checked }) }), t('settings.fieldList')),
        h(IconBtn, { name: 'chevronLeft', label: t('common.moveUp'), size: 13, onClick: () => move(index, -1) }),
        h(IconBtn, { name: 'chevronRight', label: t('common.moveDown'), size: 13, onClick: () => move(index, 1) }),
        field.required ? null : h(IconBtn, { name: 'trash', label: t('settings.fieldRemove'), size: 13, onClick: () => remove(index) }),
      ),
    )),
  )
}

function IdentityEditor({ api, t, rules, onSaved }) {
  const [type, setType] = useState('talent')
  const [, force] = useState(0)
  const groups = rules.identity[type] || []
  const toast = useToast()
  const fields = rules.fields[type] || []
  const save = async () => {
    try {
      const result = await api.call('rules/save', { rules: JSON.parse(JSON.stringify(rules)) })
      if (!result.ok) throw new Error((result.errors || []).join('\n'))
      toast(t('settings.rulesSaved'))
      onSaved()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  return h(
    'div',
    null,
    h(
      'div',
      { className: 'hs-row', style: { marginBottom: 8 } },
      h(Select, { value: type, onChange: setType, options: ['talent', 'job', 'client'].map((entry) => ({ value: entry, label: t(`nav.${entry}`) })), className: 'is-small' }),
      h('span', { className: 'hs-spacer' }),
      h(Btn, { size: 'small', icon: 'plus', onClick: () => { rules.identity[type] = [...groups, []]; force((value) => value + 1) } }, t('settings.identityAdd')),
      h(Btn, { size: 'small', variant: 'primary', onClick: save }, t('detail.save')),
    ),
    h('p', { className: 'hs-small hs-muted' }, t('settings.identityHint')),
    groups.map((group, index) =>
      h(
        'div',
        { key: index, className: 'hs-field-editor hs-row', style: { flexWrap: 'wrap' } },
        h('span', { className: 'hs-tiny hs-muted' }, `#${index + 1}`),
        group.map((fieldId, fieldIndex) =>
          h(
            'span',
            { key: `${fieldId}-${fieldIndex}`, className: 'hs-row', style: { gap: 2 } },
            h(Chip, { tone: 'accent' }, (fields.find((field) => field.id === fieldId) || {}).label || fieldId),
            h(IconBtn, { name: 'close', size: 11, label: 'remove', onClick: () => { group.splice(fieldIndex, 1); force((value) => value + 1) } }),
          ),
        ),
        h('span', { className: 'hs-spacer' }),
        h(Select, {
          value: '',
          onChange: (fieldId) => {
            if (fieldId && !group.includes(fieldId)) {
              group.push(fieldId)
              force((value) => value + 1)
            }
          },
          options: fields.map((field) => ({ value: field.id, label: field.label })),
          placeholder: t('settings.addField'),
          className: 'is-small',
        }),
        h(IconBtn, { name: 'trash', label: t('settings.identityRemove'), onClick: () => { rules.identity[type].splice(index, 1); force((value) => value + 1) } }),
      ),
    ),
  )
}

function StagesEditor({ api, t, rules, onSaved }) {
  const [, force] = useState(0)
  const toast = useToast()
  const save = async () => {
    try {
      const result = await api.call('rules/save', { rules: JSON.parse(JSON.stringify(rules)) })
      if (!result.ok) throw new Error((result.errors || []).join('\n'))
      toast(t('settings.rulesSaved'))
      onSaved()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  return h(
    'div',
    null,
    h(
      'div',
      { className: 'hs-row', style: { marginBottom: 8 } },
      h('span', { className: 'hs-spacer' }),
      h(Btn, { size: 'small', icon: 'plus', onClick: () => { rules.stages.push({ id: `stage_${Date.now().toString(36)}`, label: '新阶段', kind: 'active' }); force((value) => value + 1) } }, t('settings.addStage')),
      h(Btn, { size: 'small', variant: 'primary', onClick: save }, t('detail.save')),
    ),
    rules.stages.map((stage, index) =>
      h(
        'div',
        { key: index, className: 'hs-field-editor hs-row' },
        h('input', { className: 'hs-input', style: { width: 150 }, value: stage.id, disabled: true, title: '阶段 ID 创建后不可修改', onChange: () => {} }),
        h('input', { className: 'hs-input', style: { width: 150 }, value: stage.label, onChange: (event) => { stage.label = event.target.value; force((value) => value + 1) } }),
        h(Select, { value: stage.kind || 'active', onChange: (value) => { stage.kind = value; force((value2) => value2 + 1) }, options: [{ value: 'active', label: 'active' }, { value: 'won', label: 'won' }, { value: 'lost', label: 'lost' }], className: 'is-small' }),
        h('span', { className: 'hs-spacer' }),
        h(IconBtn, { name: 'trash', label: 'delete', onClick: () => { rules.stages.splice(index, 1); force((value) => value + 1) } }),
      ),
    ),
    h('div', { className: 'hs-settings-subhead' }, '阶段超期设置'),
    h('div', { className: 'hs-field' }, h('label', null, '默认超期天数'), h(Input, { type: 'number', value: rules.pipelines?.overdueDays ?? 3, onChange: (value) => { rules.pipelines = { ...(rules.pipelines || {}), overdueDays: Number(value) || 3 }; force((v) => v + 1) } })),
    h('div', { className: 'hs-field', style: { marginTop: 8 } },
      h('label', null, '各阶段停留阈值（天，留空使用默认值）'),
      h('div', { className: 'hs-pipeline-sla-grid' }, (rules.stages || []).filter((stage) => !stage.archive).map((stage) => h('label', { key: stage.id, className: 'hs-pipeline-sla-cell' },
        h('span', null, stage.label || stage.id),
        h('input', {
          type: 'number', min: 1, className: 'hs-input',
          value: rules.pipelines?.stageThresholds?.[stage.id] ?? '',
          placeholder: String(rules.pipelines?.overdueDays ?? 3),
          onChange: (event) => {
            const value = event.target.value
            rules.pipelines = { ...(rules.pipelines || {}) }
            rules.pipelines.stageThresholds = { ...(rules.pipelines.stageThresholds || {}) }
            if (value === '') delete rules.pipelines.stageThresholds[stage.id]
            else rules.pipelines.stageThresholds[stage.id] = Number(value) || 1
            force((v) => v + 1)
          },
        }),
      ))),
    ),
    h('div', { className: 'hs-field', style: { marginTop: 10 } }, h('label', null, t('settings.failReasons')), h(Input, { value: (rules.failReasons || []).join('、'), onChange: (next) => { rules.failReasons = next.split(/[、,，;；]/).map((item) => item.trim()).filter(Boolean) } })),
  )
}

function DictEditor({ api, t, rules }) {
  const [dicts, setDicts] = useState([])
  const [dict, setDict] = useState('cities')
  const [query, setQuery] = useState('')
  const [entries, setEntries] = useState([])
  const [draft, setDraft] = useState('')
  const [aliasDraft, setAliasDraft] = useState({ id: '', value: '' })
  const toast = useToast()
  const loadDicts = useCallback(async () => {
    try {
      setDicts(await api.call('dict/list'))
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }, [api])
  const loadEntries = useCallback(async () => {
    try {
      setEntries(await api.call('dict/entries', { dict, query, limit: 500 }))
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }, [api, dict, query])
  useEffect(() => {
    void loadDicts()
  }, [loadDicts])
  useEffect(() => {
    void loadEntries()
  }, [loadEntries])
  const act = async (endpoint, payload) => {
    try {
      await api.call(endpoint, payload)
      await Promise.all([loadDicts(), loadEntries()])
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  return h(
    'div',
    { className: 'hs-dict-grid' },
    h(
      'div',
      { className: 'hs-dict-list' },
      dicts.map((entry) =>
        h(
          'button',
          { key: entry.name, type: 'button', className: cls('hs-dict-item', dict === entry.name && 'is-active'), onClick: () => setDict(entry.name) },
          h('span', null, entry.label),
          h('span', { className: 'n' }, `${entry.count}${entry.proposed ? ` · ${entry.proposed}` : ''}`),
        ),
      ),
    ),
    h(
      'div',
      null,
      h(
        'div',
        { className: 'hs-row', style: { marginBottom: 8 } },
        h(Input, { value: query, onChange: setQuery, placeholder: t('settings.dictSearch') }),
        h('span', { className: 'hs-spacer' }),
        h(Input, { value: draft, onChange: setDraft, placeholder: t('settings.dictAddEntry') }),
        h(Btn, { size: 'small', icon: 'plus', onClick: () => { if (draft.trim()) { act('dict/upsert', { dict, canonical: draft.trim(), status: 'verified' }); setDraft('') } } }, t('common.add')),
      ),
      entries.length === 0
        ? h('div', { className: 'hs-empty-small' }, t('settings.dictEmpty'))
        : entries.map((entry) =>
            h(
              'div',
              { key: entry.id, className: 'hs-dict-entry' },
              h(
                'div',
                { className: 'hs-row' },
                h('strong', { className: 'hs-small' }, entry.canonical),
                h(Chip, { tone: entry.status === 'verified' ? 'good' : 'warn' }, entry.status === 'verified' ? t('settings.dictVerified') : t('settings.dictProposed')),
                h('span', { className: 'alias hs-small' }, t('settings.dictUsage', { n: entry.usage })),
                h('span', { className: 'hs-spacer' }),
                entry.status !== 'verified' ? h(Btn, { size: 'small', onClick: () => act('dict/upsert', { dict, id: entry.id, canonical: entry.canonical, status: 'verified' }) }, t('settings.dictVerify')) : null,
              ),
              h(
                'div',
                { className: 'hs-row hs-wrap', style: { marginTop: 4, gap: 4 } },
                (entry.aliases || []).map((alias) => h(Chip, { key: alias, onRemove: () => act('dict/alias/delete', { dict, alias }) }, alias)),
                h(
                  'span',
                  { className: 'hs-row', style: { gap: 4 } },
                  aliasDraft.id === entry.id
                    ? h('input', { className: 'hs-input is-small', style: { width: 140 }, value: aliasDraft.value, autoFocus: true, onChange: (event) => setAliasDraft({ id: entry.id, value: event.target.value }), onKeyDown: (event) => { if (event.key === 'Enter' && aliasDraft.value.trim()) { act('dict/alias', { dict, entryId: entry.id, alias: aliasDraft.value.trim() }); setAliasDraft({ id: '', value: '' }) } } })
                    : h('button', { type: 'button', className: 'hs-chip', style: { border: 0, cursor: 'pointer' }, onClick: () => setAliasDraft({ id: entry.id, value: '' }) }, `+ ${t('settings.dictAddAlias')}`),
                ),
              ),
            ),
          ),
    ),
  )
}

function PathsEditor({ api, t, rules, onSaved }) {
  const [, force] = useState(0)
  const toast = useToast()
  const hints = (rules.paths && Array.isArray(rules.paths.hints)) ? rules.paths.hints : []
  const bump = () => force((value) => value + 1)
  const save = async () => {
    try {
      const result = await api.call('rules/save', { rules: JSON.parse(JSON.stringify(rules)) })
      if (!result.ok) throw new Error((result.errors || []).join('\n'))
      toast(t('settings.rulesSaved'))
      onSaved()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  return h(
    'div',
    null,
    h('p', { className: 'hs-small hs-muted' }, t('settings.pathsHint')),
    h(
      'div',
      { className: 'hs-row', style: { marginBottom: 8 } },
      h('span', { className: 'hs-spacer' }),
      h(Btn, { size: 'small', icon: 'plus', onClick: () => { rules.paths.hints = [...hints, { type: 'talent', match: '', where: 'any', flags: 'i' }]; bump() } }, t('settings.hintAdd')),
      h(Btn, { size: 'small', variant: 'primary', onClick: save }, t('detail.save')),
    ),
    hints.map((hint, index) =>
      h(
        'div',
        { key: index, className: 'hs-field-editor hs-row' },
        h(Select, { value: hint.type || 'talent', onChange: (value) => { hint.type = value; bump() }, options: ['talent', 'job', 'client', 'pipeline'].map((entry) => ({ value: entry, label: t(`nav.${entry}`) })), className: 'is-small' }),
        h('input', { className: 'hs-input', style: { flex: 1, minWidth: 140 }, value: hint.match || '', placeholder: '简历|resume|\\bcv\\b', onChange: (event) => { hint.match = event.target.value; bump() } }),
        h(Select, { value: hint.where || 'any', onChange: (value) => { hint.where = value; bump() }, options: [{ value: 'any', label: 'any' }, { value: 'name', label: 'name' }, { value: 'path', label: 'path' }], className: 'is-small' }),
        h(IconBtn, { name: 'trash', label: t('common.delete'), onClick: () => { rules.paths.hints.splice(index, 1); bump() } }),
      ),
    ),
  )
}

const SIDEBAR_COUNT_KEYS = ['talent', 'job', 'client', 'pipelines', 'files', 'queue']

function folderTemplatePreview(type, template, root) {
  const samples = {
    talent: { name: '张三', title: '张三', company: '字节跳动', client: '', domain: '推荐算法', tags: '推荐系统、排序', city: '北京', school: '清华大学', current_title: '算法工程师', shortId: '3f7a2c' },
    job: { name: '推荐算法工程师', title: '推荐算法工程师', company: '腾讯', client: '腾讯', domain: '推荐算法', tags: '推荐系统、排序', city: '深圳', school: '', current_title: '', shortId: '8c2d1e' },
    client: { name: '字节跳动', title: '字节跳动', company: '', client: '', domain: '', tags: '', city: '北京', school: '', current_title: '', shortId: '4a9b7d' },
  }
  const values = samples[type] || samples.talent
  let rendered = String(template || '')
  for (const [token, value] of Object.entries(values)) {
    rendered = rendered.replace(new RegExp(`\\{${token}\\}`, 'g'), value || '')
  }
  rendered = rendered.split('/').map((part) => part.replace(/^[\s\-_]+|[\s\-_]+$/g, '').replace(/[\s\-_]{2,}/g, '-')).filter(Boolean).join('/')
  return [root || '', rendered].filter(Boolean).join('/')
}

function ParseRulesPanel({ rules, onOpenSection }) {
  const groups = [
    { type: 'talent', label: '人才', templateKey: 'talent' },
    { type: 'job', label: '职位', templateKey: 'job' },
    { type: 'client', label: '公司', templateKey: 'company' },
  ]
  const fields = rules.fields || {}
  const templates = rules.contentTemplates || {}
  const countFields = (type) => (Array.isArray(fields[type]) ? fields[type] : []).filter((field) => field && !field.hidden && !field.internal).length
  const countTemplates = (type) => (Array.isArray(templates[type]) ? templates[type] : []).length
  const open = (section) => { if (typeof onOpenSection === 'function') onOpenSection(section) }
  return h('div', { className: 'hs-parse-rules' },
    h('div', { className: 'hs-settings-note' },
      h('strong', null, '解析规则由数据结构驱动'),
      h('div', null, '文件解析和资料导入会读取当前字段、档案内容模板、标签目录生成解析提示词；不需要另外复制一份规则。修改字段或模板后，下一次解析自动生效。'),
    ),
    h('div', { className: 'hs-settings-block' },
      h('h4', null, '规则来源'),
      groups.map((group) => h('div', { key: group.type, className: 'hs-parse-rule-row' },
        h('div', { className: 'hs-parse-rule-main' },
          h('strong', null, group.label),
          h('span', { className: 'hs-small hs-muted' }, `${countFields(group.type)} 个字段 · ${countTemplates(group.templateKey)} 个档案模板`),
        ),
        h('div', { className: 'hs-parse-rule-actions' },
          h(Btn, { size: 'small', onClick: () => open('fields') }, '字段'),
          h(Btn, { size: 'small', onClick: () => open('templates') }, '档案模板'),
        ),
      )),
    ),
    h('div', { className: 'hs-settings-block' },
      h('h4', null, '解析入口'),
      h('div', { className: 'hs-parse-rule-row' },
        h('div', { className: 'hs-parse-rule-main' },
          h('strong', null, '文件解析'),
          h('span', { className: 'hs-small hs-muted' }, '扫描文件后，把文档解析成结构化字段和详情档案。'),
        ),
      ),
      h('div', { className: 'hs-parse-rule-row' },
        h('div', { className: 'hs-parse-rule-main' },
          h('strong', null, '资料导入'),
          h('span', { className: 'hs-small hs-muted' }, '文本、网址、文件或图片导入时，根据同一套数据结构提取字段和档案。'),
        ),
      ),
      h('div', { className: 'hs-parse-rule-row' },
        h('div', { className: 'hs-parse-rule-main' },
          h('strong', null, '方向标签'),
          h('span', { className: 'hs-small hs-muted' }, '领域和标签是解析字段的一部分，会随同一份材料一起提取。'),
        ),
      ),
    ),
    h('div', { className: 'hs-settings-block' },
      h('div', { className: 'hs-row' },
        h('div', { className: 'hs-parse-rule-main' },
          h('strong', null, '解析提示词'),
          h('span', { className: 'hs-small hs-muted' }, '高级用户可以在「内置提示词」中查看或调整底层解析提示词。普通使用不需要修改。'),
        ),
        h(Btn, { size: 'small', onClick: () => open('prompts') }, '打开内置提示词'),
      ),
    ),
  )
}

function GlobalSkillsPanel({ api, t }) {
  const [state, setState] = useState({ loading: true, skills: [], error: '', pinned: [] })
  const load = useCallback(async () => {
    let sessionId = ''
    let pinned = []
    try { const history = JSON.parse(localStorage.getItem('hiresynapse.chatHistory.v1') || '[]'); sessionId = history[0] && history[0].sessionId ? history[0].sessionId : '' } catch {}
    try { const value = JSON.parse(localStorage.getItem('hiresynapse.agentQuickSkills.v1') || '[]'); pinned = Array.isArray(value) ? value : [] } catch {}
    if (!sessionId) {
      try { const sessions = JSON.parse(localStorage.getItem('hiresynapse.chatSessions.v2') || '{}'); sessionId = Object.values(sessions).find(Boolean) || '' } catch {}
    }
    if (!sessionId) {
      setState({ loading: false, skills: [], error: '', pinned })
      return
    }
    setState((previous) => ({ ...previous, loading: true }))
    try {
      const value = await api.call('ai/skills/list', { sessionId })
      setState({ loading: false, skills: Array.isArray(value && value.skills) ? value.skills : [], error: (value && value.error) || '', pinned })
    } catch (error) { setState({ loading: false, skills: [], error: String(error.message || error), pinned }) }
  }, [api])
  useEffect(() => { void load() }, [load])
  const sorted = [...state.skills].sort((left, right) => Number(state.pinned.includes(right.name)) - Number(state.pinned.includes(left.name)) || String(left.name).localeCompare(String(right.name)))
  return h('div', { className: 'hs-global-skills' },
    h('div', { className: 'hs-settings-note' },
      h('strong', null, '由 DeepSeek Harness 管理的全局 Skill'),
      h('div', null, 'HireSynapse 只读取并展示可用于 Agent 的全局 Skill，不直接安装或修改它们。在右上角 AI 助手里可以把它们设为快捷入口，也可以切到「创造模式」让 AI 新建全局 Skill。'),
    ),
    state.loading ? h('div', { className: 'hs-global-skills-empty' }, h(Spinner, null)) :
    state.error ? h('div', { className: 'hs-global-skills-empty' }, state.error) :
    state.skills.length === 0 ? h('div', { className: 'hs-global-skills-empty' }, '当前没有可读取的全局 Skill。打开一次右上角 AI 助手后，这里会显示当前会话可用的技能。') :
    h('div', { className: 'hs-global-skills-list' }, sorted.map((skill) => h('div', { key: skill.name, className: 'hs-global-skill-row' },
      h('div', { className: 'hs-global-skill-main' },
        h('strong', null, skill.name),
        h('span', { className: 'hs-small hs-muted' }, skill.description || skill.whenToUse || 'DSH 技能'),
      ),
      state.pinned.includes(skill.name) ? h('span', { className: 'hs-global-skill-pinned' }, '已在 Agent 中固定') : null,
    ))),
    h('div', { className: 'hs-row', style: { marginTop: 10 } }, h('span', { className: 'hs-spacer' }), h(Btn, { size: 'small', icon: 'refresh', onClick: () => void load() }, '刷新全局 Skill')),
  )
}

function SettingsPanel({ api, t, bootstrap, onChanged, pickDirectory, section, onOpenSection }) {
  const toast = useToast()
  const { rules, setRules, error: rulesError, reload: reloadRules } = useFullRules(api)
  const [settings, setSettings] = useState(bootstrap.settings || {})
  const [models, setModels] = useState({ providers: [], models: [] })
  const [busy, setBusy] = useState(false)
  const [confirmRebuild, setConfirmRebuild] = useState(false)
  const [, bumpRev] = useState(0)
  const bump = () => bumpRev((value) => value + 1)
  useEffect(() => {
    if (!rules) return
    let cancelled = false
    api
      .call('models/list', { provider: (settings.ai && settings.ai.provider) || '' })
      .then((value) => {
        if (!cancelled) setModels(value || { providers: [], models: [] })
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [api, rules, settings.ai && settings.ai.provider])
  const saveSettings = async (patch) => {
    setBusy(true)
    try {
      const next = await api.call('settings/save', { settings: patch })
      setSettings((previous) => {
        const merged = { ...previous }
        for (const key of Object.keys(patch || {})) merged[key] = next && next[key] !== undefined ? next[key] : patch[key]
        return merged
      })
      toast(t('settings.saved'))
      onChanged()
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setBusy(false)
    }
  }
  const saveRules = async (next) => {
    try {
      const result = await api.call('rules/save', { rules: next })
      if (!result.ok) throw new Error((result.errors || []).join('\n'))
      setRules(result.rules)
      toast(t('settings.rulesSaved'))
      onChanged()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  const afterRulesSaved = async () => {
    await reloadRules()
    await onChanged()
  }
  const pickSource = async () => {
    let chosen = ''
    try {
      chosen = await pickDirectory()
    } catch (error) {
      toast(String(error.message || error), 'error')
      return
    }
    if (!chosen) return
    try {
      setBusy(true)
      await api.call('source/connect', { path: chosen })
      toast(t('settings.saved'))
      onChanged()
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setBusy(false)
    }
  }
  const scanNow = async () => {
    try {
      await api.call('scan/now', {})
      toast(t('top.scanning'))
      onChanged()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  const rebuild = async () => {
    try {
      const result = await api.call('documents/rebuild', {})
      setConfirmRebuild(false)
      toast(t('settings.rebuildDone', { n: result.count }))
      onChanged()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  const disconnect = async () => {
    try {
      await api.call('source/disconnect', {})
      onChanged()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  if (!rules) {
    return h('div', { style: { padding: 24 } }, rulesError
      ? h('div', { className: 'hs-col', style: { gap: 10, alignItems: 'flex-start' } },
          h('div', { className: 'hs-error' }, `设置规则读取失败：${rulesError}`),
          h(Btn, { size: 'small', icon: 'refresh', onClick: () => void reloadRules() }, '重试'),
        )
      : h(Spinner, null))
  }
  const organize = rules.organize || {}
  const scanRules = rules.scan || {}
  const ai = settings.ai || {}
  const display = settings.display || {}
  const sidebarCounts = (settings.sidebar && settings.sidebar.counts) || {}
  const setAllCounts = (value) => {
    const counts = {}
    for (const key of SIDEBAR_COUNT_KEYS) counts[key] = value
    setSettings((prev) => ({ ...prev, sidebar: { ...(prev.sidebar || {}), counts } }))
  }
  return h(
    'div',
    null,
    section === 'source'
      ? h(
          SettingsSection,
          { title: t('settings.source') },
          h('div', { className: 'hs-card' },
            h('div', { className: 'hs-grid' },
              h('div', { className: 'hs-kv' }, h('span', { className: 'k' }, t('settings.sourcePath')), h('span', { className: 'v hs-ellipsis' }, bootstrap.source ? bootstrap.source.path : '—')),
              h('div', { className: 'hs-kv' }, h('span', { className: 'k' }, t('settings.pluginData')), h('span', { className: 'v hs-ellipsis' }, bootstrap.dataDir || '—')),
              h('div', { className: 'hs-kv' }, h('span', { className: 'k' }, t('settings.workspace')), h('span', { className: 'v hs-ellipsis' }, bootstrap.source ? bootstrap.source.stateDir : '—')),
              h('div', { className: 'hs-kv' }, h('span', { className: 'k' }, t('dashboard.documents')), h('span', { className: 'v' }, `${bootstrap.stats.documents} · ${t('dashboard.ready')} ${bootstrap.stats.ready}`)),
            ),
            h('div', { className: 'hs-row hs-wrap', style: { marginTop: 12 } },
              h(Btn, { size: 'small', icon: 'folder', onClick: pickSource, disabled: busy }, t('settings.sourceChange')),
              h(Btn, { size: 'small', icon: 'refresh', onClick: scanNow }, t('settings.rescan')),
              h(Btn, { size: 'small', onClick: () => setConfirmRebuild(true) }, t('settings.rebuild')),
              h('span', { className: 'hs-spacer' }),
              h(Btn, { size: 'small', variant: 'danger', onClick: disconnect }, t('settings.disconnect')),
            ),
          ),
        )
      : null,
    (section === 'scan' || section === 'manage')
      ? h(
          SettingsSection,
          { title: section === 'manage' ? '扫描与整理' : t('settings.scan') },
          h('div', { className: 'hs-card' },
            h('div', { className: 'hs-grid' },
              h('div', { className: 'hs-field' }, h('label', null, t('settings.scanMinutes')), h(Input, { type: 'number', value: settings.scan ? settings.scan.autoScanMinutes : 1, onChange: (value) => setSettings((prev) => ({ ...prev, scan: { ...(prev.scan || {}), autoScanMinutes: Number(value) || 0 } })) })),
              h('div', { className: 'hs-field' }, h('label', null, t('settings.maxPerRun')), h(Input, { type: 'number', value: settings.scan ? settings.scan.maxAnalysisPerRun : 20, onChange: (value) => setSettings((prev) => ({ ...prev, scan: { ...(prev.scan || {}), maxAnalysisPerRun: Number(value) || 1 } })) })),
            ),
            h('div', { className: 'hs-row', style: { marginTop: 12 } }, h('span', { className: 'hs-spacer' }), h(Btn, { size: 'small', variant: 'primary', onClick: () => saveSettings({ scan: settings.scan }), disabled: busy }, t('detail.save'))),
          ),
          h(
            'div',
            { className: 'hs-card', style: { marginTop: 12 } },
            h('h3', null, t('settings.scanRules')),
            h('div', { className: 'hs-field' }, h('label', null, t('settings.scanInclude')), h(DraftInput, { value: (scanRules.include || []).join(' '), onCommit: (value) => { rules.scan.include = value.split(/\s+/).map((entry) => entry.trim()).filter(Boolean); bump() } })),
            h('div', { className: 'hs-field' }, h('label', null, t('settings.scanExclude')), h(DraftArea, { value: (scanRules.exclude || []).join('\n'), rows: 5, onCommit: (value) => { rules.scan.exclude = value.split('\n').map((entry) => entry.trim()).filter(Boolean); bump() } })),
            h('div', { className: 'hs-row' }, h('span', { className: 'hs-spacer' }), h(Btn, { size: 'small', variant: 'primary', onClick: () => saveRules(JSON.parse(JSON.stringify(rules))) }, t('detail.save'))),
          ),
        )
      : null,
    (section === 'display' || section === 'interface')
      ? h(
          SettingsSection,
          { title: section === 'interface' ? '界面' : t('settings.display') },
          h(
            'div',
            { className: 'hs-card' },
            h(
              'div',
              { className: 'hs-row' },
              h('span', { className: 'hs-small' }, t('settings.showRecordTimes')),
              h('span', { className: 'hs-spacer' }),
              h(Switch, {
                checked: display.showRecordTimes !== false,
                label: t('settings.showRecordTimes'),
                onChange: (checked) => setSettings((prev) => ({ ...prev, display: { ...(prev.display || {}), showRecordTimes: checked } })),
              }),
            ),
            h('div', { className: 'hs-small hs-muted', style: { marginTop: 4 } }, t('settings.showRecordTimesHint')),
            h('div', { className: 'hs-small hs-muted', style: { marginTop: 12 } }, '详情页的其余操作统一收在右上角「更多」菜单中，导入入口位于右侧备注与快捷技能旁边。'),
            h(
              'div',
              { className: 'hs-row', style: { marginTop: 12 } },
              h('span', { className: 'hs-spacer' }),
              h(Btn, { size: 'small', variant: 'primary', onClick: () => saveSettings({ display: settings.display || {} }), disabled: busy }, t('detail.save')),
            ),
          ),
        )
      : null,
    (section === 'nav' || section === 'interface')
      ? h(
          SettingsSection,
          { title: t('settings.sidebar'), sub: t('settings.sidebarHint') },
          h(
            'div',
            { className: 'hs-card' },
            SIDEBAR_COUNT_KEYS.map((key) =>
              h(
                'div',
                { key, className: 'hs-row', style: { padding: '6px 0', borderBottom: '1px solid var(--dsw-alias-border-l1)' } },
                h('span', null, t(key === 'pipelines' ? 'nav.pipeline' : `nav.${key}`)),
                h('span', { className: 'hs-spacer' }),
                h(Switch, {
                  checked: sidebarCounts[key] !== false,
                  label: t('settings.showCount'),
                  onChange: (checked) =>
                    setSettings((prev) => ({
                      ...prev,
                      sidebar: {
                        ...(prev.sidebar || {}),
                        counts: { ...((prev.sidebar && prev.sidebar.counts) || {}), [key]: checked },
                      },
                    })),
                }),
              ),
            ),
            h(
              'div',
              { className: 'hs-row', style: { marginTop: 12 } },
              h(Btn, { size: 'small', onClick: () => setAllCounts(true) }, t('settings.showAll')),
              h(Btn, { size: 'small', onClick: () => setAllCounts(false) }, t('settings.hideAll')),
              h('span', { className: 'hs-spacer' }),
              h(Btn, { size: 'small', variant: 'primary', onClick: () => saveSettings({ sidebar: settings.sidebar || {} }), disabled: busy }, t('detail.save')),
            ),
          ),
        )
      : null,
    (section === 'organize' || section === 'manage')
      ? h(
          SettingsSection,
          { title: t('settings.organize'), sub: t('settings.templatesHint') },
          h('div', { className: 'hs-card' },
            h('div', { className: 'hs-row' }, h('span', { className: 'hs-small' }, t('settings.organizeEnabled')), h('span', { className: 'hs-spacer' }), h(Switch, { checked: organize.enabled !== false, label: t('settings.organizeEnabled'), onChange: (checked) => { rules.organize.enabled = checked; bump() } })),
            h('div', { className: 'hs-row', style: { marginTop: 8 } }, h('span', { className: 'hs-small' }, t('settings.watchRoot')), h('span', { className: 'hs-spacer' }), h(Switch, { checked: organize.watchSourceRoot !== false, label: t('settings.watchRoot'), onChange: (checked) => { rules.organize.watchSourceRoot = checked; bump() } })),
            h('div', { className: 'hs-grid', style: { marginTop: 10 } },
              h('div', { className: 'hs-field' }, h('label', null, t('settings.inbox')), h(Input, { value: organize.inbox || '', onChange: (value) => { rules.organize.inbox = value } })),
              h('div', { className: 'hs-field' }, h('label', null, t('settings.distribute')), h(Select, { value: organize.distribute || 'copy', onChange: (value) => { rules.organize.distribute = value; bump() }, options: [{ value: 'copy', label: t('settings.distribute.copy') }, { value: 'primary', label: t('settings.distribute.primary') }] })),
            ),
            h('div', { className: 'hs-grid', style: { marginTop: 8 } },
              ['talent', 'job', 'client'].map((type) => {
                const template = organize.templates && organize.templates[type] ? organize.templates[type] : ''
                const placeholder = t(`settings.templatePlaceholder${type[0].toUpperCase()}${type.slice(1)}`)
                return h('div', { key: type, className: 'hs-field' }, h('label', null, `${t(`nav.${type}`)} ${t('settings.roots')}`),
                  h(Input, { value: organize.roots && organize.roots[type] ? organize.roots[type] : '', onChange: (value) => { rules.organize.roots = { ...(rules.organize.roots || {}), [type]: value }; bump() } }),
                  h(Input, { value: template, onChange: (value) => { rules.organize.templates = { ...(rules.organize.templates || {}), [type]: value }; bump() }, placeholder }),
                  h('div', { className: 'hs-tiny hs-muted', style: { marginTop: 4 } }, `${t('settings.templatePreview')}：${folderTemplatePreview(type, template || placeholder, organize.roots && organize.roots[type])}`),
                )
              }),
            ),
            h('div', { className: 'hs-small hs-muted', style: { marginTop: 10 } }, t('settings.templatesHint')),
            h('div', { className: 'hs-small hs-muted', style: { marginTop: 4 } }, t('settings.templateExisting')),
            h('div', { className: 'hs-small hs-muted', style: { marginTop: 14 } }, t('settings.fileNames')),
            h('div', { className: 'hs-small hs-muted', style: { marginTop: 2, marginBottom: 6 } }, t('settings.fileNamesHint')),
            h('div', { className: 'hs-grid' },
              ['talent', 'job', 'client'].map((type) =>
                h('div', { key: `file-${type}`, className: 'hs-field' },
                  h('label', null, t(`settings.fileName${type[0].toUpperCase()}${type.slice(1)}`)),
                  h(Input, {
                    value: organize.fileNames && organize.fileNames[type] ? organize.fileNames[type] : '',
                    onChange: (value) => { rules.organize.fileNames = { ...(rules.organize.fileNames || {}), [type]: value }; bump() },
                    placeholder: type === 'talent' ? '{name}-{company}-{domain}-{tags}' : '{original}',
                  }),
                ),
              ),
            ),
            h('div', { className: 'hs-field', style: { marginTop: 8 } },
              h('label', null, t('settings.duplicateFolder')),
              h(Input, { value: organize.duplicateFolder || '重复文件', onChange: (value) => { rules.organize.duplicateFolder = value }, placeholder: '重复文件' }),
            ),
            h('div', { className: 'hs-small hs-muted', style: { marginTop: 2 } }, t('settings.duplicateFolderHint')),
            h('div', { className: 'hs-row', style: { marginTop: 12 } }, h('span', { className: 'hs-spacer' }), h(Btn, { size: 'small', variant: 'primary', onClick: () => saveRules(JSON.parse(JSON.stringify(rules))) }, t('detail.save'))),
          ),
        )
      : null,
    section === 'ai'
      ? h(
          SettingsSection,
          { title: t('settings.ai'), sub: t('settings.aiCurrent', { model: bootstrap.model ? `${bootstrap.model.provider}/${bootstrap.model.model}` : '—' }) },
          h('div', { className: 'hs-card' },
            h('div', { className: 'hs-row' }, h('span', { className: 'hs-small' }, t('settings.aiFollow')), h('span', { className: 'hs-spacer' }), h(Switch, { checked: !ai.provider, label: t('settings.aiFollow'), onChange: (checked) => setSettings((prev) => ({ ...prev, ai: checked ? { provider: '', model: '', reasoningEffort: '' } : { ...(prev.ai || {}), provider: models.providers[0] ? models.providers[0].id : '', model: '' } })) })),
            ai.provider
              ? h('div', { className: 'hs-grid', style: { marginTop: 10 } },
                  h('div', { className: 'hs-field' }, h('label', null, t('settings.aiProvider')), h(Select, { value: ai.provider, onChange: (value) => setSettings((prev) => ({ ...prev, ai: { ...(prev.ai || {}), provider: value, model: '' } })), options: models.providers.map((provider) => ({ value: provider.id, label: provider.name || provider.id })) })),
                  h('div', { className: 'hs-field' }, h('label', null, t('settings.aiModel')), h(Select, { value: ai.model || '', onChange: (value) => setSettings((prev) => ({ ...prev, ai: { ...(prev.ai || {}), model: value } })), options: models.models.map((model) => ({ value: model.id, label: model.name })), placeholder: t('common.select') })),
                )
              : null,
            h('div', { className: 'hs-row', style: { marginTop: 12 } }, h('span', { className: 'hs-spacer' }), h(Btn, { size: 'small', variant: 'primary', onClick: () => saveSettings({ ai: settings.ai }), disabled: busy }, t('detail.save'))),
          ),
        )
      : null,
    section === 'parseRules' ? h(SettingsSection, { title: '解析规则', sub: '解析规则由当前数据结构、字段说明、档案模板和标签目录共同决定。' }, h(ParseRulesPanel, { rules, onOpenSection })) : null,
    section === 'globalSkills' ? h(SettingsSection, { title: '全局 Skill', sub: '由 DeepSeek Harness 安装和管理，HireSynapse 只读取并展示当前可用的全局 Skill。' }, h(GlobalSkillsPanel, { api, t })) : null,
    section === 'skills' ? h(SettingsSection, { title: t('settings.skills'), sub: t('settings.skillsHint') }, h(SkillsEditor, { api, t, rules, onSaved: afterRulesSaved, skillVars: bootstrap.rules && bootstrap.rules.skillVars })) : null,
    section === 'prompts' ? h(SettingsSection, { title: '内置提示词', sub: '高级用户可调整系统处理实际使用的提示词；下方会显示每个提示词的用途和可用变量。' }, h('div', { className: 'hs-card' }, h(PromptEditor, { api, t, rules, promptMeta: bootstrap.rules && bootstrap.rules.prompts, onSaved: afterRulesSaved }))) : null,
    section === 'talentProfile' ? h(SettingsSection, { title: '人才档案排版', sub: '用于人才详情中重新排版简历；章节结构来自「档案内容模板 → 人才」。' }, h('div', { className: 'hs-card' }, h(PromptEditor, { api, t, rules, promptMeta: bootstrap.rules && bootstrap.rules.prompts, promptIds: ['profile_talent'], onSaved: afterRulesSaved }))) : null,
    section === 'fields' ? h(SettingsSection, { title: '字段与结构化数据', sub: '字段决定系统保存哪些核心信息；字段 ID 和类型可在高级字段选项中调整。' }, h(FieldsEditor, { api, t, rules, onSaved: afterRulesSaved })) : null,
    section === 'templates' ? h(SettingsSection, { title: '档案内容模板', sub: '配置人才、职位、公司的详情档案章节、目录分组和解析说明。' }, h(ContentTemplatesEditor, { api, t, rules, onSaved: afterRulesSaved })) : null,
    section === 'reports' ? h(SettingsSection, { title: '推荐报告' }, h(ReportsEditor, { api, t, rules, onSaved: afterRulesSaved })) : null,
    section === 'paths' ? h(SettingsSection, { title: t('settings.paths') }, h(PathsEditor, { api, t, rules, onSaved: afterRulesSaved })) : null,
    section === 'identity' ? h(SettingsSection, { title: t('settings.identity') }, h(IdentityEditor, { api, t, rules, onSaved: afterRulesSaved })) : null,
    section === 'stages' ? h(SettingsSection, { title: t('settings.stages') }, h(StagesEditor, { api, t, rules, onSaved: afterRulesSaved })) : null,
    section === 'dicts' ? h(SettingsSection, { title: t('settings.dicts') }, h(DictEditor, { api, t, rules })) : null,
    section === 'logs' ? h('div', { className: 'hs-settings-embedded-page' }, h(LogsPage, { api, t })) : null,
    section === 'recycle' ? h('div', { className: 'hs-settings-embedded-page' }, h(RecyclePage, { api, t, onChanged })) : null,
    section === 'about'
      ? h(
          SettingsSection,
          { title: t('settings.about') },
          h('div', { className: 'hs-card' },
            h('div', { className: 'hs-grid' },
              h('div', { className: 'hs-kv' }, h('span', { className: 'k' }, t('settings.version')), h('span', { className: 'v' }, bootstrap.version || '—')),
              h('div', { className: 'hs-kv' }, h('span', { className: 'k' }, t('settings.pluginData')), h('span', { className: 'v hs-ellipsis' }, bootstrap.dataDir || '—')),
              h('div', { className: 'hs-kv' }, h('span', { className: 'k' }, t('settings.workspace')), h('span', { className: 'v hs-ellipsis' }, bootstrap.source ? bootstrap.source.stateDir : '—')),
            ),
            h('p', { className: 'hs-small hs-muted', style: { marginTop: 10 } }, t('settings.privacy')),
          ),
        )
      : null,
    confirmRebuild
      ? h(Confirm, { title: t('settings.rebuild'), t, onCancel: () => setConfirmRebuild(false), onConfirm: rebuild, children: t('settings.rebuildConfirm') })
      : null,
  )
}

const SETTINGS_GROUPS = [
  { title: '工作台', items: ['source', 'manage', 'interface'] },
  { title: 'AI', items: ['ai', 'parseRules'] },
  { title: '生成与输出', items: ['skills', 'talentProfile', 'globalSkills', 'reports'] },
  { title: '数据结构', items: ['fields', 'templates', 'stages'] },
  { title: '字典', items: ['dicts'] },
  { title: '高级设置', items: ['prompts', 'identity', 'paths'] },
  { title: '系统', items: ['logs', 'recycle', 'about'] },
]

const SETTINGS_SECTION_LABELS = {
  source: '数据源',
  manage: '扫描与整理',
  interface: '界面',
  ai: 'AI 模型',
  parseRules: '解析规则',
  fields: '字段与结构化数据',
  templates: '档案内容模板',
  skills: '快捷技能',
  talentProfile: '人才档案排版',
  globalSkills: '全局 Skill',
  reports: '推荐报告',
  stages: '招聘流程',
  dicts: '字典与选项',
  prompts: '内置提示词',
  identity: '重复识别规则',
  paths: '路径解析规则',
  logs: '运行日志',
  recycle: '回收站',
  about: '关于与维护',
}

function normalizeSettingsSection(id) {
  if (id === 'scan' || id === 'organize') return 'manage'
  if (id === 'display' || id === 'nav') return 'interface'
  return id
}

function SettingsDialog({ api, t, bootstrap, onChanged, pickDirectory, initialSection, onClose }) {
  const [section, setSection] = useState(() => normalizeSettingsSection(initialSection || 'source'))
  const [query, setQuery] = useState('')
  const label = (id) => SETTINGS_SECTION_LABELS[id] || t(`settings.${id}`)
  const needle = query.trim().toLowerCase()
  const visibleGroups = SETTINGS_GROUPS.map((group) => ({
    ...group,
    items: group.items.filter((id) => !needle || `${group.title} ${label(id)}`.toLowerCase().includes(needle)),
  })).filter((group) => group.items.length)
  return h(
    Modal,
    { title: t('settings.title'), onClose, className: 'hs-settings-modal', bodyClassName: 'hs-settings-body' },
    h(
      'aside',
      { className: 'hs-settings-side' },
      h('div', { className: 'hs-settings-search' },
        h(Icon, { name: 'search', size: 14 }),
        h('input', {
          className: 'hs-settings-search-input', type: 'search', value: query,
          placeholder: '搜索设置', 'aria-label': '搜索设置',
          onChange: (event) => setQuery(event.target.value),
        }),
      ),
      visibleGroups.length === 0
        ? h('div', { className: 'hs-settings-empty' }, '没有找到相关设置')
        : visibleGroups.map((group) =>
            h(
              'div',
              { key: group.title, className: 'hs-settings-group' },
              h('div', { className: 'hs-settings-group-title' }, group.title),
              group.items.map((id) =>
                h(
                  'button',
                  {
                    key: id,
                    type: 'button',
                    className: cls('hs-settings-item', section === id && 'is-active'),
                    onClick: () => setSection(id),
                  },
                  label(id),
                ),
              ),
            ),
          ),
      h('div', { className: 'hs-settings-side-foot' }, bootstrap.source ? `当前数据源 · ${bootstrap.source.name || bootstrap.source.path}` : '未连接数据源'),
    ),
    h('div', { className: 'hs-settings-content' }, h(SettingsPanel, { api, t, bootstrap, onChanged, pickDirectory, section, onOpenSection: setSection })),
  )
}

function tagSlug(label, prefix) {
  const slug = String(label || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return `${prefix}${slug ? `-${slug}` : ''}-${Date.now().toString(36)}`
}

function TagDomainModal({ t, domain, onSave, onDelete, canDelete = true, onClose }) {
  const [label, setLabel] = useState(domain ? domain.label : '')
  const [color, setColor] = useState(domain && domain.color ? domain.color : '#1D9BF0')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const save = async () => {
    if (!label.trim()) return
    setBusy(true)
    setError('')
    try {
      await onSave({
        id: domain ? domain.id : tagSlug(label, 'domain'),
        label: label.trim(),
        color,
        order: domain ? domain.order : 999,
        children: domain && Array.isArray(domain.children) ? domain.children : [],
      })
      onClose()
    } catch (err) {
      setError(String(err.message || err))
    } finally {
      setBusy(false)
    }
  }
  return h(
    Modal,
    {
      title: domain ? t('tags.editDomain') : t('tags.addDomain'),
      onClose,
      footer: [
        domain && onDelete ? h(Btn, { key: 'd', variant: 'danger', onClick: onDelete, disabled: busy || !canDelete, title: canDelete ? '' : '至少保留一个标签领域' }, '删除领域') : null,
        h(Btn, { key: 'c', onClick: onClose }, t('common.cancel')),
        h(Btn, { key: 's', variant: 'primary', onClick: save, disabled: busy || !label.trim() }, t('detail.save')),
      ].filter(Boolean),
    },
    h('div', { className: 'hs-field' }, h('label', null, t('tags.label')), h(Input, { value: label, onChange: setLabel, autoFocus: true })),
    h(
      'div',
      { className: 'hs-field' },
      h('label', null, t('tags.color')),
      h('input', { type: 'color', value: color, onChange: (event) => setColor(event.target.value), style: { width: 56, height: 32, border: '0', background: 'transparent' } }),
    ),
    error ? h('div', { className: 'hs-error' }, error) : null,
  )
}

function TagNodeModal({ t, domain, node, onSave, onDelete, onClose }) {
  const [label, setLabel] = useState(node ? node.label : '')
  const [summary, setSummary] = useState(node ? node.summary || '' : '')
  const [definition, setDefinition] = useState(node ? node.definition || '' : '')
  const [aliases, setAliases] = useState(node && Array.isArray(node.aliases) ? node.aliases.join('、') : '')
  const [archived, setArchived] = useState(Boolean(node && node.archived))
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const save = async () => {
    if (!label.trim() || !summary.trim()) return
    setBusy(true)
    setError('')
    try {
      await onSave({
        id: node ? node.id : `${domain.id}.${tagSlug(label, 'node')}`,
        label: label.trim(),
        summary: summary.trim(),
        definition: definition.trim(),
        aliases: aliases.split(/[、,，;；]/).map((entry) => entry.trim()).filter(Boolean),
        order: node ? node.order : 999,
        archived,
      })
      onClose()
    } catch (err) {
      setError(String(err.message || err))
    } finally {
      setBusy(false)
    }
  }
  return h(
    Modal,
    {
      title: node ? t('tags.editNode') : t('tags.addNode'),
      onClose,
      width: 760,
      footer: [
        node && onDelete ? h(Btn, { key: 'd', variant: 'danger', onClick: onDelete, disabled: busy }, '删除标签') : null,
        h(Btn, { key: 'c', onClick: onClose }, t('common.cancel')),
        h(Btn, { key: 's', variant: 'primary', onClick: save, disabled: busy || !label.trim() || !summary.trim() }, t('detail.save')),
      ].filter(Boolean),
    },
    h('div', { className: 'hs-small hs-muted', style: { marginBottom: 10 } }, `${domain.label} · ${node ? node.id : t('tags.addNode')}`),
    h('div', { className: 'hs-field' }, h('label', null, t('tags.label')), h(Input, { value: label, onChange: setLabel, autoFocus: true })),
    h('div', { className: 'hs-field' }, h('label', null, t('tags.summary')), h(Input, { value: summary, onChange: setSummary, placeholder: '一句话说明这个方向做什么' })),
    h('div', { className: 'hs-field' }, h('label', null, t('tags.aliases')), h(Input, { value: aliases, onChange: setAliases, placeholder: '训练框架、分布式训练' })),
    h('div', { className: 'hs-field' }, h('label', null, t('tags.definition')), h(TextArea, { value: definition, rows: 14, onChange: setDefinition, placeholder: '## 定义\n…\n\n## 纳入标准\n- …' })),
    h('div', { className: 'hs-row' }, h('span', { className: 'hs-small hs-muted' }, t('tags.archive')), h('span', { className: 'hs-spacer' }), h(Switch, { checked: archived, label: t('tags.archive'), onChange: setArchived })),
    error ? h('div', { className: 'hs-error', style: { marginTop: 8 } }, error) : null,
  )
}

function TagImportModal({ t, onSave, onClose }) {
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const save = async () => {
    setBusy(true)
    setError('')
    try {
      const parsed = JSON.parse(text)
      const taxonomy = parsed && Array.isArray(parsed.domains) ? parsed : parsed && parsed.taxonomy
      if (!taxonomy || !Array.isArray(taxonomy.domains)) throw new Error('JSON 里没有 domains 数组')
      await onSave(taxonomy)
      onClose()
    } catch (err) {
      setError(String(err.message || err))
    } finally {
      setBusy(false)
    }
  }
  return h(
    Modal,
    {
      title: t('tags.import'),
      onClose,
      width: 760,
      footer: [
        h(Btn, { key: 'c', onClick: onClose }, t('common.cancel')),
        h(Btn, { key: 's', variant: 'primary', onClick: save, disabled: busy || !text.trim() }, t('tags.importApply')),
      ],
    },
    h('p', { className: 'hs-small hs-muted' }, t('tags.importHint')),
    h(TextArea, { value: text, rows: 16, onChange: setText, placeholder: '{"version":1,"domains":[…]}' }),
    error ? h('div', { className: 'hs-error', style: { marginTop: 8 } }, error) : null,
  )
}

const TAG_TABLE_COLUMNS = {
  talent: ['name', 'current_company', 'current_title', 'city', 'domain', 'tags', 'highest_degree', 'top_school', 'email'],
  job: ['title', 'client', 'domain', 'tags', 'base_location', 'status', 'urgency'],
}
const TAG_TABLE_WIDTHS = {
  name: 170, title: 260, current_company: 150, current_title: 180, city: 96, domain: 140,
  tags: 220, highest_degree: 96, top_school: 170, email: 200, client: 160,
  base_location: 130, status: 90, urgency: 80,
}

function TagRecordTable({ type, rows, total, loading, error, rules, t, onOpen }) {
  const fields = ((rules && rules.fields && rules.fields[type]) || [])
  const columns = (TAG_TABLE_COLUMNS[type] || []).map((id) => fields.find((field) => field.id === id)).filter(Boolean)
  const widthOf = (field) => TAG_TABLE_WIDTHS[field.id] || 140
  const totalWidth = columns.reduce((sum, field) => sum + widthOf(field), 0)
  const count = Number.isFinite(Number(total)) ? Number(total) : rows.length
  return h('div', { className: 'hs-tag-related' },
    error ? h('div', { className: 'hs-error' }, error) : null,
    loading && rows.length === 0
      ? h('div', { className: 'hs-empty-small' }, h(Spinner, null))
      : rows.length === 0
        ? h('div', { className: 'hs-tag-related-empty' },
            h('strong', null, t(type === 'talent' ? 'tags.relatedTalentEmpty' : 'tags.relatedJobEmpty')),
            h('span', { className: 'hs-small hs-muted' }, t('tags.relatedEmpty')),
          )
        : h(React.Fragment, null,
            h('div', { className: 'hs-table-wrap hs-tag-related-wrap' },
              h('table', { className: 'hs-table', style: { minWidth: totalWidth } },
                h('colgroup', null, columns.map((field) => h('col', { key: field.id, style: { width: widthOf(field) } }))),
                h('thead', null, h('tr', null, columns.map((field) => h('th', { key: field.id, title: field.label }, field.label)))),
                h('tbody', null, rows.map((row) => h('tr', {
                  key: row.id,
                  tabIndex: 0,
                  onClick: () => { if (onOpen) onOpen({ name: 'detail', type, id: row.id }) },
                  onKeyDown: (event) => {
                    if (event.key === 'Enter' && onOpen) onOpen({ name: 'detail', type, id: row.id })
                  },
                }, columns.map((field, index) => h('td', {
                  key: field.id,
                  className: index === 0 ? 'hs-cell-title' : undefined,
                  title: field.label,
                },
                index === 0
                  ? h('span', { className: 'hs-ellipsis', style: { fontWeight: 600 }, title: row.title }, row.title)
                  : h(EntityCell, { field, value: row.data ? row.data[field.id] : undefined, t, taxonomy: rules.taxonomy, primaryDomain: row.data ? row.data.domain : '' }) || h('span', { className: 'hs-cell-empty' }, '—'),
                )))),
              ),
            ),
            ),
            h('div', { className: 'hs-list-foot' },
              h('span', { className: 'hs-list-count' }, t('list.foot', { total: count, shown: rows.length })),
            ),
          ),
  )
}

function TagDetailPage({ api, t, rules, route, onBack, onOpen, onChanged }) {
  const tagId = (route && route.tagId) || ''
  const taxonomy = (rules && rules.taxonomy) || { domains: [] }
  const found = taxNodeMap(taxonomy).get(tagId)
  const node = found ? found.node : null
  const domain = found ? found.domain : null
  const [tab, setTab] = useState('talent')
  const [state, setState] = useState({ loading: true, error: '', talents: [], jobs: [], talentTotal: 0, jobTotal: 0 })
  const [editOpen, setEditOpen] = useState(false)
  const [deleteConfirm, setDeleteConfirm] = useState(false)
  const toast = useToast()
  const load = useCallback(async () => {
    setState((previous) => ({ ...previous, loading: true, error: '' }))
    try {
      const filter = [{ field: 'tags', op: 'contains', value: tagId }]
      const [talents, jobs] = await Promise.all([
        api.call('entities/list', { type: 'talent', filters: filter, limit: 200, sort: { field: 'updated_at', dir: 'desc' } }),
        api.call('entities/list', { type: 'job', filters: filter, limit: 200, sort: { field: 'updated_at', dir: 'desc' } }),
      ])
      setState({ loading: false, error: '', talents: talents.items || [], jobs: jobs.items || [], talentTotal: talents.total || 0, jobTotal: jobs.total || 0 })
    } catch (error) {
      setState((previous) => ({ ...previous, loading: false, error: String(error.message || error) }))
    }
  }, [api, tagId])
  useEffect(() => { void load() }, [load])
  if (!node || !domain) {
    return h('div', { className: 'hs-page' },
      h('div', { className: 'hs-error' }, '标签不存在或已被删除'),
      h(Btn, { onClick: onBack }, '返回标签'),
    )
  }
  const saveNode = async (nextNode) => {
    const next = JSON.parse(JSON.stringify(rules))
    const target = (next.taxonomy.domains || []).find((entry) => entry.id === domain.id)
    if (!target) throw new Error('领域不存在')
    target.children = Array.isArray(target.children) ? target.children : []
    const index = target.children.findIndex((entry) => entry.id === nextNode.id)
    if (index >= 0) target.children[index] = nextNode
    else target.children.push(nextNode)
    const result = await api.call('rules/save', { rules: next })
    if (!result.ok) throw new Error((result.errors || []).join('\n'))
    if (onChanged) await onChanged()
  }
  const removeNode = async () => {
    try {
      await api.call('tags/delete', { kind: 'node', id: node.id })
      setDeleteConfirm(false)
      toast('已删除')
      if (onChanged) await onChanged()
      onBack()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  const usedCount = state.talentTotal + state.jobTotal
  const tabs = [
    { value: 'talent', label: `${t('tags.relatedTalent')} ${state.talentTotal}` },
    { value: 'job', label: `${t('tags.relatedJob')} ${state.jobTotal}` },
    { value: 'about', label: t('tags.about') },
  ]
  const about = h('div', { className: 'hs-tag-about' },
    h('div', { className: 'hs-card' },
      h('div', { className: 'hs-tag-about-head' },
        h('span', { className: 'hs-tag-detail-dot', style: { background: domain.color || 'var(--hs-accent)' } }),
        h('div', { style: { minWidth: 0 } },
          h('div', { className: 'hs-small hs-muted' }, t('tags.ownerDomain')),
          h('strong', null, domain.label),
        ),
        h('span', { className: 'hs-spacer' }),
        h(Chip, { tone: 'accent' }, t('tags.direction')),
      ),
      h('p', { className: 'hs-tag-about-summary' }, node.summary || '—'),
    ),
    h('div', { className: 'hs-card', style: { marginTop: 12 } },
      node.definition
        ? h('div', { className: 'hs-prose' }, renderMarkdown(node.definition))
        : h('div', { className: 'hs-small hs-muted' }, '暂无详细定义'),
    ),
  )
  return h('div', { className: 'hs-page hs-tag-detail' },
    h('div', { className: 'hs-page-head' },
      h('div', { style: { minWidth: 0, flex: 1 } },
        h('div', { className: 'hs-crumb' },
          h('button', { type: 'button', className: 'hs-crumb-back', onClick: onBack },
            h(Icon, { name: 'arrowLeft', size: 13 }),
            h('span', null, t('nav.tags')),
          ),
          h('span', { className: 'hs-spacer' }),
          h(Btn, { size: 'small', icon: 'edit', onClick: () => setEditOpen(true) }, t('tags.relatedEdit')),
          h(IconBtn, { name: 'close', label: '关闭', onClick: onBack }),
        ),
        h('div', { className: 'hs-tag-detail-title' },
          h('span', { className: 'hs-tag-detail-dot', style: { background: domain.color || 'var(--hs-accent)' } }),
          h('h2', { className: 'hs-crumb-current' }, node.label),
        ),
        h('div', { className: 'hs-sub', style: { marginTop: 4 } }, `${domain.label} · ${node.summary || '—'}`),
      ),
    ),
    h(Tabs, { items: tabs, value: tab, onChange: setTab }),
    tab === 'talent'
      ? h(TagRecordTable, { type: 'talent', rows: state.talents, total: state.talentTotal, loading: state.loading, error: state.error, rules, t, onOpen })
      : tab === 'job'
        ? h(TagRecordTable, { type: 'job', rows: state.jobs, total: state.jobTotal, loading: state.loading, error: state.error, rules, t, onOpen })
        : about,
    editOpen ? h(TagNodeModal, {
      t, domain, node, onSave: saveNode,
      onDelete: () => { setEditOpen(false); setDeleteConfirm(true) },
      onClose: () => setEditOpen(false),
    }) : null,
    deleteConfirm ? h(Confirm, {
      title: '删除标签', danger: true, t,
      onCancel: () => setDeleteConfirm(false),
      onConfirm: removeNode,
    }, `确定删除「${node.label}」吗？${usedCount ? `该标签正被 ${usedCount} 条人才/职位记录使用，删除后会同时从这些记录中移除。` : '删除后不会出现在标签系统中。'}此操作无法撤销。`) : null,
  )
}

function TagBoard({ groups, t, countFor, needle, usedOnly, onUse }) {
  return h('div', { className: 'hs-tag-board' },
    groups.length
      ? groups.map((group) => h('section', { key: group.domain.id, className: 'hs-tag-domain' },
          h('div', { className: 'hs-tag-domain-head' },
            h('span', { className: 'hs-tag-domain-dot', style: { background: group.domain.color || 'var(--hs-accent)' } }),
            h('span', { className: 'hs-tag-domain-title' }, group.domain.label),
            h('span', { className: 'hs-tag-domain-count' }, group.nodes.length),
          ),
          group.nodes.length
            ? group.nodes.map((node) => h('button', {
                key: node.id, type: 'button', className: 'hs-tag-node',
                onClick: () => onUse(group.domain, node),
              },
              h('div', { className: 'hs-tag-node-name' }, node.label),
              node.summary ? h('div', { className: 'hs-tag-node-summary' }, node.summary) : null,
              h('div', { className: 'hs-tag-node-counts' }, t('tags.usage', { talent: countFor('talent', node.id), job: countFor('job', node.id) })),
            ))
            : h('div', { className: 'hs-tag-empty' }, needle || usedOnly ? t('tags.emptyFiltered') : '这个领域还没有方向'),
        ))
      : h('div', { className: 'hs-tag-empty' }, needle || usedOnly ? t('tags.emptyFiltered') : t('tags.noDomains')),
  )
}

function TagsPage({ api, t, bootstrap, onChanged, onOpen }) {
  const { rules, error: rulesError, reload } = useFullRules(api)
  const toast = useToast()
  const [stats, setStats] = useState({ talent: {}, job: {} })
  const [domainModal, setDomainModal] = useState(null)
  const [nodeModal, setNodeModal] = useState(null)
  const [deleteConfirm, setDeleteConfirm] = useState(null)
  const [importOpen, setImportOpen] = useState(false)
  const [backfilling, setBackfilling] = useState(false)
  const [query, setQuery] = useState('')
  const [usedOnly, setUsedOnly] = useState(false)
  const [sort, setSort] = useState('order')
  const [layout, setLayout] = useState(() => {
    try { return localStorage.getItem('hiresynapse.tagLayout') === 'board' ? 'board' : 'list' } catch { return 'list' }
  })
  useEffect(() => {
    try { localStorage.setItem('hiresynapse.tagLayout', layout) } catch {}
  }, [layout])
  const loadStats = useCallback(async () => {
    try {
      setStats(await api.call('tags/stats', {}))
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }, [api])
  useEffect(() => {
    void loadStats()
  }, [loadStats])
  const saveTaxonomy = async (taxonomy) => {
    const next = JSON.parse(JSON.stringify(rules))
    next.taxonomy = taxonomy
    const result = await api.call('rules/save', { rules: next })
    if (!result.ok) throw new Error((result.errors || []).join('\n'))
    await reload()
    onChanged()
    await loadStats()
  }
  const saveDomain = async (domain) => {
    const next = JSON.parse(JSON.stringify(rules.taxonomy))
    const index = next.domains.findIndex((entry) => entry.id === domain.id)
    if (index >= 0) next.domains[index] = domain
    else next.domains.push(domain)
    await saveTaxonomy(next)
  }
  const saveNode = async (domain, node) => {
    const next = JSON.parse(JSON.stringify(rules.taxonomy))
    const target = next.domains.find((entry) => entry.id === domain.id)
    if (!target) throw new Error('领域不存在')
    target.children = Array.isArray(target.children) ? target.children : []
    const index = target.children.findIndex((entry) => entry.id === node.id)
    if (index >= 0) target.children[index] = node
    else target.children.push(node)
    await saveTaxonomy(next)
  }
  const deleteTaxonomyItem = async (kind, id) => {
    try {
      await api.call('tags/delete', { kind, id })
      await reload()
      onChanged()
      await loadStats()
      toast('已删除')
      return true
    } catch (error) {
      toast(String(error.message || error), 'error')
      return false
    }
  }
  const confirmDelete = async () => {
    if (!deleteConfirm) return
    const target = deleteConfirm
    const ok = await deleteTaxonomyItem(target.kind, target.item.id)
    if (ok) setDeleteConfirm(null)
  }

  const backfill = async () => {
    setBackfilling(true)
    try {
      let result = { processed: 0, tagged: 0, remaining: null }
      let previous = Number.POSITIVE_INFINITY
      for (let round = 0; round < 10; round += 1) {
        result = await api.call('tags/backfill', { limit: 5 })
        if (!result.processed) break
        if (result.remaining === 0) break
        if (Number.isFinite(previous) && result.remaining >= previous) break
        previous = result.remaining
      }
      toast(t('tags.backfillDone', result))
      await loadStats()
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setBackfilling(false)
    }
  }
  if (!rules) return h('div', { className: 'hs-page is-wide' }, rulesError ? h('div', { className: 'hs-error' }, rulesError) : h(Spinner, null))
  const taxonomy = rules.taxonomy || { domains: [] }
  const domains = (taxonomy.domains || []).filter((domain) => !domain.archived)
  const countFor = (type, id) => (stats[type] && stats[type][id]) || 0
  const usageFor = (domain) =>
    (Array.isArray(domain.children) ? domain.children : []).reduce(
      (sum, node) => ({ talent: sum.talent + countFor('talent', node.id), job: sum.job + countFor('job', node.id) }),
      { talent: 0, job: 0 },
    )
  const needle = query.trim().toLowerCase()
  const nodesFor = (domain) =>
    (Array.isArray(domain.children) ? domain.children : [])
      .filter((node) => !node.archived)
      .filter((node) => !usedOnly || countFor('talent', node.id) + countFor('job', node.id) > 0)
      .filter((node) => !needle || [node.label, node.summary, ...(Array.isArray(node.aliases) ? node.aliases : [])].join(' ').toLowerCase().includes(needle))
      .sort((left, right) => {
        if (sort === 'usage') {
          const leftUse = countFor('talent', left.id) + countFor('job', left.id)
          const rightUse = countFor('talent', right.id) + countFor('job', right.id)
          return rightUse - leftUse
        }
        return Number(left.order || 0) - Number(right.order || 0)
      })
  const groups = domains.map((domain) => ({ domain, nodes: nodesFor(domain) }))
  const visibleGroups = groups.filter((group) => group.nodes.length > 0 || (!needle && !usedOnly))
  const renderRow = (domain, node) =>
    h(
      'div',
      {
        key: node.id,
        className: 'hs-tag-row',
        role: 'button',
        tabIndex: 0,
        onClick: () => { if (onOpen) onOpen({ name: 'tagDetail', tagId: node.id }) },
        onKeyDown: (event) => {
          if (event.key === 'Enter' && onOpen) onOpen({ name: 'tagDetail', tagId: node.id })
        },
      },
      h('span', { className: 'hs-tag-row-name', title: node.label }, node.label),
      h('span', { className: 'hs-tag-row-summary', title: node.summary || '' }, node.summary || '—'),
      h('span', { className: 'hs-tag-row-num' }, countFor('talent', node.id)),
      h('span', { className: 'hs-tag-row-num' }, countFor('job', node.id)),
      h('span', { className: 'hs-tag-row-op' },
        h('button', { type: 'button', className: 'hs-icon-btn', title: t('tags.relatedEdit'), 'aria-label': t('tags.relatedEdit'), onClick: (event) => { event.stopPropagation(); setNodeModal({ domain, node }) } }, h(Icon, { name: 'edit', size: 13 })),
        h('button', { type: 'button', className: 'hs-icon-btn', title: '删除标签', 'aria-label': '删除标签', onClick: (event) => { event.stopPropagation(); setDeleteConfirm({ kind: 'node', item: node, domain }) } }, h(Icon, { name: 'trash', size: 13 })),
        h(Icon, { name: 'chevronRight', size: 14 }),
      ),
    )
  const tagBoard = h(TagBoard, {
    groups: visibleGroups,
    t,
    countFor,
    needle,
    usedOnly,
    onUse: (domain, node) => { if (onOpen) onOpen({ name: 'tagDetail', tagId: node.id }) },
  })
  return h(
    'div',
    { className: 'hs-page is-wide' },
    h(
      'div',
      { className: 'hs-page-head' },
      h('div', null,
        h('h2', null, t('nav.tags')),
        h('div', { className: 'hs-sub' }, t('tags.hint')),
      ),
    ),
    h(
      'div',
      { className: 'hs-toolbar' },
      h(SearchBox, { value: query, onChange: setQuery, t }),
      h(Btn, { size: 'small', icon: 'filter', variant: usedOnly ? 'primary' : 'default', onClick: () => setUsedOnly((value) => !value) }, t('tags.usedOnly')),
      h(Select, { value: sort, onChange: setSort, options: [{ value: 'order', label: t('tags.sortOrder') }, { value: 'usage', label: t('tags.sortUsage') }], className: 'is-small' }),
      h('div', { className: 'hs-tag-view-toggle' },
        h(Btn, { size: 'small', variant: layout === 'list' ? 'primary' : 'default', onClick: () => setLayout('list') }, t('tags.listView')),
        h(Btn, { size: 'small', variant: layout === 'board' ? 'primary' : 'default', onClick: () => setLayout('board') }, t('tags.boardView')),
      ),
      h('span', { className: 'hs-spacer' }),
      h(Btn, { size: 'small', variant: 'primary', icon: 'plus', onClick: () => setDomainModal({ domain: null }) }, t('tags.addDomain')),
      h(Btn, { size: 'small', icon: 'refresh', onClick: backfill, disabled: backfilling }, backfilling ? t('detail.generating') : t('tags.backfill')),
      h(Btn, { size: 'small', icon: 'copy', onClick: () => { void copyText(JSON.stringify(taxonomy, null, 2)); toast(t('detail.copied')) } }, t('tags.export')),
      h(Btn, { size: 'small', icon: 'upload', onClick: () => setImportOpen(true) }, t('tags.import')),
    ),
    h(
      'div',
      { className: 'hs-tag-main' },
      layout === 'board' ? tagBoard : h(
        'div',
        { className: 'hs-tag-table' },
        h(
          'div',
          { className: 'hs-tag-table-head' },
          h('span', null, t('tags.direction')),
          h('span', null, t('tags.summary')),
          h('span', { style: { textAlign: 'right' } }, t('tags.talentCol')),
          h('span', { style: { textAlign: 'right' } }, t('tags.jobCol')),
          h('span', null, ''),
        ),
        visibleGroups.length > 0
          ? visibleGroups.map((group) => [
              h(
                'div',
                { key: `${group.domain.id}-head`, className: 'hs-tag-group-head' },
                h('span', { className: 'hs-tag-side-dot', style: { background: group.domain.color || 'var(--hs-accent)' } }),
                h('span', { className: 'hs-tag-group-title' }, group.domain.label),
                h('span', { className: 'hs-tag-group-meta' }, t('tags.usage', usageFor(group.domain))),
                h('span', { className: 'hs-spacer' }),
                h(IconBtn, { name: 'edit', size: 13, label: t('tags.editDomain'), onClick: () => setDomainModal({ domain: group.domain }) }),
                h(IconBtn, { name: 'plus', size: 13, label: t('tags.addNode'), onClick: () => setNodeModal({ domain: group.domain, node: null }) }),
              ),
              ...(group.nodes.length
                ? group.nodes.map((node) => renderRow(group.domain, node))
                : [h('div', { key: 'empty', className: 'hs-tag-empty' }, needle || usedOnly ? t('tags.emptyFiltered') : '这个领域还没有方向')]),
            ])
          : h('div', { className: 'hs-tag-empty' }, needle || usedOnly ? t('tags.emptyFiltered') : t('tags.noDomains')),
      ),
    ),
    domainModal ? h(TagDomainModal, {
      t, domain: domainModal.domain, onSave: saveDomain,
      canDelete: domains.length > 1,
      onDelete: domainModal.domain ? () => { setDeleteConfirm({ kind: 'domain', item: domainModal.domain }); setDomainModal(null) } : null,
      onClose: () => setDomainModal(null),
    }) : null,
    nodeModal ? h(TagNodeModal, {
      t, domain: nodeModal.domain, node: nodeModal.node, onSave: (node) => saveNode(nodeModal.domain, node),
      onDelete: nodeModal.node ? () => { setDeleteConfirm({ kind: 'node', item: nodeModal.node, domain: nodeModal.domain }); setNodeModal(null) } : null,
      onClose: () => setNodeModal(null),
    }) : null,
    deleteConfirm ? (() => {
      const usage = deleteConfirm.kind === 'domain' ? usageFor(deleteConfirm.item) : { talent: countFor('talent', deleteConfirm.item.id), job: countFor('job', deleteConfirm.item.id) }
      const used = (usage.talent || 0) + (usage.job || 0)
      const label = deleteConfirm.item.label || deleteConfirm.item.id
      return h(Confirm, {
        title: deleteConfirm.kind === 'domain' ? '删除标签领域' : '删除标签', danger: true, t,
        onCancel: () => setDeleteConfirm(null), onConfirm: confirmDelete,
      }, `确定删除「${label}」吗？${used ? `该标签正被 ${used} 条人才/职位记录使用，删除后会同时从这些记录的标签中移除。` : '删除后不会出现在标签系统中。'}此操作无法撤销。`)
    })() : null,
    importOpen ? h(TagImportModal, { t, onSave: saveTaxonomy, onClose: () => setImportOpen(false) }) : null,
  )
}

function logClock(iso) {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return String(iso || '')
  const now = new Date()
  const sameDay = date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth() && date.getDate() === now.getDate()
  const time = `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}:${String(date.getSeconds()).padStart(2, '0')}`
  if (sameDay) return time
  return `${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${time}`
}

function logDay(iso, t) {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  const now = new Date()
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  const day = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime()
  if (day === start) return t('logs.today')
  if (day === start - 86400000) return t('logs.yesterday')
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

function logDetailText(detail) {
  if (!detail) return ''
  const parts = []
  if (detail.path) parts.push(String(detail.path))
  if (detail.error) parts.push(String(detail.error))
  if (detail.entities !== undefined) parts.push(`实体 ${detail.entities}`)
  if (detail.pipelines !== undefined) parts.push(`流程 ${detail.pipelines}`)
  if (detail.domain) parts.push(`领域 ${detail.domain}`)
  if (Array.isArray(detail.tags) && detail.tags.length) parts.push(`标签 ${detail.tags.join('、')}`)
  if (detail.reason) parts.push(`原因 ${detail.reason}`)
  if (Array.isArray(detail.errors) && detail.errors.length) parts.push(`错误 ${detail.errors.length}`)
  if (!parts.length) {
    try {
      const text = JSON.stringify(detail)
      return text === '{}' ? '' : text.slice(0, 240)
    } catch {
      return ''
    }
  }
  return parts.join(' · ').slice(0, 260)
}

function LogsPage({ api, t }) {
  const [items, setItems] = useState([])
  const [scan, setScan] = useState(null)
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [paused, setPaused] = useState(false)
  const [level, setLevel] = useState('')
  const [kind, setKind] = useState('')
  const [query, setQuery] = useState('')
  const [hasMore, setHasMore] = useState(false)
  const [loadingMore, setLoadingMore] = useState(false)
  const busy = useRef(false)
  const firstLoad = useRef(true)
  const toast = useToast()
  const refresh = useCallback(
    async ({ silent = false } = {}) => {
      if (busy.current) return
      busy.current = true
      try {
        const [activity, status] = await Promise.all([api.call('activity/list', { limit: 120 }), api.call('scan/status', {})])
        setItems((prev) => {
          const merged = new Map([...prev, ...(activity.items || [])].map((item) => [item.id, item]))
          return [...merged.values()].sort((left, right) => right.id - left.id).slice(0, 600)
        })
        if (firstLoad.current) {
          setHasMore(Boolean(activity.hasMore))
          firstLoad.current = false
        }
        setScan(status.scan || null)
        setStats(status.stats || null)
      } catch (error) {
        if (!silent) toast(String(error.message || error), 'error')
      } finally {
        busy.current = false
        setLoading(false)
      }
    },
    [api, toast],
  )
  useEffect(() => {
    void refresh()
  }, [refresh])
  useEffect(() => {
    if (paused) return undefined
    const timer = setInterval(() => {
      void refresh({ silent: true })
    }, 2000)
    return () => clearInterval(timer)
  }, [paused, refresh])
  const loadMore = async () => {
    const oldest = items[items.length - 1]
    if (!oldest) return
    setLoadingMore(true)
    try {
      const page = await api.call('activity/list', { limit: 120, beforeId: oldest.id })
      setItems((prev) => {
        const merged = new Map([...prev, ...(page.items || [])].map((item) => [item.id, item]))
        return [...merged.values()].sort((left, right) => right.id - left.id).slice(0, 600)
      })
      setHasMore(Boolean(page.hasMore))
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setLoadingMore(false)
    }
  }
  const needle = query.trim().toLowerCase()
  const filtered = items.filter((item) => {
    if (level && item.level !== level) return false
    if (kind && item.kind !== kind) return false
    if (!needle) return true
    return `${item.message || ''} ${JSON.stringify(item.detail || {})}`.toLowerCase().includes(needle)
  })
  const rows = []
  let lastDay = ''
  for (const item of filtered) {
    const day = logDay(item.at, t)
    if (day && day !== lastDay) {
      rows.push(h('div', { key: `day-${day}-${item.id}`, className: 'hs-log-day' }, day))
      lastDay = day
    }
    const detail = logDetailText(item.detail)
    rows.push(
      h(
        'div',
        { key: item.id, className: cls('hs-log-item', item.level === 'warn' && 'is-warn', item.level === 'error' && 'is-error') },
        h('span', { className: 'hs-log-time' }, logClock(item.at)),
        h('span', { className: cls('hs-log-dot', item.level === 'warn' && 'is-warn', item.level === 'error' && 'is-error') }),
        h(
          'div',
          { className: 'hs-log-body' },
          h(
            'div',
            { className: 'hs-log-line' },
            h('span', { className: 'hs-log-kind' }, t(`logs.kind.${item.kind}`) || item.kind),
            item.level !== 'info' ? h('span', { className: 'hs-log-kind' }, t(`logs.${item.level}`) || item.level) : null,
            h('span', { className: 'hs-log-message' }, item.message || ''),
          ),
          detail ? h('div', { className: 'hs-log-detail', title: detail }, detail) : null,
        ),
      ),
    )
  }
  const current = (scan && scan.progress && scan.progress.current) || ''
  const scanning = Boolean(scan && scan.scanning)
  const processing = Boolean(scan && (scan.processing || current || scan.state === 'processing'))
  const progress = (scan && scan.progress) || {}
  const total = Number(progress.total || 0)
  const done = Number(progress.done || 0)
  const percent = total > 0 ? Math.max(4, Math.min(100, Math.round((done / total) * 100))) : scanning ? 30 : 0
  const lastScan = scan && scan.lastScanAt ? timeAgo(scan.lastScanAt, t) : '—'
  const statusTitle = scanning ? t('logs.scanning') : processing ? (current ? `${t('logs.processing')}：${current}` : t('logs.processing')) : t('logs.idle')
  return h(
    'div',
    { className: 'hs-page is-wide' },
    h(
      'div',
      { className: 'hs-toolbar' },
      h(SearchBox, { value: query, onChange: setQuery, placeholder: t('logs.search'), t }),
      h(Select, {
        value: level,
        onChange: setLevel,
        options: [{ value: '', label: t('logs.allLevels') }, { value: 'info', label: t('logs.info') }, { value: 'warn', label: t('logs.warn') }, { value: 'error', label: t('logs.error') }],
        className: 'is-small',
      }),
      h(Select, {
        value: kind,
        onChange: setKind,
        options: [
          { value: '', label: t('logs.allKinds') },
          { value: 'scan', label: t('logs.kind.scan') },
          { value: 'parse', label: t('logs.kind.parse') },
          { value: 'analyze', label: t('logs.kind.analyze') },
          { value: 'organize', label: t('logs.kind.organize') },
          { value: 'ai', label: t('logs.kind.ai') },
          { value: 'queue', label: t('logs.kind.queue') },
          { value: 'system', label: t('logs.kind.system') },
        ],
        className: 'is-small',
      }),
      h('span', { className: 'hs-spacer' }),
      h(Btn, { size: 'small', icon: paused ? 'play' : 'pause', onClick: () => setPaused((value) => !value), variant: paused ? 'primary' : 'default' }, paused ? t('logs.resume') : t('logs.pause')),
      h(IconBtn, { name: 'refresh', label: t('logs.refresh'), onClick: () => void refresh() }),
    ),
    h(
      'div',
      { className: 'hs-log-status' },
      h(
        'div',
        { className: 'hs-log-status-head' },
        h('span', { className: cls('hs-log-status-dot', (scanning || processing) && 'is-live') }),
        h('span', { className: 'hs-log-status-title' }, statusTitle),
        h('span', { className: 'hs-spacer' }),
        paused ? h(Chip, { tone: 'warn' }, t('logs.paused')) : null,
        processing || scanning ? h('span', { className: 'hs-tiny hs-muted' }, t('logs.progress', { done, total })) : null,
      ),
      h(
        'div',
        { className: 'hs-log-status-sub' },
        `${t('logs.lastScan')} ${lastScan}`,
        scan && scan.autoScanMinutes ? ` · ${t('logs.autoScan')} ${scan.autoScanMinutes} 分钟` : '',
        stats && stats.queueOpen ? ` · ${t('logs.queueOpen', { n: stats.queueOpen })}` : '',
      ),
      total > 0 || scanning ? h('div', { className: 'hs-log-progress' }, h('div', { className: 'hs-log-progress-bar', style: { width: `${percent}%` } })) : null,
    ),
    h(
      'div',
      { className: 'hs-log-list' },
      loading && items.length === 0
        ? h('div', { className: 'hs-log-empty' }, h(Spinner, null))
        : rows.length > 0
          ? rows
          : h('div', { className: 'hs-log-empty' }, t('logs.empty')),
    ),
    hasMore
      ? h('div', { className: 'hs-log-more' }, h(Btn, { size: 'small', onClick: loadMore, disabled: loadingMore }, loadingMore ? t('detail.generating') : t('logs.loadMore')))
      : null,
  )
}

    // ---------------------------------------------------------------- 40-app.js
/**
 * HireSynapse client — app shell, setup wizard, AI workbench and slot wiring.
 */

function createChatBridge(ctx) {
  let scope
  let dispose = null
  if (ctx && typeof ctx.inject === 'function') {
    try {
      dispose = ctx.inject(['sessions', 'uiSession', 'uiWorkspace', 'workspaces'], (child) => {
        scope = child
        return () => {
          scope = undefined
        }
      })
    } catch {
      dispose = null
    }
  }
  const workspaceItems = () => {
    try {
      const source = (scope && scope.workspaces && scope.workspaces.list)
        || (scope && scope.uiWorkspace && scope.uiWorkspace.workspaces && scope.uiWorkspace.workspaces.list)
      const snapshot = source && typeof source.getSnapshot === 'function' ? source.getSnapshot() : null
      return snapshot && Array.isArray(snapshot.items) ? snapshot.items : []
    } catch {
      return []
    }
  }
  return {
    available() {
      return Boolean(scope)
    },
    dispose() {
      if (typeof dispose === 'function') {
        try {
          dispose()
        } catch {}
      }
    },
    defaultChatWorkspace() {
      try {
        const items = workspaceItems()
        const byId = (scope.sessions.list.getSnapshot() || {}).byId || {}
        const mainSessionId = (scope.uiWorkspace && scope.uiWorkspace.mainReference && scope.uiWorkspace.mainReference.sessionId)
          || Object.keys(byId).find((sessionId) => Boolean(byId[sessionId] && byId[sessionId].retainedBy && byId[sessionId].retainedBy.mainView))
        const current = mainSessionId && items.find((workspace) => Array.isArray(workspace.sessionIds) && workspace.sessionIds.includes(mainSessionId))
        if (current) return current.workspaceId
        const preferred = items.find((workspace) => workspace.title === 'default-workspace' || /(?:^|\/)default-workspace$/.test(workspace.path || ''))
        return (preferred || items[0] || {}).workspaceId
      } catch {
        return ''
      }
    },
    listWorkspaces() {
      try {
        return workspaceItems().map((workspace) => ({
          id: workspace.workspaceId,
          title: workspace.title || String(workspace.path || '').split('/').filter(Boolean).pop() || workspace.workspaceId,
          path: workspace.path || '',
        }))
      } catch {
        return []
      }
    },
    workspaceOf(sessionId) {
      try {
        const items = workspaceItems()
        const found = items.find((workspace) => Array.isArray(workspace.sessionIds) && workspace.sessionIds.includes(sessionId))
        return found ? found.workspaceId : ''
      } catch {
        return ''
      }
    },
    presetOf(sessionId) {
      try {
        const row = scope && scope.sessions.list.getSnapshot().byId[sessionId]
        return (row && row.projectionValues && row.projectionValues.agentPreset) || ''
      } catch {
        return ''
      }
    },
    sessionHasMessages(sessionId) {
      try {
        const row = scope && scope.sessions.list.getSnapshot().byId[sessionId]
        return row && typeof row.blank === 'boolean' ? row.blank === false : null
      } catch {
        return null
      }
    },
    async openChat({ workspaceId, sessionId, agentPreset }) {
      if (!scope) throw new Error('对话服务尚未就绪')
      if (!workspaceId && !sessionId) throw new Error('请先打开一个工作区')
      const workspaces = workspaceItems()
      if (workspaceId && !workspaces.some((workspace) => workspace.workspaceId === workspaceId)) throw new Error('请先打开一个工作区')
      const id = sessionId || (await scope.sessions.create({ workspaceId, ...(agentPreset ? { agentPreset } : {}) }))
      const reference = scope.sessions.retain(id, { source: 'hiresynapse', facets: { conversation: true } })
      const ask = async (text) => {
        const binding = reference.binding || (reference.ready ? await reference.ready : null)
        const target = binding && binding.session
        if (!target || typeof target.prompt !== 'function') throw new Error('当前 Harness 版本不支持任务发送')
        const result = await target.prompt([{ type: 'text', text }], 'queue')
        if (result && result.ok === false) throw new Error(String((result.error && result.error.message) || '任务发送失败'))
        return true
      }
      return { sessionId: id, reference, ask, release: () => { try { reference.release() } catch {} } }
    },
  }
}

function NativeChat(props) {
  const { sessionId, useSession, useConversation, useSessions, renderFactorySlot, onActivity } = props
  const session = useSession((value) => value)
  const conversation = useConversation((value) => value)
  const blank = useSessions((value) => (value.byId[sessionId] ? value.byId[sessionId].blank : undefined))
  const active = conversation.activeTargets.size > 0 || (!session.blank && !session.awaitingFirstTurn) || session.running
  useEffect(() => { if (typeof onActivity === 'function') onActivity(active) }, [active, onActivity])
  const settling = !active && session.openState === 'loading' && blank !== true
  const hero = !active && (session.openState === 'open' || blank === true)
  return renderFactorySlot(
    'conversation.content',
    { variant: 'embedded', phase: settling ? 'settling' : hero ? 'hero' : 'active', hero },
    { slots: { views: ChatView } },
  )
}

function ChatView({ renderSlot }) {
  return renderSlot('conversation.session', { view: 'chat' })
}

function NativeConversation(props) {
  if (!props.renderFactorySlot || !props.useSession || !props.useConversation || !props.useSessions) {
    return h('div', { className: 'hs-empty small' }, h('div', { className: 'hs-small hs-muted' }, '当前 Harness 版本不支持内嵌对话 / Embedded conversation is unavailable'))
  }
  return h(NativeChat, props)
}

const NAVIGATION_STORAGE = 'hiresynapse.navigation.v1'
const NAV_ROUTES = new Set(['dashboard', 'talent', 'job', 'client', 'pipelines', 'archive', 'tags', 'files', 'recycle', 'queue', 'logs', 'tagDetail'])
function readSavedNavigation() {
  try {
    const saved = JSON.parse(localStorage.getItem(NAVIGATION_STORAGE) || 'null')
    const valid = (route) => route && typeof route === 'object' && (
      NAV_ROUTES.has(route.name)
      && (route.name !== 'tagDetail' || (typeof route.tagId === 'string' && route.tagId))
      || (route.name === 'detail' && ['talent', 'job', 'client'].includes(route.type) && typeof route.id === 'string' && route.id)
      || (route.name === 'pipeline' && typeof route.id === 'string' && route.id)
    )
    if (!saved || !valid(saved.route)) return { route: { name: 'dashboard' }, stack: [] }
    return {
      route: saved.route,
      stack: Array.isArray(saved.stack) ? saved.stack.filter(valid) : [],
    }
  } catch {
    return { route: { name: 'dashboard' }, stack: [] }
  }
}

const CHAT_STORAGE = 'hiresynapse.chatSessions.v2'
const ASIDE_WIDTH = 'hiresynapse.asideWidth.v1'
const AGENT_PRESET = 'hiresynapse.agentPreset.v1'
const AGENT_PRESETS = ['standard', 'cordis']

function readAgentPreset() {
  try {
    const value = localStorage.getItem(AGENT_PRESET)
    return AGENT_PRESETS.includes(value) ? value : 'standard'
  } catch {
    return 'standard'
  }
}

function writeAgentPreset(value) {
  try {
    if (AGENT_PRESETS.includes(value)) localStorage.setItem(AGENT_PRESET, value)
  } catch {}
}

function readChatSessions() {
  try {
    const value = JSON.parse(localStorage.getItem(CHAT_STORAGE) || '{}')
    return value && typeof value === 'object' ? value : {}
  } catch {
    return {}
  }
}

function writeChatSessions(sessions) {
  try {
    localStorage.setItem(CHAT_STORAGE, JSON.stringify(sessions))
  } catch {}
}

function pageKeyOf(route) {
  if (!route) return 'workbench'
  if (route.name === 'detail') return `${route.type}:${route.id}`
  if (route.name === 'pipeline') return `pipeline:${route.id}`
  if (route.name === 'tagDetail') return `tag:${route.tagId}`
  return `${route.name}`
}

function pagePayloadOf(route) {
  if (!route) return null
  if (route.name === 'detail') return { type: route.type, id: route.id }
  if (route.name === 'pipeline') return { type: 'pipeline', id: route.id }
  return null
}

const CHAT_HISTORY = 'hiresynapse.chatHistory.v1'
const AGENT_QUICK_SKILLS = 'hiresynapse.agentQuickSkills.v1'
function readPinnedSkills() {
  try { const value = JSON.parse(localStorage.getItem(AGENT_QUICK_SKILLS) || '[]'); return Array.isArray(value) ? value.filter((item) => typeof item === 'string') : [] } catch { return [] }
}
function writePinnedSkills(list) { try { localStorage.setItem(AGENT_QUICK_SKILLS, JSON.stringify(list)) } catch {} }

function readChatHistory() {
  try { const value = JSON.parse(localStorage.getItem(CHAT_HISTORY) || '[]'); return Array.isArray(value) ? value : [] } catch { return [] }
}
function writeChatHistory(list) {
  try { localStorage.setItem(CHAT_HISTORY, JSON.stringify(list.slice(0, 16))) } catch {}
}
function pushChatHistory(entry) {
  try {
    const list = readChatHistory().filter((item) => item.sessionId !== entry.sessionId)
    list.unshift(entry)
    writeChatHistory(list)
  } catch {}
}
function isCompanyResearchSkill(skill) {
  return /(新客户|客户调研|调研建档|公司调研|company research|new client)/i.test(`${skill.name} ${skill.description || ''} ${skill.whenToUse || ''}`)
}
function buildSkillPrompt(skill, form, contextLabel, includeContext) {
  const lines = [`请使用 DSH 全局 Skill「${skill.name}」完成以下任务。`, '']
  if (includeContext && contextLabel) lines.push(`当前页面上下文：${contextLabel}。请先读取该会话中已附加的页面资料。`)
  if (isCompanyResearchSkill(skill)) {
    lines.push(`公司名称：${form.company || '（待确认）'}`)
    if (form.website) lines.push(`公司官网：${form.website}`)
    if (form.city) lines.push(`所在城市：${form.city}`)
    if (form.focus) lines.push(`关注方向：${form.focus}`)
    if (form.notes) lines.push(`补充说明：${form.notes}`)
    lines.push('', '请联网检索公开信息，按 HireSynapse 公司档案模板整理成草稿。没有可靠来源的字段请明确标注待确认，不要编造。涉及创建或修改 HireSynapse 数据时，先展示将要创建或修改的内容，等我确认后再执行。')
  } else {
    if (form.task) lines.push(`任务要求：${form.task}`)
    if (form.notes) lines.push(`补充说明：${form.notes}`)
    lines.push('', '请按该 Skill 的完整流程执行。涉及创建或修改 HireSynapse 数据时，先展示变更预览，等我确认后再执行。')
  }
  return lines.join('\n')
}

function SkillTaskDialog({ skill, t, contextLabel, busy, onCancel, onSubmit }) {
  const research = isCompanyResearchSkill(skill)
  const [form, setForm] = useState(research ? { company: '', website: '', city: '', focus: '', notes: '', task: '' } : { company: '', website: '', city: '', focus: '', notes: '', task: '' })
  const [includeContext, setIncludeContext] = useState(Boolean(contextLabel))
  const set = (patch) => setForm((value) => ({ ...value, ...patch }))
  const canSubmit = research ? Boolean(form.company.trim()) : true
  return h(Modal, {
    title: `${t('top.aiSkillRun')} · ${skill.name}`,
    onClose: busy ? () => {} : onCancel,
    width: 560,
    footer: [h(Btn, { key: 'cancel', onClick: onCancel, disabled: busy }, t('detail.cancel')), h(Btn, { key: 'run', variant: 'primary', disabled: busy || !canSubmit, onClick: () => onSubmit({ ...form, includeContext }) }, busy ? t('detail.generating') : t('top.aiSkillRun'))],
  },
    h('div', { className: 'hs-col', style: { gap: 9 } },
      h('div', { className: 'hs-ai-dialog-skill' }, h(Icon, { name: 'sparkles', size: 14 }), h('div', null, h('strong', null, skill.name), skill.description ? h('div', { className: 'hs-small hs-muted' }, skill.description) : null)),
      contextLabel ? h('label', { className: 'hs-row', style: { gap: 6 } }, h('input', { type: 'checkbox', checked: includeContext, onChange: (e) => setIncludeContext(e.target.checked) }), h('span', { className: 'hs-small' }, `${t('top.aiSkillContext')} · ${contextLabel}`)) : null,
      research ? h('div', { className: 'hs-col', style: { gap: 8 } },
        h('div', { className: 'hs-field' }, h('label', null, `${t('top.aiResearchCompany')} *`), h(Input, { value: form.company, onChange: (value) => set({ company: value }), placeholder: '例如：太乙机器人', autoFocus: true })),
        h('div', { className: 'hs-row', style: { gap: 8 } }, h('div', { className: 'hs-field', style: { flex: 1 } }, h('label', null, t('top.aiResearchWebsite')), h(Input, { value: form.website, onChange: (value) => set({ website: value }), placeholder: 'https://…' })), h('div', { className: 'hs-field', style: { width: 150 } }, h('label', null, t('top.aiResearchCity')), h(Input, { value: form.city, onChange: (value) => set({ city: value }), placeholder: '上海' }))),
        h('div', { className: 'hs-field' }, h('label', null, t('top.aiResearchFocus')), h(Input, { value: form.focus, onChange: (value) => set({ focus: value }), placeholder: '例如：人形机器人、具身智能' })),
        h('div', { className: 'hs-field' }, h('label', null, t('top.aiResearchNotes')), h(TextArea, { value: form.notes, onChange: (value) => set({ notes: value }), rows: 3, placeholder: '补充想重点关注的方向…' })),
      ) : h('div', { className: 'hs-col', style: { gap: 8 } },
        h('div', { className: 'hs-field' }, h('label', null, t('top.aiSkillTask')), h(TextArea, { value: form.task, onChange: (value) => set({ task: value }), rows: 4, placeholder: '描述需要完成的调研、分析或处理…' })),
        h('div', { className: 'hs-field' }, h('label', null, t('top.aiResearchNotes')), h(TextArea, { value: form.notes, onChange: (value) => set({ notes: value }), rows: 2 })),
      ),
      h('div', { className: 'hs-small hs-muted' }, t('top.aiSkillWriteNote')),
    ),
  )
}

function SkillPickerDialog({ skills, pinned, t, onClose, onTogglePin, onPick, onRefresh, refreshing, onCreateGlobalSkill }) {
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const sorted = [...skills].sort((a, b) => {
    const ap = pinned.includes(a.name) ? 0 : 1, bp = pinned.includes(b.name) ? 0 : 1
    return ap - bp || String(a.name).localeCompare(String(b.name))
  }).filter((skill) => !q || `${skill.name} ${skill.description || ''} ${skill.whenToUse || ''}`.toLowerCase().includes(q))
  return h(Modal, {
    title: t('top.aiSkillsPick'),
    onClose,
    width: 620,
    footer: [
      h(Btn, { key: 'create', icon: 'plus', onClick: onCreateGlobalSkill }, t('top.aiSkillsCreateGlobal')),
      h(Btn, { key: 'close', onClick: onClose }, t('detail.cancel')),
    ],
  },
    h('div', { className: 'hs-col', style: { gap: 9 } },
      h('div', { className: 'hs-row', style: { gap: 6 } },
        h('div', { style: { flex: 1, minWidth: 0 } }, h(Input, { value: query, onChange: setQuery, placeholder: t('top.aiSkillsSearch'), autoFocus: true })),
        h(IconBtn, { name: 'refresh', label: t('top.aiSkillsRefresh'), onClick: onRefresh, disabled: refreshing }),
      ),
      h('div', { className: 'hs-row', style: { gap: 7 } }, h('span', { className: 'hs-small hs-muted' }, t('top.aiSkillsPinnedCount', { n: pinned.filter((name) => skills.some((skill) => skill.name === name)).length, total: skills.length }))),
      h('div', { className: 'hs-ai-picker-list' }, sorted.length === 0 ? h('div', { className: 'hs-empty-small' }, t('top.aiSkillsSearchEmpty')) : sorted.map((skill) => {
        const isPinned = pinned.includes(skill.name)
        return h('div', { key: skill.name, className: cls('hs-ai-picker-row', isPinned && 'is-pinned') },
          h('button', { type: 'button', className: 'hs-ai-picker-main', onClick: () => onPick(skill), title: skill.whenToUse || skill.description || skill.name }, h('span', { className: 'hs-ai-skill-icon' }, h(Icon, { name: 'sparkles', size: 13 })), h('span', { className: 'hs-ai-picker-copy' }, h('strong', null, skill.name), h('span', { className: 'hs-ai-picker-desc' }, skill.description || skill.whenToUse || 'DSH 技能'))),
          h('button', { type: 'button', className: cls('hs-ai-pin-btn', isPinned && 'is-active'), onClick: () => onTogglePin(skill.name), title: isPinned ? t('top.aiSkillsUnpin') : t('top.aiSkillsPin'), 'aria-label': isPinned ? t('top.aiSkillsUnpin') : t('top.aiSkillsPin') }, h('Icon', { name: 'star', size: 14 }), isPinned ? t('top.aiSkillsUnpin') : t('top.aiSkillsPin')),
        )
      })),
      h('div', { className: 'hs-small hs-muted' }, t('top.aiSkillsPickerHint')),
    ),
  )
}

function GlobalSkillDialog({ t, busy, onClose, onSubmit }) {
  const [request, setRequest] = useState('')
  const canSubmit = Boolean(request.trim()) && !busy
  return h(Modal, {
    title: t('top.aiCreateGlobalSkill'),
    onClose: busy ? () => {} : onClose,
    width: 560,
    footer: [
      h(Btn, { key: 'cancel', onClick: onClose, disabled: busy }, t('detail.cancel')),
      h(Btn, { key: 'submit', variant: 'primary', disabled: !canSubmit, onClick: () => onSubmit(request.trim()) }, busy ? t('detail.generating') : t('top.aiCreateGlobalSkillSubmit')),
    ],
  },
    h('div', { className: 'hs-col', style: { gap: 10 } },
      h('div', { className: 'hs-small hs-muted' }, t('top.aiCreateGlobalSkillHint')),
      h('div', { className: 'hs-field' }, h('label', null, t('top.aiCreateGlobalSkillLabel')), h(TextArea, { value: request, onChange: setRequest, rows: 5, placeholder: t('top.aiCreateGlobalSkillPlaceholder'), autoFocus: true })),
      h('div', { className: 'hs-small hs-muted' }, t('top.aiCreateGlobalSkillDirectory')),
    ),
  )
}

const CONTEXT_SECTION_LABEL_KEYS = {
  fields: 'top.aiContextFields',
  talentFields: 'top.aiContextTalentFields',
  jobFields: 'top.aiContextJobFields',
  pipelines: 'top.aiContextPipelines',
  notes: 'top.aiContextNotes',
  files: 'top.aiContextFiles',
}

function contextSectionLabel(t, key) {
  const label = CONTEXT_SECTION_LABEL_KEYS[key]
  return label ? t(label) : key
}

function contextSummaryLine(t, info) {
  const parts = (info.sections || []).map((section) => `${contextSectionLabel(t, section.key)} ${section.count}`)
  const base = parts.length ? parts.join(' · ') : t('top.aiContextBasicOnly')
  return info.truncated ? `${base} · ${t('top.aiContextTruncatedShort')}` : base
}

function ContextDialog({ t, info, text, contextLabel, onClose }) {
  const sections = info.sections || []
  return h(Modal, {
    title: t('top.aiContextDetailsTitle'),
    onClose,
    width: 640,
    footer: [h(Btn, { key: 'close', onClick: onClose }, t('detail.cancel'))],
  },
    h('div', { className: 'hs-col', style: { gap: 12 } },
      h('div', { className: 'hs-ai-context-dialog-head' },
        h('div', { className: 'hs-ai-context-dialog-title' },
          h('span', { className: 'hs-ai-context-label' }, contextLabel || info.pageType),
          h('strong', null, info.title || ''),
        ),
        h('span', { className: 'hs-small hs-muted' }, [info.meta, t('top.aiContextChars', { n: info.chars })].filter(Boolean).join(' · ')),
      ),
      h('div', { className: 'hs-small hs-muted' }, t('top.aiContextDetailsHint')),
      sections.length ? h('div', { className: 'hs-ai-context-sections' }, sections.map((section) => {
        const inline = ['fields', 'talentFields', 'jobFields'].includes(section.key)
        return h('section', { key: section.key, className: 'hs-ai-context-section' },
          h('div', { className: 'hs-ai-context-section-head' },
            h('strong', null, contextSectionLabel(t, section.key)),
            h('span', { className: 'hs-ai-context-section-count' }, section.count),
          ),
          h('div', { className: 'hs-ai-context-section-items' },
            inline
              ? h('div', null, (section.items || []).join('、'))
              : (section.items || []).map((item, index) => h('div', { key: index }, item)),
          ),
        )
      })) : h('div', { className: 'hs-small hs-muted' }, t('top.aiContextBasicOnly')),
      info.truncated ? h('div', { className: 'hs-ai-context-warn' }, t('top.aiContextTruncated')) : null,
      text ? h('details', { className: 'hs-ai-context-raw' },
        h('summary', null, t('top.aiContextShowRaw')),
        h('pre', null, text),
      ) : null,
    ),
  )
}

const CompanionSlotContext = React.createContext(null)

function CompanionInputDock() {
  const slot = React.useContext(CompanionSlotContext)
  if (!slot) return null
  const { t, contextInfo, contextNotice, contextTitle, contextSummary, openContext, quickSkills, skillsBusy, skillsError, skillBusy, openSkill } = slot
  const showContext = Boolean(contextInfo || contextNotice)
  const showSkills = skillsBusy || Boolean(skillsError) || quickSkills.length > 0
  if (!showContext && !showSkills) return null
  return h('div', { className: 'hs-ai-dock' },
    showSkills ? h('div', { className: 'hs-ai-dock-skills' },
      skillsBusy ? h('span', { className: 'hs-ai-dock-skill-note' }, t('top.aiSkillsLoading')) :
        skillsError ? h('span', { className: 'hs-ai-dock-skill-note', title: skillsError }, t('top.aiSkillsError')) :
          quickSkills.map((skill) => h('button', {
            key: skill.name,
            type: 'button',
            className: 'hs-ai-dock-skill',
            title: skill.description || skill.whenToUse || skill.name,
            disabled: skillBusy,
            onClick: () => openSkill(skill),
          }, skill.name)),
    ) : null,
    showContext ? h('div', { className: 'hs-ai-dock-context' },
      h('span', { className: 'hs-ai-context-label', title: contextTitle }, contextTitle),
      h('span', { className: 'hs-ai-dock-summary', title: contextSummary }, contextSummary),
      contextInfo ? h('button', { type: 'button', className: 'hs-ai-context-view', onClick: openContext }, t('top.aiContextView')) : null,
    ) : null,
  )
}

function Companion({ api, t, chat, SessionProvider, renderSlot, route }) {
  const pageKey = pageKeyOf(route)
  const [session, setSession] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [width, setWidth] = useState(() => {
    try {
      const saved = Number(localStorage.getItem(ASIDE_WIDTH))
      return Number.isFinite(saved) && saved > 0 ? Math.min(680, Math.max(320, saved)) : 430
    } catch { return 430 }
  })
  const [skills, setSkills] = useState([])
  const [skillsBusy, setSkillsBusy] = useState(false)
  const [skillsError, setSkillsError] = useState('')
  const [pinnedSkills, setPinnedSkills] = useState(() => readPinnedSkills())
  const [skillPickerOpen, setSkillPickerOpen] = useState(false)
  const [skillDialog, setSkillDialog] = useState(null)
  const [skillBusy, setSkillBusy] = useState(false)
  const [agentPreset, setAgentPreset] = useState(readAgentPreset)
  const agentPresetRef = useRef(agentPreset)
  agentPresetRef.current = agentPreset
  const [workspaceId, setWorkspaceId] = useState('')
  const [skillsRefresh, setSkillsRefresh] = useState(0)
  const [globalSkillDialog, setGlobalSkillDialog] = useState(false)
  const [globalSkillBusy, setGlobalSkillBusy] = useState(false)
  const [menuAnchor, setMenuAnchor] = useState(null)
  const [menuScreen, setMenuScreen] = useState('root')
  const [history, setHistory] = useState(() => readChatHistory())
  const [notice, setNotice] = useState('')
  const sessionRef = useRef(null)
  const pageRef = useRef(pageKey)
  const generationRef = useRef(0)
  const contextRequestRef = useRef(0)

  const contextLabel = pagePayloadOf(route) ? (route.name === 'pipeline' ? t('nav.pipeline') : `${t(`nav.${route.type}`)}`) : ''

  const release = useCallback(() => {
    contextRequestRef.current += 1
    const active = sessionRef.current
    sessionRef.current = null
    if (active) active.release()
  }, [])

  const [contextNotice, setContextNotice] = useState('')
  const [contextInfo, setContextInfo] = useState(null)
  const [contextText, setContextText] = useState('')
  const [contextOpen, setContextOpen] = useState(false)
  const reportContext = useCallback(async (sessionId) => {
    const page = pagePayloadOf(route)
    const requestId = ++contextRequestRef.current
    if (!sessionId) {
      setContextInfo(null)
      setContextText('')
      return
    }
    try {
      const result = await api.call('ai/context', { sessionId, page })
      if (requestId !== contextRequestRef.current) return
      if (result && result.ok !== false && result.summary) {
        setContextNotice('')
        setContextInfo(result.summary)
        setContextText(String(result.text || ''))
      } else if (result && result.ok !== false && !page) {
        setContextNotice('')
        setContextInfo(null)
        setContextText('')
      } else {
        setContextNotice(t('top.aiNoContext'))
        setContextInfo(null)
        setContextText('')
      }
      setContextOpen(false)
    } catch {
      if (requestId !== contextRequestRef.current) return
      setContextNotice(t('top.aiNoContext'))
      setContextInfo(null)
      setContextText('')
      setContextOpen(false)
    }
  }, [api, route, t])
  const refreshSkills = useCallback(() => setSkillsRefresh((value) => value + 1), [])
  const rememberTask = useCallback((sessionId, titleOverride = '') => {
    if (!sessionId) return
    const existing = readChatHistory().find((item) => item.sessionId === sessionId)
    const title = titleOverride || existing?.title || contextLabel || t('top.aiNew')
    pushChatHistory({ sessionId, title, contextLabel, at: Date.now() })
    setHistory(readChatHistory())
  }, [contextLabel, t])
  const pruneHistory = useCallback(() => {
    const list = readChatHistory()
    const kept = list.filter((entry) => {
      if (!chat || typeof chat.sessionHasMessages !== 'function') return true
      return chat.sessionHasMessages(entry.sessionId) !== false
    })
    if (kept.length !== list.length) {
      writeChatHistory(kept)
      setHistory(kept)
    }
  }, [chat])
  const handleActivity = useCallback((active) => {
    if (active && session && session.sessionId) rememberTask(session.sessionId)
  }, [session, rememberTask])

  const start = useCallback(async (fresh = false, options = {}) => {
    if (!SessionProvider || typeof renderSlot !== 'function') { setError(t('top.aiUnsupported')); return null }
    for (let attempt = 0; attempt < 12 && (!chat || !chat.available()); attempt += 1) await new Promise((resolve) => setTimeout(resolve, 150))
    if (!chat || !chat.available()) { setError(t('top.aiWorkspaceMissing')); return null }
    const generation = generationRef.current + 1
    generationRef.current = generation
    setBusy(true); setError(''); setNotice('')
    release()
    try {
      const saved = readChatSessions()
      const existing = options.sessionId || (fresh ? '' : saved[pageKey] || '')
      const requestedPreset = options.agentPreset || agentPresetRef.current || 'standard'
      const targetWorkspaceId = options.workspaceId || chat.defaultChatWorkspace()
      const opened = await chat.openChat({ workspaceId: targetWorkspaceId, sessionId: existing || undefined, agentPreset: existing ? undefined : requestedPreset })
      if (generation !== generationRef.current) { opened.release(); return null }
      sessionRef.current = opened
      const sessions = readChatSessions(); sessions[pageKey] = opened.sessionId; writeChatSessions(sessions)
      setSession({ reference: opened.reference, sessionId: opened.sessionId, ask: opened.ask })
      setWorkspaceId(((existing && chat.workspaceOf && chat.workspaceOf(opened.sessionId)) || targetWorkspaceId))
      const nextPreset = existing ? (chat.presetOf ? chat.presetOf(opened.sessionId) : '') : requestedPreset
      if (AGENT_PRESETS.includes(nextPreset)) { setAgentPreset(nextPreset); writeAgentPreset(nextPreset) }
      await reportContext(opened.sessionId)
      return opened
    } catch (err) { setError(String(err.message || err)); return null } finally { if (generation === generationRef.current) setBusy(false) }
  }, [SessionProvider, renderSlot, chat, pageKey, release, reportContext, t, contextLabel])

  useEffect(() => {
    if (pageRef.current === pageKey) return
    pageRef.current = pageKey
    contextRequestRef.current += 1
    setContextInfo(null)
    setContextText('')
    setContextOpen(false)
    setContextNotice('')
    // Each page has its own conversation. Do not carry the previous page's
    // transcript (and its DSH task list) into another page's Agent panel.
    void start(false)
  }, [pageKey, start])

  useEffect(() => {
    void start(false)
    return () => {
      generationRef.current += 1
      contextRequestRef.current += 1
      const active = sessionRef.current; sessionRef.current = null
      if (active) { try { api.call('ai/context/clear', { sessionId: active.sessionId }).catch(() => {}) } catch {} active.release() }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (!session || !session.sessionId) return undefined
    let cancelled = false
    setSkillsBusy(true); setSkillsError('')
    api.call('ai/skills/list', { sessionId: session.sessionId }).then((res) => {
      if (cancelled) return
      setSkills(Array.isArray(res && res.skills) ? res.skills : [])
      setSkillsError(String((res && res.error) || ''))
    }).catch((err) => { if (!cancelled) { setSkills([]); setSkillsError(String(err.message || err)) } }).finally(() => { if (!cancelled) setSkillsBusy(false) })
    return () => { cancelled = true }
  }, [api, session, skillsRefresh])

  useEffect(() => {
    if (!session) return undefined
    pruneHistory()
    const timer = setTimeout(pruneHistory, 1200)
    return () => clearTimeout(timer)
  }, [session, pruneHistory])

  const close = () => {
    generationRef.current += 1
    contextRequestRef.current += 1
    const active = sessionRef.current; sessionRef.current = null
    if (active) { try { api.call('ai/context/clear', { sessionId: active.sessionId }).catch(() => {}) } catch {} active.release() }
    setSession(null)
    if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('hiresynapse:close-companion'))
  }

  const onSplitDown = (event) => {
    event.preventDefault()
    const startX = event.clientX
    const startWidth = width
    let latest = startWidth
    const move = (moveEvent) => { latest = Math.min(680, Math.max(320, startWidth + (startX - moveEvent.clientX))); setWidth(latest) }
    const up = () => {
      document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up)
      try { localStorage.setItem(ASIDE_WIDTH, String(latest)) } catch {}
    }
    document.addEventListener('pointermove', move); document.addEventListener('pointerup', up)
  }

  const runSkill = async (form) => {
    const skill = skillDialog && skillDialog.skill
    if (!skill || skillBusy) return
    setSkillBusy(true); setError(''); setNotice('')
    try {
      const opened = await start(true, { title: skill.name, workspaceId: workspaceId || undefined })
      if (!opened) return
      const prompt = buildSkillPrompt(skill, form, contextLabel, form.includeContext)
      await opened.ask(prompt)
      setSkillDialog(null)
      rememberTask(opened.sessionId, skill.name)
      setNotice(t('top.aiTaskSent'))
    } catch (err) { setError(String(err.message || err)) } finally { setSkillBusy(false) }
  }

  const changeAgentPreset = (next) => {
    if (!AGENT_PRESETS.includes(next) || next === agentPreset || busy || skillBusy) return
    void start(true, { title: t('top.aiNew'), agentPreset: next, workspaceId: workspaceId || undefined })
  }

  const runCreateGlobalSkill = async (request) => {
    if (globalSkillBusy) return
    setGlobalSkillBusy(true); setError(''); setNotice('')
    try {
      const opened = await start(true, { title: t('top.aiCreateGlobalSkill'), agentPreset: 'cordis', workspaceId: workspaceId || undefined })
      if (!opened) return
      await opened.ask(t('top.aiCreateGlobalSkillPrompt', { request }))
      setGlobalSkillDialog(false)
      rememberTask(opened.sessionId, t('top.aiCreateGlobalSkill'))
      setNotice(t('top.aiCreateGlobalSkillStarted'))
    } catch (err) { setError(String(err.message || err)) } finally { setGlobalSkillBusy(false) }
  }

  const quickSkills = pinnedSkills.map((name) => skills.find((skill) => skill.name === name)).filter(Boolean).slice(0, 6)
  const visibleHistory = chat && typeof chat.sessionHasMessages === 'function'
    ? history.filter((entry) => chat.sessionHasMessages(entry.sessionId) !== false)
    : history
  const recent = visibleHistory.slice(0, 8)
  const contextTitle = contextLabel ? `${contextLabel}${contextInfo && contextInfo.title ? ` · ${contextInfo.title}` : ''}` : t('app.title')
  const contextSummary = contextNotice || (contextInfo ? contextSummaryLine(t, contextInfo) : (contextLabel ? t('top.aiContextLoading') : t('top.aiNoPageContext')))
  const togglePinned = (name) => { const next = pinnedSkills.includes(name) ? pinnedSkills.filter((item) => item !== name) : [...pinnedSkills, name]; setPinnedSkills(next); writePinnedSkills(next) }
  const workspaces = chat && typeof chat.listWorkspaces === 'function' ? chat.listWorkspaces() : []
  const closeMenu = useCallback(() => { setMenuAnchor(null); setMenuScreen('root') }, [])
  const openMenu = (event) => {
    if (menuAnchor) closeMenu()
    else {
      setMenuAnchor(event.currentTarget)
      setMenuScreen('root')
    }
  }
  const openNewTask = () => {
    closeMenu()
    void start(true, { title: t('top.aiNew'), workspaceId: workspaceId || undefined })
  }
  const selectWorkspace = (id) => {
    if (!id || id === workspaceId) {
      closeMenu()
      return
    }
    closeMenu()
    void start(true, { title: t('top.aiNew'), workspaceId: id })
  }
  const selectHistory = (id) => {
    closeMenu()
    void start(false, { sessionId: id })
  }
  const menuHeader = (title) => h('div', { className: 'hs-ai-menu-head' },
    h('button', { type: 'button', className: 'hs-ai-menu-back', 'aria-label': t('top.aiMenuBack'), onClick: () => setMenuScreen('root') }, h(Icon, { name: 'chevronLeft', size: 14 })),
    h('strong', null, title),
  )
  let menuBody = null
  if (menuAnchor) {
    if (menuScreen === 'root') {
      menuBody = [
        h('button', { key: 'new', type: 'button', className: 'hs-ai-menu-item', disabled: busy, onClick: openNewTask },
          h(Icon, { name: 'plus', size: 15 }), h('span', { className: 'hs-ai-menu-label' }, t('top.aiNew'))),
        h('button', { key: 'history', type: 'button', className: 'hs-ai-menu-item', onClick: () => setMenuScreen('history') },
          h(Icon, { name: 'clock', size: 15 }), h('span', { className: 'hs-ai-menu-label' }, t('top.aiHistory')), h(Icon, { name: 'chevronRight', size: 13 })),
        h('button', { key: 'skills', type: 'button', className: 'hs-ai-menu-item', onClick: () => setMenuScreen('skills') },
          h(Icon, { name: 'sparkles', size: 15 }), h('span', { className: 'hs-ai-menu-label' }, t('top.aiMenuSkills')), h(Icon, { name: 'chevronRight', size: 13 })),
        h('button', { key: 'mode', type: 'button', className: 'hs-ai-menu-item', onClick: () => setMenuScreen('mode') },
          h(Icon, { name: 'settings', size: 15 }), h('span', { className: 'hs-ai-menu-label' }, t('top.aiMenuMode')), h(Icon, { name: 'chevronRight', size: 13 })),
        h('button', { key: 'workspace', type: 'button', className: 'hs-ai-menu-item', onClick: () => setMenuScreen('workspace') },
          h(Icon, { name: 'folder', size: 15 }), h('span', { className: 'hs-ai-menu-label' }, t('top.aiMenuWorkspace')), h(Icon, { name: 'chevronRight', size: 13 })),
      ]
    } else if (menuScreen === 'history') {
      menuBody = [
        menuHeader(t('top.aiHistory')),
        ...(visibleHistory.length
          ? visibleHistory.slice(0, 16).map((item) => h('button', {
            key: item.sessionId,
            type: 'button',
            className: cls('hs-ai-menu-item', session && session.sessionId === item.sessionId && 'is-active'),
            onClick: () => selectHistory(item.sessionId),
          }, h(Icon, { name: 'clock', size: 14 }), h('span', { className: 'hs-ai-menu-label' }, item.title || item.contextLabel || t('top.aiNew'))))
          : [h('div', { key: 'empty', className: 'hs-ai-menu-empty' }, t('top.aiNoHistory'))]),
      ]
    } else if (menuScreen === 'skills') {
      menuBody = [
        menuHeader(t('top.aiMenuSkills')),
        h('button', { type: 'button', className: 'hs-ai-menu-item', onClick: () => { closeMenu(); setSkillPickerOpen(true) } },
          h(Icon, { name: 'sparkles', size: 15 }), h('span', { className: 'hs-ai-menu-label' }, t('top.aiSkillsPick'))),
        h('button', { type: 'button', className: 'hs-ai-menu-item', onClick: () => { closeMenu(); setGlobalSkillDialog(true) } },
          h(Icon, { name: 'plus', size: 15 }), h('span', { className: 'hs-ai-menu-label' }, t('top.aiSkillsCreateGlobal'))),
        h('button', { type: 'button', className: 'hs-ai-menu-item', onClick: () => { closeMenu(); refreshSkills() } },
          h(Icon, { name: 'refresh', size: 15 }), h('span', { className: 'hs-ai-menu-label' }, t('top.aiSkillsRefresh'))),
      ]
    } else if (menuScreen === 'mode') {
      menuBody = [
        menuHeader(t('top.aiMenuMode')),
        ...AGENT_PRESETS.map((preset) => h('button', {
          key: preset,
          type: 'button',
          className: cls('hs-ai-menu-item', agentPreset === preset && 'is-active'),
          disabled: busy || skillBusy,
          title: preset === 'cordis' ? t('top.aiModeCreatorHint') : t('top.aiModeStandardHint'),
          onClick: () => { closeMenu(); if (agentPreset !== preset) changeAgentPreset(preset) },
        }, h(Icon, { name: preset === 'cordis' ? 'sparkles' : 'agent', size: 15 }), h('span', { className: 'hs-ai-menu-label' }, t(preset === 'cordis' ? 'top.aiModeCreator' : 'top.aiModeStandard')), agentPreset === preset ? h(Icon, { name: 'check', size: 14 }) : null)),
      ]
    } else if (menuScreen === 'workspace') {
      menuBody = [
        menuHeader(t('top.aiMenuWorkspace')),
        h('div', { className: 'hs-ai-menu-note' }, t('top.aiMenuWorkspaceNote')),
        ...(workspaces.length
          ? workspaces.map((workspace) => h('button', {
            key: workspace.id,
            type: 'button',
            className: cls('hs-ai-menu-item', workspaceId === workspace.id && 'is-active'),
            title: workspace.path,
            disabled: busy,
            onClick: () => selectWorkspace(workspace.id),
          }, h(Icon, { name: 'folder', size: 14 }), h('span', { className: 'hs-ai-menu-label' }, workspace.title), workspaceId === workspace.id ? h(Icon, { name: 'check', size: 14 }) : null))
          : [h('div', { key: 'empty', className: 'hs-ai-menu-empty' }, t('top.aiMenuWorkspaceEmpty'))]),
      ]
    }
  }

  const dockContext = {
    t,
    contextInfo,
    contextNotice,
    contextTitle,
    contextSummary,
    openContext: () => setContextOpen(true),
    quickSkills,
    skillsBusy,
    skillsError,
    skillBusy,
    openSkill: (skill) => setSkillDialog({ skill }),
  }

  return h(
    'aside', { className: 'hs-aside hs-ai-shell', style: { '--hs-aside-width': `${width}px` } },
    h('div', { className: 'hs-resize', onPointerDown: onSplitDown, role: 'separator', 'aria-orientation': 'vertical', 'aria-label': t('top.ai') }),
    h('div', { className: 'hs-ai-head' },
      h('div', { className: 'hs-ai-brand' },
        h('span', { className: 'hs-ai-brand-mark' }, h(DeepSeekMark, { size: 22 })),
        h('div', null, h('strong', null, t('top.ai')), h('span', null, agentPreset === 'cordis' ? t('top.aiModeCreator') : t('top.aiModeStandard'))),
      ),
      h('span', { className: 'hs-spacer' }),
      h(IconBtn, { name: 'moreVertical', label: t('top.aiMenu'), active: Boolean(menuAnchor), onClick: openMenu }),
      h(IconBtn, { name: 'close', label: t('top.aiClose'), onClick: close }),
    ),
    notice ? h('div', { className: 'hs-ai-notice' }, notice) : null,
    h('div', { className: 'hs-ai-chat-body' },
      error
        ? h('div', { className: 'hs-empty' }, h('div', { className: 'hs-error' }, error), h(Btn, { size: 'small', onClick: () => start(false) }, t('app.retry')))
        : busy || !session || !SessionProvider || typeof renderSlot !== 'function'
          ? h('div', { className: 'hs-empty' }, h(Spinner, { size: 18 }), h('span', { className: 'hs-muted hs-small' }, t('top.aiLoading')))
          : h('div', { className: 'hs-aside-slot' },
            h(SessionProvider, { session: session.reference, key: session.sessionId },
              h(CompanionSlotContext.Provider, { value: dockContext },
                renderSlot('hiresynapse.chat', { onActivity: handleActivity }),
              ),
            )),
    ),
    menuAnchor ? h(Popover, { anchor: menuAnchor, onClose: closeMenu, width: 260, align: 'right' }, h('div', { className: 'hs-ai-menu' }, menuBody)) : null,
    skillPickerOpen ? h(SkillPickerDialog, { skills, pinned: pinnedSkills, t, onClose: () => setSkillPickerOpen(false), onTogglePin: togglePinned, onRefresh: refreshSkills, refreshing: skillsBusy, onCreateGlobalSkill: () => { setSkillPickerOpen(false); setGlobalSkillDialog(true) }, onPick: (skill) => { setSkillPickerOpen(false); setSkillDialog({ skill }) } }) : null,
    skillDialog ? h(SkillTaskDialog, { skill: skillDialog.skill, t, contextLabel, busy: skillBusy, onCancel: () => { if (!skillBusy) setSkillDialog(null) }, onSubmit: runSkill }) : null,
    globalSkillDialog ? h(GlobalSkillDialog, { t, busy: globalSkillBusy, onClose: () => { if (!globalSkillBusy) setGlobalSkillDialog(false) }, onSubmit: runCreateGlobalSkill }) : null,
    contextOpen && contextInfo ? h(ContextDialog, { t, info: contextInfo, text: contextText, contextLabel, onClose: () => setContextOpen(false) }) : null,
  )
}

function SetupWizard({ api, t, bootstrap, pickDirectory, onConnected }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [pathValue, setPathValue] = useState('')
  const recent = bootstrap.recentSources || []
  const connect = async (path) => {
    if (!path) return
    setBusy(true)
    setError('')
    try {
      await api.call('source/connect', { path })
      onConnected()
    } catch (err) {
      setError(String(err.message || err))
    } finally {
      setBusy(false)
    }
  }
  const choose = async () => {
    try {
      const path = await pickDirectory()
      if (path) await connect(path)
    } catch (err) {
      setError(String(err.message || err))
    }
  }
  return h(
    'div',
    { style: { display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100%' } },
      h(
        'div',
        { style: { maxWidth: 560, padding: 24, width: '100%' } },
        h(
          'div',
          { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, textAlign: 'center', marginBottom: 22 } },
          h('div', { style: { width: 72, height: 72, borderRadius: 20, background: 'rgba(29,155,240,.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' } }, h(Logo, { size: 44 })),
          h('h2', { style: { margin: 0, fontSize: 22, fontWeight: 800, letterSpacing: '-.02em' } }, t('setup.title')),
          h('p', { className: 'hs-small hs-muted', style: { margin: 0 } }, t('setup.body')),
        ),
        h(
          'button',
          { type: 'button', className: 'hs-file-picker', onClick: choose, disabled: busy },
          h(Icon, { name: 'folder', size: 18 }),
          h('div', { style: { marginTop: 6 } }, busy ? t('setup.connecting') : t('setup.choose')),
        ),
        h('div', { style: { marginTop: 10 } }, h(Input, { value: pathValue, onChange: setPathValue, placeholder: t('setup.pathPlaceholder'), onKeyDown: (event) => { if (event.key === 'Enter') void connect(pathValue.trim()) } })),
        h(
          'div',
          { className: 'hs-row', style: { marginTop: 8 } },
          h('span', { className: 'hs-tiny hs-muted' }, t('setup.noPicker')),
          h('span', { className: 'hs-spacer' }),
          h(Btn, { size: 'small', variant: 'primary', onClick: () => connect(pathValue.trim()), disabled: busy || !pathValue.trim() }, t('setup.connect')),
        ),
        error ? h('div', { className: 'hs-error', style: { marginTop: 10 } }, error) : null,
        recent.length
          ? h(
              'div',
              { style: { marginTop: 22 } },
              h('h4', { className: 'hs-small hs-muted', style: { margin: '0 0 8px' } }, t('setup.recent')),
              recent.map((entry) =>
                h(
                  'button',
                  { key: entry.path, type: 'button', className: 'hs-menu-item', onClick: () => connect(entry.path) },
                  h(Icon, { name: 'folder', size: 15 }),
                  h('span', { className: 'hs-ellipsis' }, entry.path),
                ),
              ),
            )
          : null,
      ),
  )
}

function PanelShell(props) {
  const { api, t, chat, locale, pickDirectory, SessionProvider, renderSlot } = props
  const [boot, setBoot] = useState({ loading: true, error: '', data: null })
  const [savedNavigation] = useState(readSavedNavigation)
  const [route, setRoute] = useState(savedNavigation.route)
  const [stack, setStack] = useState(savedNavigation.stack)
  const [companionOpen, setCompanionOpen] = useState(false)
  const [settingsDialog, setSettingsDialog] = useState(null)
  const [toasts, setToasts] = useState([])
  const [scan, setScan] = useState(null)
  const [navCollapsed, setNavCollapsed] = useState(() => {
    try {
      return localStorage.getItem('hiresynapse.navCollapsed') === '1'
    } catch {
      return false
    }
  })
  const bootRef = useRef(null)
  const toggleNav = useCallback(() => {
    setNavCollapsed((previous) => {
      const next = !previous
      try {
        localStorage.setItem('hiresynapse.navCollapsed', next ? '1' : '0')
      } catch {}
      return next
    })
  }, [])
  const toast = useCallback((text, tone) => {
    const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`
    setToasts((prev) => [...prev, { id, text: String(text), tone }])
    setTimeout(() => setToasts((prev) => prev.filter((entry) => entry.id !== id)), 4200)
  }, [])
  const loadBoot = useCallback(async () => {
    setBoot((prev) => ({ ...prev, loading: !prev.data, error: '' }))
    try {
      const data = await api.call('bootstrap', {})
      bootRef.current = data
      setBoot({ loading: false, error: '', data })
      setScan(data.scan || null)
    } catch (error) {
      setBoot({ loading: false, error: String(error.message || error), data: bootRef.current })
    }
  }, [api])
  useEffect(() => {
    void loadBoot()
  }, [loadBoot])
  useEffect(() => {
    if (!boot.data || !boot.data.connected) return undefined
    const timer = setInterval(async () => {
      try {
        const value = await api.call('scan/status', {})
        setScan(value.scan || null)
        if (value.stats) setBoot((prev) => (prev.data ? { ...prev, data: { ...prev.data, stats: value.stats } } : prev))
      } catch {}
    }, 4000)
    return () => clearInterval(timer)
  }, [api, boot.data && boot.data.connected])
  useEffect(() => {
    const handler = () => setCompanionOpen(false)
    window.addEventListener('hiresynapse:close-companion', handler)
    return () => window.removeEventListener('hiresynapse:close-companion', handler)
  }, [])
  useEffect(() => {
    try {
      localStorage.setItem(NAVIGATION_STORAGE, JSON.stringify({ route, stack }))
    } catch {}
  }, [route, stack])
  const navigate = useCallback((next) => {
    if (next && next.name === 'settings') {
      setSettingsDialog({ section: next.section || 'source' })
      return
    }
    setStack((prev) => [...prev, route])
    setRoute(next)
  }, [route])
  const back = useCallback(() => {
    setStack((prev) => {
      if (prev.length === 0) {
        setRoute({ name: 'dashboard' })
        return prev
      }
      setRoute(prev[prev.length - 1])
      return prev.slice(0, -1)
    })
  }, [])
  const open = useCallback((next) => navigate(next), [navigate])
  const data = boot.data
  const connected = Boolean(data && data.connected)
  const stats = data ? data.stats : {}
  const scanChip = (() => {
    if (!scan) return null
    if (scan.scanning) return { text: t('top.scanning'), tone: 'accent' }
    if (scan.processing) {
      const progress = scan.progress || {}
      const done = progress.done || 0
      const total = Math.max(progress.total || 0, done)
      return { text: t('top.processing', { done, total }), tone: 'warn' }
    }
    return { text: scan.lastScanAt ? timeAgo(scan.lastScanAt, t) : t('top.idle'), tone: '' }
  })()
  const sidebarCounts = (data && data.settings && data.settings.sidebar && data.settings.sidebar.counts) || {}
  const showCount = (key, value) => (sidebarCounts[key] === false ? null : value)
  const navItems = [
    { name: 'dashboard', icon: 'dashboard', label: t('nav.dashboard') },
    { name: 'talent', icon: 'people', label: t('nav.talent'), count: showCount('talent', stats.talent) },
    { name: 'job', icon: 'briefcase', label: t('nav.job'), count: showCount('job', stats.job) },
    { name: 'client', icon: 'building', label: t('nav.client'), count: showCount('client', stats.client) },
    { name: 'pipelines', icon: 'flow', label: t('nav.pipeline'), count: showCount('pipelines', stats.pipeline) },
    { name: 'archive', icon: 'folder', label: t('nav.archive') },
    { name: 'tags', icon: 'tag', label: t('nav.tags') },
    { name: 'files', icon: 'file', label: t('nav.files'), count: showCount('files', stats.documents) },
  ]
  const navGroups = [
    { id: 'workbench', title: t('nav.groupWorkbench'), items: navItems.slice(0, 5) },
    { id: 'library', title: t('nav.groupLibrary'), items: navItems.slice(5, 8) },
  ]
  const utilityNavItems = navItems.slice(8)
  const activeNav = ['detail'].includes(route.name) ? route.type : ['pipeline'].includes(route.name) ? 'pipelines' : route.name === 'tagDetail' ? 'tags' : route.name
  const content = !data
    ? h('div', { className: 'hs-empty' }, boot.error ? h('div', { className: 'hs-error' }, `${t('app.error')} · ${boot.error}`) : h(Spinner, { size: 20 }), h(Btn, { size: 'small', onClick: loadBoot }, t('app.retry')))
    : !connected
      ? h(SetupWizard, { api, t, bootstrap: data, pickDirectory, onConnected: loadBoot })
      : route.name === 'dashboard'
        ? h(DashboardPage, { api, t, bootstrap: data, onNavigate: navigate, onOpen: open })
        : route.name === 'talent' || route.name === 'job' || route.name === 'client'
          ? h(EntityListPage, { key: route.name, api, t, type: route.name, rules: data.rules, views: data.views, onOpen: open, onChanged: loadBoot })
          : route.name === 'pipelines'
            ? h(PipelinesPage, { api, t, rules: data.rules, onOpen: open, onChanged: loadBoot })
            : route.name === 'archive'
              ? h(ArchivePage, { api, t, onOpen: open, onChanged: loadBoot })
            : route.name === 'tags'
              ? h(TagsPage, { api, t, bootstrap: data, onChanged: loadBoot, onOpen: open })
              : route.name === 'tagDetail'
                ? h(TagDetailPage, { key: `tag:${route.tagId}`, api, t, rules: data.rules, route, onBack: back, onOpen: open, onChanged: loadBoot })
              : route.name === 'files'
                ? h(FilesPage, { api, t, onOpen: open })
                : route.name === 'recycle'
                  ? h(RecyclePage, { api, t, onChanged: loadBoot })
                  : route.name === 'queue'
                    ? h(QueuePage, { api, t, rules: data.rules, onNavigate: navigate, focusId: route.focusId || '' })
                    : route.name === 'logs'
                    ? h(LogsPage, { api, t })
                    : route.name === 'detail' && route.type === 'talent'
                      ? h(TalentDetail, { key: `talent:${route.id}`, api, t, rules: data.rules, bootstrap: data, route, onBack: back, onOpen: open, onChanged: loadBoot, companionOpen, onNavigate: navigate })
                      : route.name === 'detail' && route.type === 'job'
                        ? h(JobDetail, { key: `job:${route.id}`, api, t, rules: data.rules, settings: data.settings, route, onBack: back, onOpen: open, onChanged: loadBoot, companionOpen })
                        : route.name === 'detail' && route.type === 'client'
                          ? h(CompanyDetail, { key: `client:${route.id}`, api, t, rules: data.rules, settings: data.settings, route, onBack: back, onOpen: open, onChanged: loadBoot, companionOpen })
                          : route.name === 'pipeline'
                            ? h(PipelineDetail, { key: `pipeline:${route.id}`, api, t, rules: data.rules, settings: data.settings, route, onBack: back, onOpen: open, onChanged: loadBoot, companionOpen })
                            : null
  return h(
    ToastContext.Provider,
    { value: toast },
    h(
      'div',
      { className: 'hs-root' },
      h(
        'div',
        { className: 'hs-topbar' },
        h('div', { className: 'hs-topbar-gutter' }),
        h('span', { className: 'hs-spacer' }),
        h(GenerationIndicator, { t }),
        connected && scanChip ? h(Chip, { tone: scanChip.tone || undefined, title: t('top.scanNow') }, h(Icon, { name: 'clock', size: 12 }), scanChip.text) : null,
        connected ? h(IconBtn, { name: 'refresh', label: t('top.scanNow'), onClick: async () => { try { await api.call('scan/now', {}) } catch (error) { toast(String(error.message || error), 'error') } } }) : null,
        connected ? h(RemindersBell, { api, t, onOpen: open }) : null,
        connected ? h(IconBtn, { name: 'agent', size: 18, className: 'hs-ai-entry', label: t('top.ai'), active: companionOpen, onClick: () => setCompanionOpen((prev) => !prev) }) : null,
        connected ? h(IconBtn, { name: 'settings', label: t('nav.settings'), onClick: () => navigate({ name: 'settings' }) }) : null,
      ),
      h(
        'div',
        { className: 'hs-body' },
        connected
          ? h(
              'nav',
              { className: cls('hs-nav', navCollapsed && 'is-collapsed'), 'aria-label': '主导航' },
              h(
                'div',
                { className: 'hs-nav-head' },
                h(Logo, { size: 22 }),
                h('span', { className: 'hs-nav-brand' }, t('app.title')),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'hs-nav-toggle',
                    onClick: toggleNav,
                    title: navCollapsed ? t('nav.expand') : t('nav.collapse'),
                    'aria-label': navCollapsed ? t('nav.expand') : t('nav.collapse'),
                  },
                  h(Icon, { name: 'panelLeft', size: 16 }),
                ),
              ),
              navGroups.map((group) =>
                h(
                  'div',
                  { key: group.id, className: 'hs-nav-group' },
                  h('div', { className: 'hs-nav-group-title' }, group.title),
                  group.items.map((item) =>
                    h(
                      'button',
                      { key: item.name, type: 'button', className: cls('hs-nav-item', activeNav === item.name && 'is-active'), onClick: () => navigate({ name: item.name }) },
                      h(Icon, { name: item.icon, size: 17 }),
                      h('span', { className: 'label' }, item.label),
                      item.count ? h('span', { className: 'hs-count' }, item.count) : null,
                    ),
                  ),
                ),
              ),
              utilityNavItems.length
                ? h('div', { className: 'hs-nav-utility', role: 'group', 'aria-label': '系统入口' },
                    utilityNavItems.map((item) =>
                      h('button', {
                        key: item.name, type: 'button',
                        className: cls('hs-nav-utility-item', activeNav === item.name && 'is-active'),
                        title: item.label, 'aria-label': item.label,
                        onClick: () => navigate({ name: item.name }),
                      },
                        h(Icon, { name: item.icon, size: 17 }),
                        item.count ? h('span', { className: 'hs-nav-utility-count' }, item.count) : null,
                      ),
                    ),
                  )
                : null,
            )
          : null,
        h('div', { className: 'hs-main' }, h('div', { className: 'hs-content' }, content)),
        companionOpen && connected
          ? h(Companion, { api, t, chat, SessionProvider, renderSlot, route })
          : null,
      ),
      h(Toasts, { toasts }),
      settingsDialog && connected && data
        ? h(SettingsDialog, {
            api,
            t,
            bootstrap: data,
            onChanged: loadBoot,
            pickDirectory,
            initialSection: settingsDialog.section,
            onClose: () => setSettingsDialog(null),
          })
        : null,
    ),
  )
}

function createPickDirectory(ctx) {
  const workspace = (() => {
    try {
      return ctx.get && ctx.get('uiWorkspace')
    } catch {
      return null
    }
  })()
  return async () => {
    if (!workspace || typeof workspace.pickDirectory !== 'function') {
      throw new Error('当前环境没有文件夹选择器，请手动输入绝对路径')
    }
    return workspace.pickDirectory()
  }
}

function apply(ctx) {
  let translate = makeTranslator(null)
  let locale = null
  try {
    locale = (ctx.get && ctx.get('locale')) || ctx.locale || null
  } catch {
    locale = null
  }
  if (locale && typeof locale.register === 'function') {
    ctx.effect(() => {
      let disposeLocale = null
      try {
        disposeLocale = locale.register(NS, { zh: TEXT.zh, en: TEXT.en })
        translate = makeTranslator(locale.bind(NS))
      } catch (error) {
        console.warn('[hiresynapse] locale registration skipped', error)
        translate = makeTranslator(null)
      }
      return () => {
        if (typeof disposeLocale === 'function') {
          try {
            disposeLocale()
          } catch {}
        }
        translate = makeTranslator(null)
      }
    }, 'hiresynapse: locale')
  }
  const api = createApi(ctx)
  const chat = createChatBridge(ctx)
  const pickDirectory = createPickDirectory(ctx)
  ctx.effect(() => {
    ensureStyle()
    const offSidebar = ctx.slots.inject('sidebar.panellist', () =>
      ctx.slots.register({ name: 'sidebar.panellist', id: PANEL_ID, order: 30, label: () => translate('panel.title') }, SidebarIcon),
    )
    const offMain = ctx.slots.inject('main', () =>
      ctx.slots.register(
        {
          name: 'main',
          key: PANEL_ID,
          children: { 'hiresynapse.chat': { kind: 'single', scope: 'session' } },
          inject: () => ({ api, t: translate, locale, chat, pickDirectory }),
        },
        PanelShell,
      ),
    )
    const offChat = ctx.slots.inject('hiresynapse.chat', () => ctx.slots.register({ name: 'hiresynapse.chat' }, NativeConversation))
    const offInputDock = ctx.slots.inject('conversation.input.dock', () =>
      ctx.slots.register({ name: 'conversation.input.dock', id: 'hiresynapse-context', order: 40 }, CompanionInputDock),
    )
    return () => {
      offInputDock()
      offChat()
      offMain()
      offSidebar()
      removeStyle()
      chat.dispose()
    }
  }, 'hiresynapse.slots')
}

    return { inject: ['slots', 'connection'], apply }
  },
})
