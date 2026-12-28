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
