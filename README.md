# 影视仓自用接口 · 非凡资源（苹果CMS）

个人学习自测用的影视仓 / TVBox 接口配置，数据来自公开的苹果CMS 资源站接口（非凡资源 `https://cj.ffzyapi.com/api.php/provide/vod/`）。

## 文件说明

| 文件 | 说明 |
|---|---|
| `config_cms.json` | type 1 直连配置，影视仓「配置地址」直接填它的 raw 链接即可，不需要 JS |
| `spider_ffzy.js` | drpy 风格 JS 爬虫（home / homeVod / category / detail / search / play），适配非凡资源为影视仓统一格式 |
| `config_js.json` | type 3 配置，`api` 指向本仓库里的 `spider_ffzy.js` |

## 怎么用

1. 复制 `config_cms.json` 的 raw 地址（把 `https://gitee.com/用户名/仓库名/raw/master/config_cms.json` 里的用户名/仓库名换成实际值）；
2. 打开影视仓 → 设置 → 配置地址 → 粘贴；
3. 返回首页加载，应出现「非凡资源」站点，可看分类、搜索、详情和播放。

JS 爬虫方式同理，填 `config_js.json` 的 raw 地址。

## 自测命令（本机）

```bat
cd /d D:\ai\fq-agent\workspace
node ..\jsrun\run.js spider_ffzy.js home
node ..\jsrun\run.js spider_ffzy.js category "6" 1
node ..\jsrun\run.js spider_ffzy.js search "庆余年" 1
node ..\jsrun\run.js spider_ffzy.js detail "101107"
```

## 已知限制

- `play` 只做地址透传：`ffm3u8` 线路是直链 m3u8 可直接播放；`feifan` 线路是 share 分享页，需影视仓自带解析器处理。
- 未实现二级筛选（filterable 可改 0）。
- 仅个人学习自测使用，请勿公开分发内容或商用；资源站接口随时可能失效或改版。
