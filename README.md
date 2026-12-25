# 影视仓自用接口 · 苹果CMS 资源站

个人学习自测用的影视仓 / TVBox 接口配置。

## 配置地址（直接填进影视仓「配置地址」）

- **type 1 直连（推荐）**
  `https://gitee.com/ckw1983/fq-agent-api/raw/master/config_cms.json`
  （内含两个站点：`魔都资源`、`迷你资源`，左上角可切换）
- **type 3 JS 爬虫**
  `https://gitee.com/ckw1983/fq-agent-api/raw/master/config_js.json`

## 为什么换了资源站

之前用的非凡资源 `cj.ffzyapi.com` 在本机网络下被 DNS 污染（解析到 `128.242.250.148` / `face:b00c::` 假地址），直连必超时，影视仓一直缓冲进不去。现在换成直连可达的站点：

| 站点 | 接口 | 说明 |
|---|---|---|
| 魔都资源 | `https://www.mdzyapi.com/api.php/provide/vod/` | 播放地址是直链 m3u8，可正常播放；"连续剧""电影"等父分类为空是资源站自身结构，点子分类（动作片、国产剧…）有数据 |
| 迷你资源 | `https://qp.69mini.com/api.php/provide/vod/` | 响应快、7 个分类都有数据；播放地址是 `PAN1-` 加密串，可能需影视仓的网盘解析器 |

## 文件说明

| 文件 | 说明 |
|---|---|
| `config_cms.json` | type 1 直连配置（魔都资源 + 迷你资源） |
| `spider_mdzy.js` | drpy 风格 JS 爬虫（home / homeVod / category / detail / search / play），适配魔都资源，已过滤成人分类 |
| `config_js.json` | type 3 配置，`api` 指向本仓库里的 `spider_mdzy.js` |

> 注：影视仓的 type 3 JS 爬虫通常要求配置顶层带 `spider` 引擎（jar）。如果 `config_js.json` 仍提示"没有数据"，请先用 type 1。

## 本机自测

```bat
cd /d D:\ai\fq-agent\workspace
node ..\jsrun\run.js spider_mdzy.js home
node ..\jsrun\run.js spider_mdzy.js category "10" 1
node ..\jsrun\run.js spider_mdzy.js search "庆余年" 1
node ..\jsrun\run.js spider_mdzy.js detail "1"
```

## 已知限制

- 魔都资源部分父分类（连续剧、电影）为空，需点子分类；接口响应约 1–4 秒。
- 仅个人学习自测使用，请勿公开分发内容或商用；资源站接口随时可能失效或改版。
