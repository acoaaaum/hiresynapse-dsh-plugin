# HireSynapse

AI 猎头工作台，作为 DeepSeek Harness 的本地插件运行。连接一个本地文件夹，文档会被自动识别为人才、职位、客户与流程记录，原件按规则归档分发，并在工作台里保留可打开、可定位的链接。

## 结构

```
index.js            Host 入口：Config、服务、HTTP 桥、Agent 工具、伴读上下文
client.src/         浏览器端的源码分节（文案/样式/组件）
scripts/            build-client.mjs：把 client.src 合成 client.js
client.js           生成后的单文件浏览器 bundle（不要手改）
lib/                Host 实现：存储、扫描、抽取、AI、字典、实体、流程、归档分发
locale/             插件显示名与描述（en / zh）
docs/DETAIL.md      插件详情页文档
icon.svg            插件图标
test/               node --test 单元测试
```

## 数据存放

- `<数据源>/.hiresynapse/workspace.db`：工作台数据库（文档、记录、流程、备注、字典、文件位置）。
- `<数据源>/.hiresynapse/workspace.json`：数据源元数据。
- `$DSH_HOME/data/hiresynapse/rules.json`、`settings.json`：全局规则与插件设置。
- 数据源里的用户文件默认只会被归档移动/复制到配置的分类目录，常规归档不会删除原件；回收站清空、过期清理和分发副本清理等明确操作会删除相应文件，每次移动/复制都有记录，可在「文件」页撤销。

## 开发

```sh
node scripts/build-client.mjs        # 生成 client.js
node --check index.js && node --check client.js
node --test test/*.test.mjs
```

浏览器端以 `client.src/` 分节维护，构建脚本只做拼接与模块包装，不引入外部构建工具。
Host 端只使用 Node 内置能力与 Harness 提供的服务，没有第三方依赖。

## 安装

用 DSH 插件管理器安装本目录，或 `dsh plugin --profile <profile> install <本目录>`。
安装后在 Harness 侧栏点开 HireSynapse，选择一个数据源文件夹即可开始。
