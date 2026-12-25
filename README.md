# 影视仓自用接口 · 苹果CMS 资源站

个人学习自测用的影视仓 / TVBox 接口配置。

## 配置地址（直接填进影视仓「配置地址」）

- **type 1 直连（已实测可用）**
  `https://gitee.com/ckw1983/fq-agent-api/raw/master/config_cms.json`
  （内含两个站点：`魔都资源`、`迷你资源`，左上角/「线路切换」可切换）

已在雷电模拟器 影视仓 6.2.5 实测：首页出海报、分类可切、详情页正常、第 01 集 m3u8 可播放。

## 重要：影视仓首页设置

导入配置后，如果首页仍然显示旧的「豆瓣热播」海报或一直缓冲，请到影视仓 **设置 → 首页推荐** 选择 **「站点推荐」**（不要选「豆瓣热播」）。
「豆瓣热播」是影视仓自带的豆瓣榜单数据，会覆盖接口的首页推荐列表，但分类页仍可能正常。

导入入口：主界面 **配置** → 填入「输入名字」和「输入推送链接」（即上面的配置地址）→ 确定。

## 为什么换了资源站

之前用的非凡资源 `cj.ffzyapi.com` 在本机网络下被 DNS 污染（解析到 `128.242.250.148` / `face:b00c::` 假地址），直连必超时，影视仓一直缓冲进不去。现在换成直连可达的站点：

| 站点 | 接口 | 说明 |
|---|---|---|
| 魔都资源 | `https://www.mdzyapi.com/api.php/provide/vod/` | 播放地址是直链 m3u8，可正常播放；"连续剧""电影"等父分类为空是资源站自身结构，点子分类（动作片、国产剧…）有数据 |
| 迷你资源 | `https://qp.69mini.com/api.php/provide/vod/` | 响应快、7 个分类都有数据；播放地址是 `PAN1-` 加密串，可能需影视仓的网盘解析器 |

## 文件说明

| 文件 | 说明 |
|---|---|
| `config_cms.json` | type 1 直连配置（魔都资源 + 迷你资源），**唯一推荐给影视仓使用的配置** |
| `spider_mdzy.js` | drpy 风格 JS 爬虫（home / homeVod / category / detail / search / play），供 fq-agent / Node 调试与后续改写，不直接填进影视仓 |
| `spider_mdzy_qjs.js` | 按影视仓 QuickJS（catvod `__jsEvalReturn`）格式改写的爬虫源码，**尚未在该版本影视仓跑通**，仅作开发参考 |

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
