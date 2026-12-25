# 蔡家影视 · 多仓接口

按「多仓（storeHouse）+ 线路集合（urls）」格式整理的个人影视仓配置，线路、直播源、自动更新测活均由自己维护。

## 主配置地址（填进影视仓「设置 → 配置地址」）

Gitee 主地址：
```
https://gitee.com/ckw1983/fq-agent-api/raw/master/my_store.json
```

GitHub 独立备用地址（两个仓库各自独立更新，Gitee 挂了也能用）：
```
https://raw.githubusercontent.com/tianbian1983/fq-agent-api/master/my_store_gh.json
```
> 国内电视/模拟器若直连 `raw.githubusercontent.com` 慢，可用代理前缀：`https://gh-proxy.org/https://raw.githubusercontent.com/tianbian1983/fq-agent-api/master/my_store_gh.json`

```
my_store.json  (storeHouse：3 个仓库入口)
├── 💚 蔡家优选仓 → my_best.json   (10 条实测可用线路)
├── 💛 蔡家聚合仓 → my_all.json    (15 条线路，含备用镜像)
└── 💜 蔡家保底仓 → config_cms.json (魔都资源 + 迷你资源 type 1 直连)
```

- 主页面左上角标题：**所有线路均为「蔡家影视」**（自动更新时把每条线路 `sites[0].name` 统一固定为「蔡家影视」，不再继承上游的「QQ频道：肥猫宝贝」「豆瓣热播」等名称）。
- 线路名统一为「蔡家 xxx」。
- **镜像防 Gitee 风控**：`lines/line_XX.json` 以 `\uXXXX` 转义写出（JSON 解析结果与原文件完全一致），避开 Gitee raw 对中文敏感词的 451 拦截；自动测活同时自检自有镜像在 Gitee raw 上的 HTTP 状态，确保影视仓真正拉得到。
- **所有线路直播源统一为「蔡家直播」**：`caijia_live.txt`（来自 `ckw1983/kewen` 的 `output/china.txt`，211 个频道，含央视频道/省级卫视/地方台），另有 `caijia_live.m3u` 备用。直播源自身的拉取与测活由 `kewen` 项目负责。

## 线路自动拉取 + 测活工具

本地路径：`D:\ai\fq-agent\tools\ysc_line_sync.py`（纯 Python 标准库），上游清单 `tools/lines_config.json`。

流程：
1. 并发拉取每条上游线路配置（支持中文域名 IDNA、JSON 内注释、假图识别）；
2. 判定 HTTP 状态、耗时、是否合法配置、站点数量；网络失败自动重试 1 次；
3. 只保留测活通过的线路，重写其 `lives` 为「蔡家直播」并替换首页标题，输出镜像 `lines/line_XX.json`；
4. 重建 `my_best.json` / `my_all.json`（指向本地镜像），生成 `status.json` 与 `status.md`；
5. 可选自动 `git commit & push` 到本仓库。

```bat
cd /d D:\ai\fq-agent\tools

python ysc_line_sync.py --check             :: 仅测活，打印报告，不改文件
python ysc_line_sync.py --update --push     :: 拉取+测活+更新镜像并推送
ysc_sync.bat                                :: 一键执行 --update --push
```

### 云端定时（Gitee Go，已配好，无需电脑开机）

仓库已提交 `.workflow/CaijiaLineSync.yml`，定时表达式 `0 0 2 ? * 2`（6 段：秒 分 时 日 月 周，周 1=周日 / 2=周一）= **每周一凌晨 02:00:00**，在云端运行 `GITEE_TOKEN="${CAIJIA_GITEE_TOKEN}" python3 tools/ysc_line_sync.py --update --push --proxy none`。

Gitee Go 已在网页开通并**实测通过**（构建 #6 成功推送 `Auto sync lines ... (15/15 ok)`），采用与 `kewen` 相同的已验证模板：`strategy: fast`、`pythonVersion: '3.11'`、`commands: |` 块标量，并通过 `ref_variable: [CAIJIA_GITEE_TOKEN]` 关联 Gitee Go「通用变量」中的私人令牌（因 `GITEE_` 为系统保留前缀，不能自建同名变量），命令内再映射为脚本读取的 `GITEE_TOKEN`。

之后无需电脑开机，到点自动拉取测活并更新线路与报告，也可在 Gitee Go「流水线」页手工点「运行」立即测一次。

### 本地定时（可选兜底）

```bat
schtasks /Create /TN "蔡家影视线路测活" /TR "\"D:\ai\fq-agent\tools\ysc_sync.bat\"" /SC WEEKLY /D MON /ST 02:00 /F
```

测活报告：<https://gitee.com/ckw1983/fq-agent-api/raw/master/status.md>

## 操作提示

- 影视仓是 TV 焦点界面：选线路点一下只是移动焦点，需再按一次确认键（或连点两次）才真正生效。
- 导入配置后首页若仍显示「豆瓣热播」，到 **设置 → 首页推荐** 选「站点推荐」。
- 清空 App 缓存会重置当前选中线路，重新选一次「蔡家 王小二线路」并确认即可。

## 文件清单

| 文件 | 说明 |
|---|---|
| `my_store.json` | 主配置（storeHouse 多仓入口） |
| `my_best.json` / `my_all.json` | 优选仓 / 聚合仓 `urls` 线路集合（由工具自动生成） |
| `lines/line_XX.json` | 各线路的上游配置镜像，已统一注入「蔡家直播」 |
| `caijia_live.txt` / `caijia_live.m3u` | 蔡家直播源，来自 `ckw1983/kewen` |
| `status.md` / `status.json` | 线路测活报告 |
| `config_cms.json` | 保底仓，魔都资源 + 迷你资源 type 1 直连 |
| `spider_mdzy.js` / `spider_mdzy_qjs.js` | JS 爬虫源码参考（未直接用于影视仓） |

> 仅个人学习自测使用，请勿公开分发内容或商用；第三方线路随时可能失效或改版。
