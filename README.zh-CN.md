# Modelify Studio

**面向电商场景的开源 AI 时尚摄影工作室。**

Modelify Studio 计划提供一个可独立部署的工作空间，通过可配置的 AI 图片生成服务，将服装商品图转化为模特展示图。

> **项目状态：早期开发。** 本仓库正在从空仓库重建。当前优先建立项目基础和可靠的端到端图片生成链路。文档中的路线图是计划，不代表功能已经实现。

## 项目目标

- 通过 Docker Compose 独立部署，不依赖 Modelify.fit。
- 由部署者配置自己的 AI Provider 凭证。
- 上传、管理原始服装图片和生成图片。
- 通过服务端 Provider Adapter 调用 AI 图片生成服务。
- 管理异步生成任务，并支持故障恢复。
- 保护用户数据和 Provider 密钥。

## 计划功能

- **Generation Studio：** 上传服装、选择模特、设置生成参数并查看结果。
- **Provider 集成：** 通过统一适配层接入成熟图片生成服务，首批评估 OpenAI 和 Google Gemini。
- **后台任务：** 任务排队、状态跟踪、重试和幂等处理。
- **Workspace：** 生成历史、图片管理、收藏和下载。
- **Inspection：** 对比原始服装与生成结果。
- **自部署：** 提供 Docker 部署和运维文档。

## 技术方向

计划采用 TypeScript、Next.js、独立 Worker、PostgreSQL、Redis/BullMQ 和 S3 兼容对象存储。AI 服务通过 Provider Adapter 隔离，避免界面和任务系统绑定单一厂商。

- [项目路线图](docs/ROADMAP.md)
- [架构设计](docs/ARCHITECTURE.md)
- [开发说明](docs/DEVELOPMENT.md)
- [贡献指南](CONTRIBUTING.md)
- [安全策略](SECURITY.md)

仓库已提交 pnpm 锁文件。使用 Node.js 24，执行 `pnpm install --frozen-lockfile` 和 `pnpm dev` 可启动网页框架。数据库、队列处理和生成功能仍在开发中。

## 许可证

采用 [Apache License 2.0](LICENSE)。

## 与 Modelify 的关系

Modelify Studio 是独立开源项目。它可以介绍相关商业产品 [Modelify](https://modelify.fit)，但核心功能不应依赖 Modelify 账号或托管服务。
