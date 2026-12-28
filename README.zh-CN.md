# Modelify Studio

**面向 AI 时尚摄影与电商视觉创作的开源资源、工具和实用案例。**

Modelify Studio 是围绕 [Modelify](https://modelify.fit/?utm_source=github&utm_medium=opensource&utm_campaign=modelify_studio&utm_content=readme_zh) 建立的开源增长与开发者资源项目。我们通过可复用资源、实用教程、轻量工具和真实案例，帮助开发者、设计师和电商团队探索 AI 时尚摄影。

> **重要说明：** Modelify.fit 才是核心产品。Modelify Studio 不是第二套 AI 生图 SaaS，也不会重新开发 Modelify 已有的在线生图引擎、模特库、任务基础设施或付费产品功能。

[English](README.md) · [资源与文档](docs/) · [v0.2.0 发布说明](docs/releases/v0.2.0.md) · [项目路线图](docs/ROADMAP.md) · [增长策略](docs/GROWTH-STRATEGY.md) · [贡献指南](CONTRIBUTING.md)

## 先看案例：服装图像案例与保真质检

### 1. 驼色双排扣羊毛大衣（Modelify.fit 实测案例）

| 挂拍参考图 | Modelify.fit 模特上身成图 |
| :---: | :---: |
| <img src="examples/camel-wool-coat/garment-hanger.jpg" width="230" alt="黑色衣架上的驼色双排扣羊毛大衣挂拍参考图" /> | <img src="examples/camel-wool-coat/on-model-output.jpg" width="230" alt="男模特在现代采光影棚中穿着驼色双排扣羊毛大衣" /> |

宽戗驳领、6 粒（3×2）双排扣排布、胸前嵌线袋、下摆翻盖口袋与羊毛肌理均清晰保留；验收时需留意扣位紧度与内搭色系，若用于亚马逊纯白主图则应改选纯白影棚背景。

**[查看驼色大衣完整质检报告](examples/camel-wool-coat/README.md)** · **[在并排质检器中打开](https://pixmori.github.io/Modelify-Studio/inspector.html?case=coat)** · **[在 Modelify 试用外套上身方案](https://modelify.fit/solutions/outerwear-coat-on-model-generator?utm_source=github&utm_medium=opensource&utm_campaign=modelify_studio&utm_content=readme_zh_camel_coat)**

### 2. 酒红色缎面荡领吊带长裙（Modelify.fit 实测案例）

| 挂拍参考图 | Modelify.fit 模特上身成图 |
| :---: | :---: |
| <img src="examples/burgundy-satin-dress/garment-hanger.jpg" width="230" alt="黑色衣架上的酒红色缎面荡领吊带长裙" /> | <img src="examples/burgundy-satin-dress/on-model-output.jpg" width="230" alt="女模特在画廊走廊穿着酒红色缎面吊带长裙" /> |

缎面高光质感、胸前荡领褶皱与斜裁裙摆保留自然；需留意模特长发遮挡了单侧细肩带，且行走姿态下臀部更贴合，上架前应核对肩带对称性与版型余量。

**[查看缎面长裙质检报告](examples/burgundy-satin-dress/README.md)** · **[在并排质检器中打开](https://pixmori.github.io/Modelify-Studio/inspector.html?case=dress)** · **[通用上架验收清单](docs/GARMENT_QA_CHECKLIST.md)**

### 3. 条纹 T 恤平铺初稿（合成插画教学示例）

| 合成平铺参考图 | AI 生成的上身初稿 |
| :---: | :---: |
| <img src="examples/striped-tee-catalog/garment-reference.png" width="230" alt="深蓝底、三条橙色横纹和 M7 胸标的 T 恤平铺示意图" /> | <img src="examples/striped-tee-catalog/on-model-draft.jpg" width="230" alt="AI 模特身穿带有三条橙色横纹和 M7 胸标的深蓝 T 恤" /> |

三条纹和 M7 胸标保留了，但横纹偏宽、颜色偏深，袖子也更贴。适合作为商品图初稿，不代表准确还原实物版型。

**[获取原图、可复制提示词和质检清单](examples/striped-tee-catalog/README.md)** · [查看 4 套提示词](prompts/README.md)

### 4. 蓝色条纹衬衫（合成摄影质检示例）

| 合成服装参考图 | 合成模特上身照片 |
| :---: | :---: |
| <img src="examples/blue-striped-shirt/garment-reference.webp" width="230" alt="AI 生成的浅蓝色竖条纹衬衫平铺摄影参考图" /> | <img src="examples/blue-striped-shirt/on-model-output.webp" width="230" alt="AI 生成的模特穿着浅蓝色竖条纹衬衫的合成商品摄影图" /> |

用于练习领尖、纽扣数量、双胸袋、条纹间距和袖口检查。图片为 AI 生成的摄影风格教学素材，不是真实 SKU 照片、客户案例或 Modelify.fit 生成结果。

**[查看衬衫质检案例](examples/blue-striped-shirt/README.md)** · **[在质检器中打开](https://pixmori.github.io/Modelify-Studio/inspector.html?case=shirt)**

### 5. 燕麦色麻花针织衫（合成摄影质检示例）

| 合成服装参考图 | 合成模特上身照片 |
| :---: | :---: |
| <img src="examples/oatmeal-cable-knit/garment-reference.webp" width="230" alt="AI 生成的燕麦色麻花针织衫平铺摄影参考图" /> | <img src="examples/oatmeal-cable-knit/on-model-output.webp" width="230" alt="AI 生成的模特穿着燕麦色麻花针织衫的合成商品摄影图" /> |

用于练习麻花纹理结构、领口袖口下摆罗纹、袖型宽度，以及生成图像无法准确判断真实纱线成分、纤维质感和手感的局限。

**[查看针织衫质检案例](examples/oatmeal-cable-knit/README.md)** · **[在质检器中打开](https://pixmori.github.io/Modelify-Studio/inspector.html?case=knitwear)**

## 开源质检工具（浏览器、CLI 与 MCP）

以下工具均在本地运行，**无需任何 API Key**：

- **在线服装保真并排质检器** — **[直接在浏览器打开](https://pixmori.github.io/Modelify-Studio/inspector.html)**，拖入原图与 AI 成图即可 1×–4× 同步缩放对比、左右滑块切换并填写 6 项上架验收清单。
- **`garment-check` CLI**（[使用文档](tools/garment-check/README.md)）— 本地批量检测 PNG/JPEG 服装图的分辨率、文件体积、长宽比、亚马逊纯白底边界占比与主体占幅（支持 `ai-input` / `shopify` / `amazon` 预设）：

  ```bash
  pnpm install
  pnpm --filter @modelify-studio/garment-check build
  node tools/garment-check/dist/cli.js --preset amazon path/to/garment.jpg
  # 批量检查并导出结构化 JSON 报告
  node tools/garment-check/dist/cli.js --preset amazon --report reports/amazon-batch.json path/to/images
  ```

  报告包含 schema 版本、生成时间、预设、通过/失败/警告汇总，以及每张图片的规则明细。`--json` 仍保持原有 stdout JSON 数组格式；与 `--report` 同时使用时，两种输出都会保留。

- **Fashion MCP Toolkit**（[配置与工具说明](docs/FASHION_MCP.md)）— 将 `tools/garment-check/dist/mcp.js` 通过 stdio 接入 Claude、Cursor 或 Codex。提供 `check_garment_images`、`get_garment_qa_rules` 和 `generate_fashion_prompt` 三个工具，用于本地零密钥图片质检、规范查询和结构化摄影提示词生成。如需在本地质检后对接云端生图，可参考 [Modelify Agent API v1（OAuth 2.1 PKCE）接入指南](docs/FASHION_MCP.md#connecting-to-modelify-agent-api-v1-remote-generation)。

## 这里有什么？

- **时尚摄影资源：** 面向服装和电商视觉的实用指南、参考素材和质量检查清单。
- **Prompt 提示词集合：** 按时尚摄影和商品摄影场景整理的可复用提示词示例。
- **轻量开发工具：** 图片预处理、质量检查等辅助工具，不重复建设 Modelify 的生图引擎。
- **应用案例与工作流：** 电商场景的实践示例，包括在能力真实可用时提供 Shopify 相关示例。
- **效果展示：** 通过前后对比案例解释 AI 时尚摄影的使用场景和效果。

内容会逐步增加。只有当资源文件和使用说明实际提交后，才会标记为可用。

## 体验 Modelify

希望无需自己搭建生图系统，就能把服装图片转化为专业 AI 模特展示图？

**[访问 Modelify](https://modelify.fit/?utm_source=github&utm_medium=opensource&utm_campaign=modelify_studio&utm_content=readme_zh)**，了解产品能力并开始创作。

Modelify 是商业产品；Modelify Studio 提供有实际价值的开源资源和案例，帮助用户发现、理解并使用 Modelify。

## 项目边界

Modelify Studio 刻意不重复开发：

- 独立 AI 图片生成引擎或 Provider 编排平台。
- Modelify 的托管生图后端、任务队列、用户系统和付费工作空间。
- 独立订阅、积分或计费系统。
- 与 Modelify 竞争的自托管产品克隆。

如果 Modelify 提供了真实、公开可用的 API 或集成能力，本仓库可以提供对应示例。所有示例必须基于已公开且可验证的接口，不虚构 API 地址或 SDK。

## 仓库结构

| 目录 | 内容 |
| --- | --- |
| docs/ | 教程、应用案例和项目文档 |
| prompts/ | 时尚摄影和电商摄影提示词资源 |
| tools/ | 轻量图片预处理和质量检查工具 |
| examples/ | 实际使用案例和集成示例 |
| assets/ | 参考图片和效果展示素材 |

部分目录会逐步完善，请查看各目录中的 README 了解当前可用内容。

## 参与贡献

欢迎完善教程、提交高质量提示词、分享可复现案例、改进轻量工具和反馈问题。请阅读 [贡献指南](CONTRIBUTING.md)。

## 项目链接

- **官方网站：** [Modelify](https://modelify.fit/?utm_source=github&utm_medium=opensource&utm_campaign=modelify_studio&utm_content=readme_zh)
- **GitHub：** https://github.com/Pixmori/Modelify-Studio
- **路线图：** [docs/ROADMAP.md](docs/ROADMAP.md)
- **增长策略：** [docs/GROWTH-STRATEGY.md](docs/GROWTH-STRATEGY.md)
- **项目定位：** [docs/PRODUCT.md](docs/PRODUCT.md)

## 许可证

Apache License 2.0，详见 [LICENSE](LICENSE)。
