# 我的影视仓多仓接口

按「多仓（storeHouse）+ 线路集合（urls）」格式整理的个人影视仓配置，类似 `wx.json` 的组织方式，但仓库与线路由自己维护、逐条探活筛选。

## 主配置地址（填进影视仓「配置地址」）

```
https://gitee.com/ckw1983/fq-agent-api/raw/master/my_store.json
```

结构：

```
my_store.json  (storeHouse: 3 个仓库入口)
├── 💚 我的优选仓  -> my_best.json   (10 条实测可用线路)
├── 💛 我的聚合仓  -> my_all.json    (15 条线路，含 gh-proxy 双镜像)
└── 💜 我的保底仓  -> config_cms.json (魔都资源 + 迷你资源 type 1 直连)
```

每个子仓是 `{"urls":[{"url":"...","name":"..."}]}`，点开后即可逐条选择线路。

## 自定义名称

- 主页面左上角标题：**蔡家影视**（来自 `caijia_wang2xiao.json` 的 `sites[0].name`，已把原 `🐮【免费分享】🐮` 替换）。
- 线路列表中的「**蔡家 王小二线路**」即原王二小线路，指向本仓库自托管的 `caijia_wang2xiao.json`；「🐟我的┃王二小备用」指向同内容的 `caijia_wang2xiao_backup.json`，切换后左上角同样是「蔡家影视」。

> 操作提示：影视仓是 TV 焦点界面，线路点一下只是移动焦点，需再按一次确认（或连点两次）才真正切换生效。

## 重要：影视仓首页设置

导入配置后，如果首页仍显示旧的「豆瓣热播」海报或一直缓冲，请到 **设置 → 首页推荐** 选 **「站点推荐」**（不要选「豆瓣热播」；那是影视仓自带豆瓣榜单，会覆盖接口首页列表）。

导入入口：主界面 **配置** → 填「输入名字」与「输入推送链接」（上面的主配置地址）→ 确定。

## 线路筛选说明（Windows 直连实测，不走代理）

| 线路 | 状态 | 说明 |
|---|---|---|
| 肥猫 `肥猫.net` / `hello.肥猫.net` / `/tv` | 可用 | 返回合法 JSON 配置 |
| 王二小 `tvbox.王二小放牛娃.top` | 可用 | 返回 JSON（Content-Type 误标为 html） |
| `fish.y456y.com`、`9280.kstore.vip/newwex.json` | 可用 | 返回合法 JSON 配置 |
| 老刘备 / 分享者 / 高天流云 / 香雅晴 | 可用 | 经 `gh-proxy.org` / `gh-proxy.com` 镜像，双镜像都通 |
| 魔都资源 `www.mdzyapi.com`、迷你资源 `qp.69mini.com` | 可用 | type 1 苹果CMS 直连，已在雷电模拟器影视仓 6.2.5 实测首页/详情/播放 |
| 饭太硬 `www.饭太硬.net/tv`、`fty.888484.xyz/tv` | 剔除 | 返回 JPEG 假图，不是配置 |
| 摸鱼 `我不是.摸鱼儿.cc`、`我不是.摸鱼儿.top` | 剔除 | DNS 解析失败 / 连接重置 |
| 儿童专线 `jihulab.com/.../ymshaoer` | 剔除 | 返回 PNG 图片 |
| `home.jundie.top:81/top98.json` | 剔除 | 直连超时 |

## 文件清单

| 文件 | 说明 |
|---|---|
| `my_store.json` | **主配置**（storeHouse 多仓入口） |
| `my_best.json` | 优选仓 `urls` 线路集合 |
| `my_all.json` | 聚合仓 `urls` 线路集合（含备用镜像） |
| `config_cms.json` | 保底仓，魔都资源 + 迷你资源 type 1 直连 |
| `caijia_wang2xiao.json` | 「蔡家 王小二线路」自托管配置，首页标题「蔡家影视」 |
| `caijia_wang2xiao_backup.json` | 「王二小备用」自托管配置，首页标题同为「蔡家影视」 |
| `spider_mdzy.js` | drpy 风格魔都爬虫源码，供 fq-agent / Node 调试 |
| `spider_mdzy_qjs.js` | QuickJS 格式爬虫源码，尚未在该版本影视仓跑通，仅开发参考 |

> 仅个人学习自测使用，请勿公开分发内容或商用；第三方线路随时可能失效或改版。
