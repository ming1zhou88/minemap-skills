# 添加和删除比例尺

适用：新手需要添加和删除比例尺的完整可复制源码。

## 运行与预期

示例已配置试用 key，可将下面完整源码保存为 index.html，通过本地静态 HTTP 服务打开（例如已安装 Python 时运行 python -m http.server 8080，然后打开 http://localhost:8080/）。左下角显示比例尺，点击按钮隐藏，再点恢复。

**试用限制：该 key 调用量有限，超量会返回 HTTP 401，服务可能不可用。正式使用或额度不足时，请前往 [MineData 官网](https://minedata.cn/) 或联系相关技术人员申请自己的 key。** 详见 [key 使用说明](../../minemap-key-and-service-access/SKILL.md)。

## 完整源码

```html
<!DOCTYPE html>
<html lang="zh-CN">
	<head>
		<meta charset="utf-8" />
		<meta name="viewport" content="width=device-width,initial-scale=1" />
		<title>MineMap 4.0 · 添加和删除比例尺</title>
		<link rel="stylesheet" href="https://minedata.cn/minemapapi/v4/latest/minemap.css" />
		<style>
			html,
			body,
			#map {
				width: 100%;
				height: 100%;
				margin: 0;
			}
			#panel {
				position: absolute;
				top: 12px;
				left: 12px;
				z-index: 2;
				background: white;
				padding: 12px;
				font: 14px sans-serif;
			}
		</style>
	</head>
	<body>
		<div id="map"></div>
		<div id="panel"><span id="status">地图加载中</span> <button id="action" hidden>操作</button></div>
		<script src="https://minedata.cn/minemapapi/v4/latest/minemap.js"></script>
		<script>
			// 试用 key 调用量有限，超量会返回 401、服务可能不可用。
			// 正式使用请到 https://minedata.cn/ 或联系相关技术人员申请自己的 key。
			// 影像、DEM 和模型服务权限由部署环境决定。
			minemap.domainUrl = "https://minedata.cn";
			minemap.serverDomainUrl = "https://ol-data.minedata.cn";
			minemap.serviceUrl = "https://service.minedata.cn/service";
			minemap.spriteUrl = "https://minemap.minedata.cn/minemapapi/v4.0.0/sprite/sprite";
			minemap.key = "998ef934d56d4e4981ba0f12484bedfc";
			window.minemapCDN = "https://minedata.cn/minemapapi/minemap-CDN";
			const status = document.getElementById("status");
			const button = document.getElementById("action");
			const map = new minemap.Map({
				container: "map",
				style: {
					version: 8,
					sources: {},
					layers: [{ id: "background", type: "background", paint: { "background-color": "#19334b" } }]
				},
				center: [116.39, 39.9],
				zoom: 12,
				pitch: 0,
				bearing: 0,
				minZoom: 1,
				maxZoom: 22,
				projection: "MERCATOR"
			});
			map.on("error", () => {
				status.textContent = "资源加载异常，请检查控制台、key、网络和服务权限";
			});
			map.on("load", () => {
				status.textContent = "地图已就绪";
				const scale = new minemap.Scale();
				map.addControl(scale, "bottom-left");
				let visible = true;
				button.textContent = "切换比例尺";
				button.onclick = () => {
					if (visible) map.removeControl(scale);
					else map.addControl(scale, "bottom-left");
					visible = !visible;
				};
				button.hidden = false;
			});
			window.addEventListener("pagehide", () => map.remove(), { once: true });
		</script>
	</body>
</html>
```

## 依据与边界

官方选题：[比例尺控件添加](https://minedata.cn/mine-support/web/v4/demo/77bb1250cf7c40b790f9a2ccb9c9ff66/63af61c4eade41e7ab3dc47abf7f8372)。实现按本仓库 4.28.3 的 `demo/html/ScaleControl.html` 整理，添加了独立容器、配置与清理；不是官网原文逐字拷贝。

代码语法已校验，未逐项浏览器联调。SDK v4/latest 会更新；正式交付使用项目确认的 SDK 与配套资源版本。遇到白屏先查看控制台与请求：SDK 未加载、容器高度、key/域名权限、数据服务 CORS。
