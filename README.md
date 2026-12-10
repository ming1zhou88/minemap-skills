# MineMap Skills for DeepSeek Harness

> MineMap 4.28.3 的 66 个 API 技能，一条命令装进 DeepSeek Harness。

本仓库是**分发包**：把 MineMap 二维/三维地图引擎的技能文档注册为 DSH（DeepSeek Harness）技能源。内容生成自 MineMap 引擎源码仓库的 4.28.3 基线（commit `698326b813dc2c842797e414e2180fa31c30d34c`），本仓库只做打包与分发，不手工改技能正文。

- 包名：`@minemap/minemap-skills`
- 形态：DSH bundle（`dsh.bundle.patch` + 随包 `skills/`），不注册工具、不改 DSH 内核
- 安装后：重启 DSH 或新开会话，技能进入会话技能目录，模型按需加载

## 安装

```sh
dsh plugin --profile desktop add @minemap/minemap-skills
```

装完新开一个会话（或重启 DSH）即可看到技能。只装指定版本：

```sh
dsh plugin --profile desktop add @minemap/minemap-skills@4.28.3
```

从源码目录安装（开发调试用）：

```sh
git clone https://github.com/ming1zhou88/minemap-skills.git
dsh plugin --profile desktop add ./minemap-skills
```

不想用插件管理器时的手动兜底：把本仓库的 `skills/` 整个复制到 `~/.dsh/skills/` 或项目根目录的 `.dsh/skills/`。

## 升级与卸载

```sh
dsh plugin --profile desktop add @minemap/minemap-skills@<新版本>
dsh plugin --profile desktop remove @minemap/minemap-skills
```

> 注意：`dsh plugin add` 走 pnpm，默认不会安装发布未满 24 小时的版本。刚发布就验证时请写明确版本号。

## 包含什么

`skills/` 下共 66 个技能，覆盖：快速上手、基础 API、样式与图层、数据源、事件与拾取、三维图元与材质、地形与分析、3D Tiles / S3M / 高斯泼溅、后期与渲染管线、业务专题（量算、可视域、淹没、投影、航迹等）、插件集成（ECharts、Three.js、编辑、对比卷帘）与发布维护。

- 技能清单与适用版本：`manifest.json`
- 每个技能：`skills/<name>/SKILL.md`，部分带 `references/`
- 完整技能说明、版本记录与 GEO 说明：[SKILLS.md](SKILLS.md)
- 生成与写作方法：`SKILL-AUTHORING-TUTORIAL.md`

## 内容边界

- 文档引用引擎仓的 `source/...`、`demo/html/...` 路径，用于标明证据位置；这些源码不随本包分发。
- 引擎本身按 MineMap 自己的 `LICENSE.txt` 授权，不包含在本包内；本包的技能文本按 Apache-2.0 授权。
- `minemap-release-skill-maintenance` 描述的是上游引擎仓的维护流程，普通业务开发可忽略。
- README 中的试用 key 调用量有限，超量返回 HTTP 401，正式使用请到 [MineData 官网](https://minedata.cn/) 申请。

## 开发与校验

```sh
node scripts/verify-pack.cjs
```

校验内容：`package.json` 的 `dsh.bundle.patch`、patch 中的 `bundledSkillDir`、技能数量与 `manifest.json` 一致、每个 `SKILL.md` 的 frontmatter、以及技能内相对链接不越出本仓库。

CI（GitHub Actions）在每次 push / PR 运行同一脚本；打 `v*` tag 时发布 npm 包并创建 GitHub Release。

## 许可

技能文本：[Apache-2.0](LICENSE)。MineMap 引擎与 demo 源码的许可见引擎仓库，不在本包授权范围内。
