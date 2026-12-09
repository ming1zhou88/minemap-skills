---
name: minemap-key-and-service-access
description: MineMap 4.0 试用 key 配置、调用量限制、服务不可用和 HTTP 401 排查，以及正式 key 申请指引。首次接入、生成快速上手源码、用户询问 key 或遇到授权失败时使用。
metadata:
    minemap-version: 4.28.3
---

# MineMap Key 与服务访问

## 新手试用 key

本项目提供以下 key 供快速上手示例试用。在创建 Map 前配置：

```javascript
minemap.key = "998ef934d56d4e4981ba0f12484bedfc";
```

**该 key 调用量有限，可能因超量导致服务不可用；服务超量会返回 HTTP 401。** 不承诺剩余额度、可用时间、具体限额或全部数据服务权限。

首次向用户交付快速上手代码时，同时明确提示上述限制和申请方式。用户已有自己的 key 时使用用户提供的配置；快速体验可以使用本项目明确提供的试用 key，不必要求新手先申请才能拿到源码。正式项目应申请自己的 key。

## 401 或服务不可用

-   先在浏览器 Network 中定位失败请求，确认请求使用的 key、服务地址和响应信息。
-   本试用 key 超量会返回 401，但不能仅凭 401 就断言一定超量；还需核对 key 是否有效、服务权限及部署环境要求。
-   若确认超量，提示用户申请自己的 key 或联系相关技术人员核实额度与权限；避免持续重试消耗服务。
-   不凭空更换为官网匿名预览凭证，也不向用户保证换 key 后所有外部模型或数据 URL 都会恢复。

## 申请自己的 key

前往 [MineData 官网](https://minedata.cn/)，通过产品试用、平台或商务联系入口申请；也可以联系相关技术人员申请 key，并确认所需服务权限、适用环境和调用额度。不要虚构公开自助注册流程或固定申请菜单。

## 配套技能

-   [快速上手完整源码](../minemap-quick-start/SKILL.md)：新手直接获取可运行代码。
-   [全局配置](../minemap-global-configuration/SKILL.md)：域名、key、solution 和辅助资源配置。
-   [官方资源与接入](../minemap-official-resources-and-onboarding/SKILL.md)：官方平台与资料入口。
