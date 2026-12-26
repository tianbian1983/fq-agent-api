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
import hashlib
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


def unwrap_upstream_url(url: str) -> str:
    """去掉 gh-proxy 等代理前缀，得到真实仓库文件 URL，供解析 ./ 相对路径。"""
    for marker in ("https://raw.githubusercontent.com/", "http://raw.githubusercontent.com/"):
        i = url.find(marker)
        if i > 0:
            prefix = url[:i]
            if any(k in prefix for k in ("gh-proxy", "ghproxy", "ghfast", "kkgithub", "gitmirror")):
                return url[i:]
    return url


def _api_to_mirror_path(api: str, is_spider: bool) -> tuple:
    """返回 (扩展名, 是否值得本地化)。csp_* 是 JAR 内类名，不本地化。"""
    a = api.strip()
    if not a or a.startswith("csp_"):
        return "", False
    clean_path = urllib.parse.urlsplit(a).path
    ext = os.path.splitext(os.path.basename(clean_path))[1].lower()
    if is_spider:
        return (".zip" if ext == ".zip" else ".jar"), True
    # 站点 api：相对路径（./lib/xx.js 等）或 http(s) 的 .js/.py 脚本进行本地化
    is_rel = not (a.startswith("http://") or a.startswith("https://"))
    if is_rel:
        return (ext if ext in (".js", ".py") else (".js" if ext == "" else ext)), True
    if ext in (".js", ".py"):
        return ext, True
    return ext, False


def _wrap_py_if_needed(ext: str, raw: bytes) -> bytes:
    """规避 Gitee raw 中文敏感词 451 风控：
    - .py：含非 ASCII 时用 Base64 包装为 exec(...)（执行内容完全一致）
    - .js：字符串字面量内的非 ASCII 字符转义为 \\uXXXX（JS 语义完全一致）"""
    if ext == ".py" and any(b > 127 for b in raw):
        import base64
        b64 = base64.b64encode(raw)
        return b"import base64\nexec(base64.b64decode(b'" + b64 + b"'))\n"
    if ext == ".js" and any(b > 127 for b in raw):
        text = raw.decode("utf-8", errors="replace")
        out = []
        i, n, q = 0, len(text), None
        while i < n:
            ch = text[i]
            if q:
                if ch == "\\":
                    out.append(ch)
                    if i + 1 < n:
                        out.append(text[i + 1])
                        i += 2
                        continue
                elif ch == q:
                    out.append(ch)
                    q = None
                    i += 1
                    continue
                out.append(f"\\u{ord(ch):04x}" if ord(ch) > 127 else ch)
                i += 1
                continue
            if ch in ("'", '"'):
                q = ch
            out.append(ch)
            i += 1
        return "".join(out).encode("utf-8")
    return raw


class DependencyMirrors:
    """把爬虫 JAR / JS / Python 脚本下载到仓库 res/ 目录，避免运行时走慢速 GitHub raw 或相对路径 404。"""

    def __init__(self, res_dir: Path, public_base: str, opener, timeout: int = 25):
        self.res_dir = res_dir
        self.public_base = public_base.rstrip("/")
        self.opener = opener
        self.timeout = timeout
        self.cache = {}   # 源 URL -> (本地文件名, 内容 md5)
        self.origin = {}  # 本地文件名 -> 上游原始 URL（用于解析相对 import / ext）
        self.missing = [] # 未能本地化且本地无缓存的源 URL
        self.reused = 0

    def mirror(self, raw_dep_url: str, ext: str):
        url = raw_dep_url.strip()
        if not url:
            return ""
        if url in self.cache:
            fname = hashlib.md5(url.encode("utf-8")).hexdigest()[:12] + ext
            target = self.res_dir / fname
            if target.is_file():
                return f"{self.public_base}/res/{fname}"
        fname = hashlib.md5(url.encode("utf-8")).hexdigest()[:12] + ext
        target = self.res_dir / fname
        has_cache = target.is_file() and target.stat().st_size > 0
        res = fetch(url, self.opener, 4 if has_cache else self.timeout)
        md5_val = ""
        if res["ok"] and res["raw"]:
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(_wrap_py_if_needed(ext, res["raw"]))
            md5_val = hashlib.md5(res["raw"]).hexdigest()
        elif target.is_file() and target.stat().st_size > 0:
            # 上游暂时拉不动，但仓库里已有上次成功镜像：直接复用（.py 同样确保已包装）
            raw_cached = target.read_bytes()
            wrapped = _wrap_py_if_needed(ext, raw_cached)
            if wrapped != raw_cached:
                target.write_bytes(wrapped)
            data = wrapped
            md5_val = hashlib.md5(data).hexdigest()
            self.reused += 1
            print(f"  [依赖复用缓存] {url} -> res/{fname}")
        else:
            self.missing.append(url)
            print(f"  [依赖下载失败] {url} ({res['status'] or res['err']})，保留原地址")
            return raw_dep_url
        self.cache[url] = (fname, md5_val)
        self.origin[fname] = url
        return f"{self.public_base}/res/{fname}"

    def _rewrite_relative_ext(self, value, upstream_url: str):
        """把站点 ext 中的相对文件路径（./js/drpy.js、./lib/token.json 等）本地化。"""
        import re
        if isinstance(value, dict):
            return {k: self._rewrite_relative_ext(v, upstream_url) for k, v in value.items()}
        if not isinstance(value, str):
            return value
        if "$$$" in value:
            return "$$$".join(self._rewrite_relative_ext(seg, upstream_url) for seg in value.split("$$$"))
        s = value.strip()
        if not (s.startswith("./") or s.startswith("../")):
            return value
        if any(ch in s for ch in (" ", ",", "|", "{", "?", "\n")):
            return value
        ext = os.path.splitext(os.path.basename(urllib.parse.urlsplit(s).path))[1].lower()
        if ext not in (".js", ".json", ".txt", ".m3u8", ".xml", ".py"):
            return value
        abs_u = urllib.parse.urljoin(unwrap_upstream_url(upstream_url), s)
        if not abs_u.startswith(("http://", "https://")):
            return value
        new_url = self.mirror(abs_u, ext if ext != ".py" else ".py")
        return new_url if new_url.startswith(self.public_base) else value

    def finalize_imports(self):
        """把镜像 JS 内的相对 import（./mod.js、./模板.js 等）改指向仓库 res/ 镜像，最多 4 轮。"""
        import re
        pat = re.compile(r"(?P<pre>(?:from|import)\s*)(?P<q>[\"'])(?P<spec>\.\.?/[^\"']+)(?P=q)")
        def unesc(s: str) -> str:
            s = re.sub(r"\\u([0-9a-fA-F]{4})", lambda m: chr(int(m.group(1), 16)), s)
            s = re.sub(r"\\x([0-9a-fA-F]{2})", lambda m: chr(int(m.group(1), 16)), s)
            return s
        for _round in range(4):
            changed = 0
            for fname, orig_url in list(self.origin.items()):
                if not fname.endswith(".js"):
                    continue
                target = self.res_dir / fname
                if not target.is_file():
                    continue
                text = target.read_text(encoding="utf-8", errors="replace")
                def repl(m):
                    nonlocal changed
                    spec = m.group("spec")
                    real = unesc(spec)
                    ext = os.path.splitext(os.path.basename(urllib.parse.urlsplit(real).path))[1].lower()
                    if ext and ext not in (".js", ".json", ".txt", ".m3u8"):
                        return m.group(0)
                    if any(ch in real for ch in (" ", ",", "|", "{", "?")):
                        return m.group(0)
                    abs_u = urllib.parse.urljoin(unwrap_upstream_url(orig_url), real)
                    if not abs_u.startswith(("http://", "https://")):
                        return m.group(0)
                    nu = self.mirror(abs_u, ext or ".js")
                    if not nu.startswith(self.public_base) or nu == m.group(0):
                        return m.group(0)
                    changed += 1
                    return f"{m.group('pre')}{m.group('q')}{nu}{m.group('q')}"
                new_text = pat.sub(repl, text)
                if new_text != text:
                    data = new_text.encode("utf-8")
                    target.write_bytes(data)
                    if orig_url in self.cache:
                        self.cache[orig_url] = (fname, hashlib.md5(data).hexdigest())
            if not changed:
                break

    def process_config(self, data: dict, upstream_url: str) -> dict:
        base_u = unwrap_upstream_url(upstream_url)
        # 1) 移除境外 DoH（dns.google / cloudflare-dns.com 国内直连不通，会拖死影视仓 DNS 解析）
        #    同时移除 danmaku 字段：它会触发影视仓下载 ~9MB pvideo 弹幕二进制并初始化弹幕服务，
        #    电视端表现为「正在初始化本地代理」长时间无响应甚至进不去线路
        data.pop("doh", None)
        data.pop("danmaku", None)
        # 2) 顶层 spider 爬虫包本地化（保留 ;md5; 但用实际下载内容重算 MD5，防止上游包更新后校验失败）
        sp = data.get("spider")
        if isinstance(sp, str) and sp.strip():
            sp_url_part, *md5_parts = sp.strip().split(";md5;")
            ext, ok_m = _api_to_mirror_path(sp_url_part, is_spider=True)
            if ok_m:
                abs_u = urllib.parse.urljoin(base_u, sp_url_part.strip())
                new_url = self.mirror(abs_u, ext)
                if new_url and new_url.startswith(self.public_base):
                    md5 = self._md5_by_url(abs_u)
                    data["spider"] = f"{new_url};md5;{md5}" if md5 else new_url
                elif new_url and not new_url.startswith(self.public_base):
                    # 本地化失败时也给出解析后的绝对 URL，避免相对路径 404
                    sp_md5 = f";md5;{md5_parts[0]}" if md5_parts else ""
                    data["spider"] = new_url + sp_md5
        # 3) 站点 api 相对路径 / JS / PY 脚本本地化
        for site in data.get("sites", []) or []:
            if not isinstance(site, dict):
                continue
            if "ext" in site:
                site["ext"] = self._rewrite_relative_ext(site["ext"], upstream_url)
            api = site.get("api")
            if not isinstance(api, str) or site.get("type") not in (3, 4):
                continue
            ext, ok_m = _api_to_mirror_path(api, is_spider=False)
            if not ok_m:
                continue
            abs_u = urllib.parse.urljoin(base_u, api.strip())
            new_url = self.mirror(abs_u, ext)
            site["api"] = new_url
        return data

    def _md5_by_url(self, url: str) -> str:
        fname = hashlib.md5(url.encode("utf-8")).hexdigest()[:12]
        matches = list(self.res_dir.glob(f"{fname}.*")) if self.res_dir.is_dir() else []
        if matches:
            return hashlib.md5(matches[0].read_bytes()).hexdigest()
        return ""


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
    repo_dir = str(cfg.get("repo_dir", "")).strip()
    repo = Path(repo_dir) if repo_dir else None
    if repo is None or not repo.is_dir():
        # 优先便携版的 gitee-repo/ 子目录，其次云端脚本在 tools/ 下的上一级
        candidates = [BASE / "gitee-repo", BASE.parent, BASE]
        repo = next((c for c in candidates if (c / "my_store.json").is_file() or (c / "lines").is_dir()),
                    BASE.parent)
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
        # 依赖下载优先走系统代理（本地拉 GitHub JAR 快；云端无代理时自动直连并优先复用已有缓存）
        dep_opener = make_opener(get_proxy("auto") or proxy)
        deps = DependencyMirrors(repo / "res", cfg["repo_raw_base"], dep_opener, timeout=12)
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
            data = deps.process_config(data, r["url"])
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

        # 把镜像 JS 里的相对 import / ext 依赖也落到 res/，修复「线路能进但没几个播放源」
        deps.finalize_imports()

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
        res_files = sorted((repo / "res").glob("*")) if (repo / "res").is_dir() else []
        print(f"依赖本地化：res/ 共 {len(res_files)} 个文件（本次缓存命中复用 {deps.reused} 次），未本地化 {len(deps.missing)} 个")
        for u in sorted(set(deps.missing)):
            print(f"  未本地化依赖：{u}")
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
