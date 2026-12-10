# scripts

`verify-pack.cjs` 是随包发布的零依赖校验脚本，检查 bundle 清单、patch、技能数量、frontmatter 和相对链接。

技能正文的生成脚本（`sync-skills.cjs` / `validate-skills.cjs` / `inspect-skills.cjs`）属于上游 MineMap 引擎仓的 `minemap-skills/scripts/`，依赖引擎源码，不在本分发包内运行。
