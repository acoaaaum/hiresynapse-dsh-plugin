# Contributing to HireSynapse

感谢你愿意改进 HireSynapse。项目优先保证 **候选人和招聘数据安全**、**翻译与规则不误伤**，以及 **升级后旧数据仍可恢复**，然后再考虑界面优化和性能。

## 开始之前

- 不要提交真实候选人、客户、职位、联系方式或简历。Issue、PR、测试夹具和截图都必须使用合成数据或完全脱敏的数据。
- 不要在 Issue 或 PR 中粘贴 API key、登录 token、个人访问令牌或包含凭据的日志。
- 涉及安全漏洞时，请按 [SECURITY.md](SECURITY.md) 私下报告，不要开公开 Issue。
- 先搜索已有 Issue / PR，避免重复。

## 开发环境

```bash
npm run check
```

这条命令会重新构建 `client.js`、对 Host 和 bundle 做语法检查，并运行全部 `node --test` 测试。测试和构建不依赖第三方 npm 包。

浏览器端源码位于 `client.src/`，`client.js` 是生成文件，**不要手改**。修改前端后请重新运行：

```bash
node scripts/build-client.mjs
```

## 提交改动

1. 从 `main` 新建分支，例如 `fix/import-analysis` 或 `feat/quick-skill-modal`。
2. 保持改动聚焦。格式和风格尽量与邻近代码一致。
3. 修复 bug 时添加最小回归测试；涉及数据迁移、扫描、合并、归档、回收站、文件系统或设置的改动必须有测试或明确的不可自动测试说明。
4. 运行 `npm run check`。
5. 提交 PR，说明问题、修改内容、验证方法和数据影响。

## 数据迁移与兼容性

- 修改规则结构、设置结构或数据库结构时必须保留旧数据；优先做版本化的无损迁移。
- 不要无条件删除规则、记录、公司档案、字典、回收站快照或用户文件。
- 所有文件路径都来自可能不可信的数据源；新增文件读写、移动或删除前必须先校验路径在数据源根目录内，并考虑符号链接。
- 不要静默丢弃损坏文件里的配置，也不要让迁移在备份失败时继续破坏数据。
- 字段 ID、阶段 ID、流程 ID 等已落库的标识创建后不应直接改名；需要改时要做事务迁移。

## 版本与发布

当前人读版本号位于 `package.json` 与 `lib/service.js`。修改版本请使用：

```bash
node scripts/set-version.mjs 0.4.0
```

该脚本会同步两处版本号并重新构建 `client.js`。正式发布时：

1. 更新 [CHANGELOG.md](CHANGELOG.md)；
2. 运行 `npm run check`；
3. 提交并打注释 tag，如 `git tag -a v0.4.0 -m "HireSynapse v0.4.0"`；
4. 创建 GitHub Release；
5. 只在发布后的稳定版本上更新生产安装。

## DSH 兼容性

`package.json` 的 peerDependencies 描述了测试过的 DeepSeek Harness API 范围。不要在没有实际安装和验证的新 DSH 版本上直接放宽范围。升级后至少验证：安装、启动、连接数据源、扫描、解析、设置保存与加载、备注、归档和导入。

## 许可证

提交贡献即表示你同意将贡献以本项目的 [MIT License](LICENSE) 发布，并确认你有权这样提交。
