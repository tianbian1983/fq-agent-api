#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
影视仓线路接口 · 自动拉取 + 测活 + 统一直播源 + 同步 Gitee

只针对影视仓接口里的点播线路（不是直播源；直播源由 kewen 项目自行拉取测活）。

用法：
  python ysc_line_sync.py --check          # 只测活，打印报告，不改任何仓库文件
  python ysc_line_sync.py --update         # 拉取+测活+生成线路镜像与配置+报告
  python ysc_line_sync.py --update --push  # 上面全部完成后自动 git commit & push
  python ysc_line_sync.py --update --push --proxy none

依赖：仅 Python 标准库。
"""

import argparse
import concurrent.futures
import datetime
import json
import os
import re
import ssl
import subprocess
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

BASE = Path(__file__).resolve().parent
CFG_PATH = BASE / "lines_config.json"
UA = "okhttp/3.12.1"

# 假图/非配置响应特征
IMG_SIGS = (
    b"\xff\xd8\xff",                 # JPEG
    b"\x89PNG\r\n\x1a\n",            # PNG
    b"BM",                           # BMP
    b"GIF87a", b"GIF89a",            # GIF
)


# ---------- 网络 ----------

def get_proxy(mode: str) -> str:
    if mode.lower() in ("none", "direct", "off"):
        return ""
    if mode.lower() not in ("auto", ""):
        return mode
    override = os.environ.get("FQ_PROXY", "")
    if override:
        return override
    try:
        import winreg
        with winreg.OpenKey(
            winreg.HKEY_CURRENT_USER,
            r"Software\Microsoft\Windows\CurrentVersion\Internet Settings",
        ) as k:
            enabled, _ = winreg.QueryValueEx(k, "ProxyEnable")
            server, _ = winreg.QueryValueEx(k, "ProxyServer")
        if enabled and server:
            if "=" in server:
                for part in server.split(";"):
                    if part.startswith("https="):
                        return part.split("=", 1)[1]
                return server.split(";")[0].split("=", 1)[1]
            return server
    except Exception:
        pass
    return os.environ.get("HTTPS_PROXY") or os.environ.get("HTTP_PROXY") or ""


def make_opener(proxy: str):
    ctx = ssl._create_unverified_context()
    handlers = [urllib.request.HTTPSHandler(context=ctx)]
    if proxy:
        handlers.insert(0, urllib.request.ProxyHandler({"http": proxy, "https": proxy}))
    else:
        handlers.insert(0, urllib.request.ProxyHandler({}))
    return urllib.request.build_opener(*handlers)


def ascii_url(url: str) -> str:
    """把中文域名做 IDNA 编码、路径做百分号编码，影视仓线路里常见中文域名。"""
    try:
        s = urllib.parse.urlsplit(url)
        host = s.netloc.rsplit("@", 1)[-1]
        userinfo = s.netloc[: len(s.netloc) - len(host)]
        host_only = host.split(":")[0]
        port = ":" + host.split(":")[1] if ":" in host else ""
        host_ascii = host_only.encode("idna").decode("ascii") if any(ord(c) > 127 for c in host_only) else host_only
        path = urllib.parse.quote(s.path, safe="/%:@!$&'()*+,;=-._~")
        return urllib.parse.urlunsplit((s.scheme, userinfo + host_ascii + port, path, s.query, s.fragment))
    except Exception:
        return url


def fetch(url: str, opener, timeout: int) -> dict:
    t0 = time.perf_counter()
    try:
        req = urllib.request.Request(ascii_url(url), headers={"User-Agent": UA})
        resp = opener.open(req, timeout=timeout)
        raw = resp.read()
        return {
            "ok": True,
            "status": resp.status,
            "raw": raw,
            "ms": int((time.perf_counter() - t0) * 1000),
            "ctype": resp.headers.get("Content-Type", ""),
            "err": "",
        }
    except Exception as e:
        return {
            "ok": False,
            "status": 0,
            "raw": b"",
            "ms": int((time.perf_counter() - t0) * 1000),
            "ctype": "",
            "err": f"{type(e).__name__}: {str(e)[:100]}",
        }


# ---------- 配置解析与判定 ----------

def strip_json_comments(text: str) -> str:
    """去掉 // 与 /* */ 注释，保留字符串内部内容（公开配置常带注释）。"""
    out = []
    i, n = 0, len(text)
    in_str = False
    quote = ""
    while i < n:
        c = text[i]
        if in_str:
            out.append(c)
            if c == "\\" and i + 1 < n:
                out.append(text[i + 1])
                i += 2
                continue
            if c == quote:
                in_str = False
            i += 1
            continue
        if c in ('"', "'"):
            in_str = True
            quote = c
            out.append(c)
            i += 1
            continue
        if c == "/" and i + 1 < n and text[i + 1] == "/":
            i += 2
            while i < n and text[i] not in "\r\n":
                i += 1
            continue
        if c == "/" and i + 1 < n and text[i + 1] == "*":
            i += 2
            while i + 1 < n and not (text[i] == "*" and text[i + 1] == "/"):
                i += 1
            i += 2
            continue
        out.append(c)
        i += 1
    return "".join(out)


def classify(raw: bytes) -> dict:
    if raw.startswith(IMG_SIGS):
        return {"valid": False, "kind": "image", "sites": 0, "urls": 0, "note": "返回图片（假图/占位）"}
    try:
        text = raw.decode("utf-8-sig")
    except UnicodeDecodeError:
        try:
            text = raw.decode("gbk", errors="replace")
        except Exception:
            return {"valid": False, "kind": "binary", "sites": 0, "urls": 0, "note": "二进制/非文本"}
    try:
        data = json.loads(strip_json_comments(text))
    except Exception as e:
        return {"valid": False, "kind": "bad_json", "sites": 0, "urls": 0,
                "note": f"JSON 解析失败: {str(e)[:60]}"}
    if not isinstance(data, dict):
        return {"valid": False, "kind": "bad_json", "sites": 0, "urls": 0, "note": "顶层不是对象"}
    sites = len(data.get("sites", [])) if isinstance(data.get("sites"), list) else 0
    urls = len(data.get("urls", [])) if isinstance(data.get("urls"), list) else 0
    houses = len(data.get("storeHouse", [])) if isinstance(data.get("storeHouse"), list) else 0
    if not (sites or urls or houses):
        return {"valid": False, "kind": "empty_cfg", "sites": 0, "urls": 0, "note": "无 sites/urls/storeHouse"}
    return {"valid": True, "kind": "config", "sites": sites, "urls": urls,
            "note": f"{sites} 站点 / {urls} 线路 / {houses} 仓", "data": data}


def make_lives(cfg: dict) -> list:
    return [{
        "name": cfg.get("live_name", "蔡家直播"),
        "type": 0,
        "url": cfg["live_url"],
        "epg": cfg.get("epg_url", ""),
        "playerType": 2,
    }]


# ---------- 主流程 ----------

def probe_line(item: dict, opener, timeout: int, retries: int = 1) -> dict:
    url = item["url"]
    res = fetch(url, opener, timeout)
    for _ in range(max(0, retries)):
        if res["ok"]:
            break
        time.sleep(0.5)
        res = fetch(url, opener, timeout)
    out = dict(item)
    out.update({"http": res["status"], "ms": res["ms"], "err": res["err"]})
    if not res["ok"]:
        out.update({"valid": False, "kind": "network", "sites": 0, "urls": 0, "note": res["err"]})
        return out
    c = classify(res["raw"])
    out.update({k: c[k] for k in ("valid", "kind", "sites", "urls", "note")})
    if c["valid"]:
        out["data"] = c["data"]
    return out


def main():
    ap = argparse.ArgumentParser(description="影视仓线路接口自动拉取与测活")
    ap.add_argument("--check", action="store_true", help="仅测活，打印报告，不写文件")
    ap.add_argument("--update", action="store_true", help="拉取测活并更新仓库线路镜像与配置")
    ap.add_argument("--push", action="store_true", help="更新后自动 git commit & push（需 --update）")
    ap.add_argument("--proxy", default="auto", help="auto / none / http://127.0.0.1:10808")
    ap.add_argument("--timeout", type=int, default=0, help="单条超时秒数，覆盖配置")
    ap.add_argument("--workers", type=int, default=0, help="并发数，覆盖配置")
    ap.add_argument("--retries", type=int, default=1, help="网络失败重试次数，默认 1")
    ap.add_argument("--config", default="", help="指定线路配置文件路径（默认 tools/lines_config.json）")
    args = ap.parse_args()
    if not (args.check or args.update):
        args.check = True

    cfg_path = Path(args.config) if args.config else CFG_PATH
    cfg = json.loads(cfg_path.read_text(encoding="utf-8"))
    # 本地用绝对路径；Gitee Go 云端自动回退到仓库根目录（tools/ 的上一级）
    repo = Path(cfg.get("repo_dir", ""))
    if not repo.is_dir():
        repo = BASE.parent
    lines_dir = repo / "lines"
    timeout = args.timeout or int(cfg.get("timeout", 12))
    workers = args.workers or int(cfg.get("workers", 8))
    proxy = get_proxy(args.proxy)
    opener = make_opener(proxy)

    # 汇总去重所有上游线路
    raw_items = []
    for group in ("best", "all"):
        for it in cfg.get(group, []):
            if not any(x["url"] == it["url"] for x in raw_items):
                raw_items.append(dict(it))
    print(f"[{datetime.datetime.now():%Y-%m-%d %H:%M:%S}] 测活 {len(raw_items)} 条线路，"
          f"超时 {timeout}s，并发 {workers}，代理 {proxy or '直连'}")

    with concurrent.futures.ThreadPoolExecutor(max_workers=workers) as ex:
        results = list(ex.map(lambda it: probe_line(it, opener, timeout, args.retries), raw_items))

    ok_cnt = sum(1 for r in results if r["valid"])
    print(f"测活完成：可用 {ok_cnt}/{len(results)}")
    for r in results:
        flag = "OK " if r["valid"] else "FAIL"
        print(f"  [{flag}] {r['name']:<22} {r['http']:>3} {r['ms']:>5}ms  {r['note']}")

    # 自检自有镜像在 Gitee raw 上是否被风控拦截（451），避免本地测活全绿但影视仓拉取不到
    base = cfg.get("repo_raw_base", "").rstrip("/")
    mirrors = sorted(lines_dir.glob("line_*.json")) if lines_dir.is_dir() else []
    if base and mirrors:
        bad_mirrors = []
        for p in mirrors:
            r = fetch(f"{base}/lines/{p.name}", opener, timeout)
            if not r["ok"]:
                bad_mirrors.append((p.name, r["status"]))
        if bad_mirrors:
            print(f"⚠ 自有镜像 Gitee raw 异常 {len(bad_mirrors)}/{len(mirrors)}：{bad_mirrors}")
        else:
            print(f"自有镜像 Gitee raw 自检：{len(mirrors)}/{len(mirrors)} 全部可用")

    now = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    report = {
        "updated": now,
        "proxy": proxy or "direct",
        "total": len(results),
        "ok": ok_cnt,
        "lines": [
            {k: v for k, v in r.items() if k != "data"}
            for r in results
        ],
    }

    if args.update:
        lines_dir.mkdir(parents=True, exist_ok=True)
        lives = make_lives(cfg)
        slug_map = {}
        # 清理旧镜像再重建，避免残留失效线路
        for old in lines_dir.glob("line_*.json"):
            old.unlink()
        for idx, r in enumerate(results, 1):
            if not r["valid"]:
                continue
            slug = f"line_{idx:02d}"
            slug_map[r["url"]] = f"{cfg['repo_raw_base']}/lines/{slug}.json"
            data = r["data"]
            # 统一注入直播源 + 首页标题固定为「蔡家影视」+ 站点名替换（urls 子仓不含 lives，跳过）
            if "sites" in data:
                data["lives"] = lives
                first_name = cfg.get("first_site_name", "蔡家影视")
                if data["sites"]:
                    data["sites"][0]["name"] = first_name
                rules = cfg.get("site_name_replace", {})
                if rules:
                    for site in data["sites"]:
                        name = site.get("name", "")
                        for key, val in rules.items():
                            if key in name:
                                site["name"] = val
                                break
            # ensure_ascii=True：中文转成 \uXXXX，解析结果完全一致，且避开 Gitee raw 的内容风控 451
            (lines_dir / f"{slug}.json").write_text(
                json.dumps(data, ensure_ascii=True, indent=2), encoding="utf-8"
            )
            r["mirror"] = slug_map[r["url"]]

        # 重建 my_best.json / my_all.json：只保留测活通过的线路，url 指向本地镜像
        for group, fname in (("best", "my_best.json"), ("all", "my_all.json")):
            out_urls = []
            for it in cfg.get(group, []):
                mirror = slug_map.get(it["url"])
                if mirror:
                    out_urls.append({"url": mirror, "name": it["name"]})
            (repo / fname).write_text(
                json.dumps({"urls": out_urls}, ensure_ascii=True, indent=2), encoding="utf-8"
            )
            print(f"生成 {fname}：{len(out_urls)} 条可用线路")

        (repo / "status.json").write_text(
            json.dumps(report, ensure_ascii=True, indent=2), encoding="utf-8"
        )
        md = [
            "# 蔡家影视线路测活报告",
            "",
            f"- 更新时间：{now}",
            f"- 可用线路：{ok_cnt} / {len(results)}",
            f"- 统一直播源：{cfg['live_url']}（蔡家直播）",
            "",
            "| 状态 | 线路 | HTTP | 耗时 | 站点/线路 | 说明 |",
            "|---|---|---:|---:|---:|---|",
        ]
        for r in results:
            md.append(
                f"| {'✅' if r['valid'] else '❌'} | {r['name']} | {r['http']} | "
                f"{r['ms']}ms | {r['sites']}/{r['urls']} | {r['note']} |"
            )
        (repo / "status.md").write_text("\n".join(md) + "\n", encoding="utf-8")
        print("已写入 lines/、my_best.json、my_all.json、status.json、status.md")

        if args.push:
            msg = f"Auto sync lines {now} ({ok_cnt}/{len(results)} ok)"
            subprocess.run(["git", "add", "-A"], cwd=repo, check=True)
            p = subprocess.run(["git", "status", "--porcelain"], cwd=repo,
                               capture_output=True, text=True, check=True)
            if p.stdout.strip():
                # Gitee Go 云端是 detached HEAD，且可能没有配置 git 身份，因此显式指定并推送 HEAD:master
                subprocess.run(["git", "-c", "user.name=caijia-bot",
                                "-c", "user.email=caijia-bot@local",
                                "commit", "-m", msg], cwd=repo, check=True)
                token = os.environ.get("GITEE_TOKEN", "")
                remote = subprocess.run(["git", "remote", "get-url", "origin"], cwd=repo,
                                        capture_output=True, text=True, check=True).stdout.strip()
                if token and remote.startswith("https://gitee.com/"):
                    auth_remote = remote.replace("https://gitee.com/", f"https://oauth2:{token}@gitee.com/", 1)
                    subprocess.run(["git", "push", auth_remote, "HEAD:master"], cwd=repo, check=True)
                else:
                    subprocess.run(["git", "push", "origin", "HEAD:master"], cwd=repo, check=True)
                print("已推送到 Gitee")
            else:
                print("无变更，无需推送")
    return 0 if ok_cnt > 0 else 1


if __name__ == "__main__":
    sys.exit(main())
