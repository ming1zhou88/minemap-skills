---
name: minemap-quick-start
description: MineMap 4.0 新手快速上手与完整源码生成。用户第一次接入、快速起图、要可运行源码或最小示例，以及入门点标记、控件、相机飞行、栅格、聚合、3D Tiles、地形时使用；直接返回完整代码。
metadata:
    minemap-version: 4.28.3
---

# MineMap 4.0 快速上手源码

## 交付方式

用户说“快速上手”“第一次用”“给我最简单能跑的代码”时，默认读取 [第一张地图](references/01-first-map.md)，直接给用户完整单文件源码和运行步骤。用户有明确场景时选择下面对应参考。不要用官网链接、示例目录或让用户自己去找代码代替源码交付。

每份参考都包含完整 HTML 源码：4.0 SDK/CSS、全屏容器、显式配置、Map 初始化、load 后业务逻辑和销毁。不依赖其他示例的 map、style、pointCollection 或网站 @demo 别名。回答时按用户目标裁剪并保留可运行依赖；已有 Vue/React 工程则按其框架整合，生命周期详见 [框架接入](../minemap-framework-lifecycle/SKILL.md)。

首次交付源码时同时阅读 [key 使用与限额说明](../minemap-key-and-service-access/SKILL.md)，明确说明示例试用 key 调用量有限、超量会返回 401，并提供官网或技术人员申请方式。

首次回答说明：可先使用示例中的试用 key，正式项目替换为自己的 key，保存为 index.html，经本地静态 HTTP 服务打开（已有服务就复用）；需公网访问官方 SDK。仅模型例子需换项目数据时再说明 tileset URL。无需用户预先部署整个引擎仓库。

## 选择源码

-   [第一张地图](references/01-first-map.md)：出现背景与导航控件，可拖动和缩放；空底图不显示道路或影像，这是本例预期。
-   [点标记与信息窗体](references/02-marker-popup.md)：出现可拖动的点标记；点击标记可切换信息窗体。
-   [添加和删除比例尺](references/03-controls.md)：左下角显示比例尺，点击按钮隐藏，再点恢复。
-   [相机飞行](references/04-camera-flight.md)：点击按钮后相机平滑飞向标记，观察位置、倾角和朝向变化。
-   [加载影像栅格](references/05-raster.md)：有相应服务权限时显示影像，拖动和缩放会请求不同层级的瓦片。
-   [GeoJSON 点聚合](references/06-clustering.md)：青绿色大圆代表聚合，橙色小圆代表单点；点击聚合点放大展开。数据由代码内生成，不依赖外部 GeoJSON。
-   [加载 3D Tiles](references/07-3d-tiles.md)：等待外部模型加载后相机飞向倾斜摄影。该演示数据需网络可达；用于项目时替换为自己的 tileset.json。
-   [加载地形并切换显示](references/08-terrain.md)：等待影像和 DEM 加载后，点击按钮对比地形起伏与无地形模式。需要影像和地形服务权限。

## 资源边界

-   SDK 明确使用 /minemapapi/v4/latest/，本技能 API 核对基线为 4.28.3。
-   minemap-CDN 是官方 4.0 仍使用的共享辅助资源目录，不凭空拼接 /v4/minemap-CDN。
-   点标记、控件、飞行、聚合例子使用空底图和内联数据，避免要求新手先准备影像或业务数据；需要底图时合并栅格例子。
-   示例使用本项目提供的试用 key；用户已有自己的 key 时优先使用。不要复制其他官网匿名预览凭证或仓库演示密钥。服务地址按用户公有云/私有化环境调整。
-   高级参数、性能与语义问题继续读对应专题；快速上手入口只提供起步代码。
