#!/usr/bin/env python3
"""Server-side GitHub catalog synchronizer for RinApp Portal (v12.0.0).

Fetches all public repositories, latest releases, direct binary assets, SHA-256 digests,
and real application logos for the configured GitHub owner, writing data/live-catalog.json.
Uses GITHUB_TOKEN when available (1,000+ req/h on GitHub Actions, zero 403 rate limits).
Zero third-party dependencies (Python 3 stdlib only).
"""
from __future__ import annotations

import argparse
import datetime
import json
import os
import re
import sys
import tempfile
import urllib.error
import urllib.parse
import urllib.request
from typing import Any, Dict, List, Optional, Tuple

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
APPS_JSON_PATH = os.path.join(ROOT, "data", "apps.json")
LIVE_CATALOG_PATH = os.path.join(ROOT, "data", "live-catalog.json")

LOGO_EXCLUDE_PATTERNS = (
    "screenshot", "screen_", "preview", "banner", "og-", "og_", "cover",
    "wizard", "splash", "demo", "mockup", "background", "wallpaper",
    "donate", "qr", "tray_e", "tray_v", "icon_e", "icon_v", "en.", "vi.",
    "__pycache__", "node_modules", "/obj/", "/bin/",
)

LOGO_EXT_RE = re.compile(r"\.(png|svg|webp|ico|jpg|jpeg)$", re.IGNORECASE)


def encode_repo_path(path: str) -> str:
    return "/".join(urllib.parse.quote(seg, safe="") for seg in str(path).split("/"))


def score_logo_candidate(item: Dict[str, Any], app_id: str, logo_hints: List[str]) -> int:
    if not item or item.get("type") != "blob" or not item.get("path"):
        return -1
    p = str(item["path"]).lower()
    m = LOGO_EXT_RE.search(p)
    if not m:
        return -1
    ext = m.group(1).lower()

    if any(ex in p for ex in LOGO_EXCLUDE_PATTERNS):
        return -1

    file_name = p.rsplit("/", 1)[-1]
    base_name = re.sub(r"\.[^.]+$", "", file_name)
    hints = [str(h).lower() for h in (logo_hints or []) if h]
    app_slug = re.sub(r"[^a-z0-9]", "", str(app_id or "").lower())

    score = 0
    if ext == "png":
        score += 42
    elif ext == "svg":
        score += 40
    elif ext == "webp":
        score += 36
    elif ext == "ico":
        score += 32
    else:
        score += 16

    if any(h in base_name for h in hints):
        score += 55
    if app_slug and app_slug in re.sub(r"[^a-z0-9]", "", base_name):
        score += 45
    if "logo" in base_name:
        score += 36
    if "appicon" in base_name or "app_icon" in base_name or base_name == "app":
        score += 34
    if "icon" in base_name:
        score += 24
    if "favicon" in base_name:
        score -= 12

    if score < 55:
        return -1
    if (
        p.startswith("assets/")
        or "/assets/" in p
        or "/icons/" in p
        or "/resources/" in p
        or "/" not in p
    ):
        score += 14

    size = item.get("size")
    if isinstance(size, int):
        if 4096 <= size <= 1500000:
            score += 10
        elif size < 800 and ext != "svg":
            score -= 18
    return score


def select_best_logo_url(
    repo_full: str,
    branch: str,
    tree_entries: List[Dict[str, Any]],
    app_id: str,
    logo_hints: List[str],
    explicit_path: str = "",
) -> str:
    if explicit_path:
        return f"https://raw.githubusercontent.com/{repo_full}/{urllib.parse.quote(branch, safe='')}/{encode_repo_path(explicit_path)}"
    ranked: List[Tuple[int, str]] = []
    for item in tree_entries or []:
        sc = score_logo_candidate(item, app_id, logo_hints)
        if sc > 0:
            ranked.append((sc, str(item["path"])))
    if not ranked:
        return ""
    ranked.sort(key=lambda x: x[0], reverse=True)
    best_path = ranked[0][1]
    return f"https://raw.githubusercontent.com/{repo_full}/{urllib.parse.quote(branch, safe='')}/{encode_repo_path(best_path)}"


def slim_repo(repo_obj: Dict[str, Any]) -> Dict[str, Any]:
    return {
        "name": str(repo_obj.get("name") or ""),
        "full_name": str(repo_obj.get("full_name") or ""),
        "description": str(repo_obj.get("description") or ""),
        "homepage": str(repo_obj.get("homepage") or "").strip(),
        "default_branch": str(repo_obj.get("default_branch") or "main"),
        "pushed_at": str(repo_obj.get("pushed_at") or repo_obj.get("updated_at") or ""),
    }


def slim_release(rel_obj: Optional[Dict[str, Any]]) -> Optional[Dict[str, Any]]:
    if not isinstance(rel_obj, dict):
        return None
    assets_out: List[Dict[str, Any]] = []
    for a in rel_obj.get("assets") or []:
        if not isinstance(a, dict):
            continue
        item: Dict[str, Any] = {
            "name": str(a.get("name") or ""),
            "browser_download_url": str(a.get("browser_download_url") or ""),
            "size": int(a.get("size") or 0),
            "download_count": int(a.get("download_count") or 0),
        }
        digest = a.get("digest")
        if isinstance(digest, str) and digest:
            item["digest"] = digest
        assets_out.append(item)
    return {
        "tag_name": str(rel_obj.get("tag_name") or ""),
        "published_at": str(rel_obj.get("published_at") or rel_obj.get("created_at") or ""),
        "assets": assets_out,
    }


def github_get_json(url: str, token: str = "", timeout: int = 20) -> Tuple[int, Any]:
    headers = {
        "Accept": "application/vnd.github+json",
        "User-Agent": "RinApp-Catalog-Sync/12.0",
    }
    if token:
        headers["Authorization"] = f"Bearer {token}"
    req = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            raw = resp.read().decode("utf-8", errors="replace")
            return int(resp.status), json.loads(raw)
    except urllib.error.HTTPError as e:
        return int(e.code), None
    except Exception:
        return 0, None


def build_catalog_payload(
    apps_payload: Dict[str, Any],
    fetcher=None,
    token: str = "",
) -> Tuple[Optional[Dict[str, Any]], str]:
    fetch = fetcher or (lambda u: github_get_json(u, token=token))
    site = apps_payload.get("site") or {}
    owner = str(site.get("githubOwner") or "RinPT95").strip()
    ignore_set = {str(x).lower() for x in (site.get("ignoreRepos") or [])}
    ignore_set.update({"app", "pc", "rinapp", "rinapp-web", "rinapp.ap.net", owner.lower(), f"{owner.lower()}.github.io"})

    curated_meta: Dict[str, Dict[str, Any]] = {}
    for app in apps_payload.get("apps") or []:
        repo = str(app.get("githubRepo") or "").strip()
        if repo and "/" in repo:
            curated_meta[repo.lower()] = app
        for alt in app.get("altGithubRepos") or []:
            if alt and "/" in str(alt):
                curated_meta[str(alt).lower()] = app

    st, repos_raw = fetch(f"https://api.github.com/users/{urllib.parse.quote(owner)}/repos?type=owner&sort=updated&per_page=100")
    if st != 200 or not isinstance(repos_raw, list):
        return None, f"Could not fetch repos for {owner} (HTTP {st})"

    repos_slim: List[Dict[str, Any]] = []
    releases_map: Dict[str, Dict[str, Any]] = {}
    logos_map: Dict[str, str] = {}

    for r in repos_raw:
        if not isinstance(r, dict) or r.get("fork") or r.get("archived") or r.get("private"):
            continue
        name = str(r.get("name") or "")
        full_name = str(r.get("full_name") or "")
        if not name or not full_name:
            continue
        if name.lower() in ignore_set or full_name.lower() in ignore_set:
            continue
        sr = slim_repo(r)
        repos_slim.append(sr)

        rel_st, rel_data = fetch(f"https://api.github.com/repos/{full_name}/releases/latest")
        if rel_st == 404:
            l_st, l_data = fetch(f"https://api.github.com/repos/{full_name}/releases?per_page=1")
            if l_st == 200 and isinstance(l_data, list) and l_data:
                rel_data = l_data[0]
            else:
                rel_data = None
        elif rel_st != 200:
            rel_data = None

        slim_rel = slim_release(rel_data)
        if slim_rel:
            releases_map[full_name] = slim_rel

        branch = sr["default_branch"] or "main"
        app_cfg = curated_meta.get(full_name.lower()) or {}
        app_id = str(app_cfg.get("id") or re.sub(r"[^a-z0-9-]+", "-", name.lower()))
        hints = list(app_cfg.get("logoHints") or [app_id, "logo", "icon"])
        explicit_logo = str(app_cfg.get("githubLogoPath") or "")

        if explicit_logo:
            logos_map[full_name] = select_best_logo_url(full_name, branch, [], app_id, hints, explicit_logo)
        else:
            t_st, t_data = fetch(
                f"https://api.github.com/repos/{full_name}/git/trees/{urllib.parse.quote(branch, safe='')}?recursive=1"
            )
            if t_st == 200 and isinstance(t_data, dict):
                logo_url = select_best_logo_url(full_name, branch, t_data.get("tree") or [], app_id, hints)
                if logo_url:
                    logos_map[full_name] = logo_url

    now_iso = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    payload = {
        "schemaVersion": 1,
        "syncedAt": now_iso,
        "owner": owner,
        "repos": repos_slim,
        "releases": releases_map,
        "logos": logos_map,
    }
    return payload, f"Synced {len(repos_slim)} repos, {len(releases_map)} releases, {len(logos_map)} logos."


def catalog_content_fingerprint(payload: Dict[str, Any]) -> str:
    """Deterministic fingerprint excluding syncedAt so empty cron runs create 0 git diff."""
    stripped = {
        "schemaVersion": payload.get("schemaVersion", 1),
        "owner": payload.get("owner", ""),
        "repos": payload.get("repos", []),
        "releases": payload.get("releases", {}),
        "logos": payload.get("logos", {}),
    }
    return json.dumps(stripped, ensure_ascii=False, sort_keys=True, separators=(",", ":"))


def atomic_write_json(path: str, payload: Dict[str, Any]) -> None:
    parent = os.path.dirname(os.path.abspath(path))
    os.makedirs(parent, exist_ok=True)
    fd, tmp_path = tempfile.mkstemp(prefix=".live_cat_", suffix=".tmp", dir=parent)
    try:
        with os.fdopen(fd, "w", encoding="utf-8", newline="\n") as f:
            json.dump(payload, f, ensure_ascii=False, indent=2)
            f.write("\n")
        os.replace(tmp_path, path)
    except Exception:
        if os.path.exists(tmp_path):
            os.remove(tmp_path)
        raise


def run_self_test() -> None:
    """Offline deterministic unit test with mocked GitHub API responses."""
    apps_payload = json.load(open(APPS_JSON_PATH, encoding="utf-8"))
    mock_db = {
        "https://api.github.com/users/RinPT95/repos?type=owner&sort=updated&per_page=100": (
            200,
            [
                {"name": "app", "full_name": "RinPT95/app", "fork": False, "archived": False, "private": False, "default_branch": "main", "pushed_at": "2026-12-21T01:00:00Z"},
                {"name": "RinFix", "full_name": "RinPT95/RinFix", "description": "RinFix Suite v2.0.2", "homepage": "", "fork": False, "archived": False, "private": False, "default_branch": "main", "pushed_at": "2026-12-21T02:00:00Z"},
                {"name": "RinNewTool", "full_name": "RinPT95/RinNewTool", "description": "New utility", "homepage": "https://rinpt95.github.io/RinNewTool/", "fork": False, "archived": False, "private": False, "default_branch": "main", "pushed_at": "2026-12-21T03:00:00Z"},
            ],
        ),
        "https://api.github.com/repos/RinPT95/RinFix/releases/latest": (
            200,
            {
                "tag_name": "v2.0.2",
                "published_at": "2026-12-21T02:10:00Z",
                "assets": [
                    {
                        "name": "RinFix_Office_Suite_v2.0.2.zip",
                        "browser_download_url": "https://github.com/RinPT95/RinFix/releases/download/v2.0.2/RinFix_Office_Suite_v2.0.2.zip",
                        "size": 34567,
                        "download_count": 42,
                        "digest": "sha256:" + ("a" * 64),
                    }
                ],
            },
        ),
        "https://api.github.com/repos/RinPT95/RinFix/git/trees/main?recursive=1": (
            200,
            {"tree": [{"type": "blob", "path": "assets/rinfix_logo.png", "size": 12000}]},
        ),
        "https://api.github.com/repos/RinPT95/RinNewTool/releases/latest": (404, None),
        "https://api.github.com/repos/RinPT95/RinNewTool/releases?per_page=1": (200, []),
        "https://api.github.com/repos/RinPT95/RinNewTool/git/trees/main?recursive=1": (
            200,
            {"tree": [{"type": "blob", "path": "assets/logo.svg", "size": 2100}]},
        ),
    }

    def mock_fetch(u: str) -> Tuple[int, Any]:
        return mock_db.get(u, (404, None))

    cat, msg = build_catalog_payload(apps_payload, fetcher=mock_fetch)
    assert cat is not None, f"Mock sync failed: {msg}"
    repo_names = [r["name"] for r in cat["repos"]]
    assert "app" not in repo_names, "Ignored repo 'app' leaked into catalog"
    assert repo_names == ["RinFix", "RinNewTool"], f"Unexpected repos: {repo_names}"
    assert cat["releases"]["RinPT95/RinFix"]["tag_name"] == "v2.0.2"
    assert cat["logos"]["RinPT95/RinFix"].endswith("/assets/rinfix_logo.png")
    assert cat["logos"]["RinPT95/RinNewTool"].endswith("/assets/logo.svg")
    fp1 = catalog_content_fingerprint(cat)
    cat2 = dict(cat, syncedAt="2099-01-01T00:00:00Z")
    assert fp1 == catalog_content_fingerprint(cat2), "Fingerprint must ignore syncedAt"
    print(f"SYNC_CATALOG SELFTEST PASSED: {msg}")


def main() -> int:
    parser = argparse.ArgumentParser(description="Sync RinApp catalog from GitHub")
    parser.add_argument("--self-test", action="store_true", help="Run offline mocked unit tests")
    parser.add_argument("--allow-offline", action="store_true", help="Exit 0 gracefully if network/API is unavailable")
    parser.add_argument("--only-if-changed", action="store_true", help="Skip rewriting live-catalog.json if unchanged")
    args = parser.parse_args()

    if args.self_test:
        run_self_test()
        return 0

    try:
        apps_payload = json.load(open(APPS_JSON_PATH, encoding="utf-8"))
        token = os.environ.get("GITHUB_TOKEN", "").strip()
        new_cat, msg = build_catalog_payload(apps_payload, token=token)
    except Exception as exc:
        print(f"[WARN] Unexpected sync error: {exc}", file=sys.stderr)
        return 0 if args.allow_offline else 1
    if new_cat is None:
        print(f"[WARN] {msg}", file=sys.stderr)
        return 0 if args.allow_offline else 1

    if args.only_if_changed and os.path.exists(LIVE_CATALOG_PATH):
        try:
            old_cat = json.load(open(LIVE_CATALOG_PATH, encoding="utf-8"))
            if catalog_content_fingerprint(old_cat) == catalog_content_fingerprint(new_cat):
                print(f"[UNCHANGED] {msg}")
                return 0
        except Exception:
            pass

    atomic_write_json(LIVE_CATALOG_PATH, new_cat)
    print(f"[UPDATED] {msg} -> {LIVE_CATALOG_PATH}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
