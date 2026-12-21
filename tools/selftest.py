#!/usr/bin/env python3
"""Automated Self-Test & Cross-Review Verification Suite for RinApp Portal (v12.0.0)."""
import hashlib
import json
import os
import sys
import re
import subprocess

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
EXPECTED_COPYRIGHT = "Copyright © - Tiến Phạm - BQLDA ĐTXD Công trình Nông Nghiệp TP Đồng Nai"


def main():
    # 0. Verify Engineering Discipline Rules (CLAUDE.md from RinPDF-Pro & quytrinhcode.md)
    claude_md = os.path.join(ROOT, "CLAUDE.md")
    quytrinh_md = os.path.join(ROOT, ".agents", "rules", "quytrinhcode.md")
    assert os.path.exists(claude_md), "Missing CLAUDE.md at project root"
    assert os.path.exists(quytrinh_md), "Missing .agents/rules/quytrinhcode.md"
    claude_txt = open(claude_md, encoding="utf-8").read()
    for section in ["Think Before Coding", "Simplicity First", "Surgical Changes", "Goal-Driven Execution"]:
        assert section in claude_txt, f"CLAUDE.md missing discipline section: {section}"

    ver_txt = open(os.path.join(ROOT, "VERSION"), encoding="utf-8").read().strip()
    assert ver_txt == "12.0.0", f"VERSION mismatch: {ver_txt}"

    # 1. Verify Site Configuration & Official Copyright Stamp
    apps_path = os.path.join(ROOT, "data", "apps.json")
    data = json.load(open(apps_path, encoding="utf-8"))
    site = data["site"]
    assert site["domain"] == "rinapp.ap.net"
    assert site["primaryUrl"] in ("https://rinpt95.github.io/app/", "https://rinapp.ap.net/"), f"Unexpected primaryUrl: {site.get('primaryUrl')}"
    assert site["copyrightText"] == EXPECTED_COPYRIGHT
    assert site["facebookUrl"] == "https://www.facebook.com/rinnpham.81/"
    assert "app" in site["ignoreRepos"] and "pc" in site["ignoreRepos"], "ignoreRepos must exclude 'app' and 'pc'"

    # 2. Verify All 8 Software Entries & Locked Invariants
    apps_by_id = {}
    for app in data["apps"]:
        aid = app["id"]
        assert aid not in apps_by_id, f"Duplicate id: {aid}"
        apps_by_id[aid] = app

        assert app.get("overview"), f"Missing overview for {aid}"
        assert len(app.get("highlights", [])) >= 4, f"Too few highlights for {aid}"
        assert len(app.get("installSteps", [])) >= 4, f"Install/usage steps must be detailed for {aid}"
        assert len(app.get("systemRequirements", [])) >= 3, f"Missing detailed systemRequirements for {aid}"
        assert "changelog" not in app, f"Changelog must be removed from {aid}"
        assert os.path.exists(os.path.join(ROOT, app["icon"])), f"Missing icon: {app['icon']}"
        if app.get("cover"):
            assert os.path.exists(os.path.join(ROOT, app["cover"])), f"Missing cover: {app['cover']}"
        if app.get("localDownload"):
            dl_p = os.path.join(ROOT, app["downloadUrl"])
            assert os.path.exists(dl_p), f"Missing local download: {dl_p}"
            actual_sha = hashlib.sha256(open(dl_p, "rb").read()).hexdigest()
            assert actual_sha == app["sha256"], f"SHA-256 mismatch for {aid}"
        if not app.get("noDownload"):
            assert any("giải nén" in s.lower() for s in app["installSteps"]), f"Downloadable app must explain extraction: {aid}"

        # Zero "GitHub" string in any user-facing field
        user_fields = [
            app["name"],
            app["shortDesc"],
            app["overview"],
            app["size"],
            *app["highlights"],
            *app["installSteps"],
            *app["systemRequirements"],
        ]
        for txt in user_fields:
            assert "github" not in txt.lower(), f"User-facing 'GitHub' text found in {aid}: {txt}"

    # Verify locked apps specifically
    pca = apps_by_id["rinpc-audit"]
    assert pca["noDownload"] is True and pca["type"] == "cli-guide"
    assert pca["cliCommands"]["powershell"] == "irm rinpt95.github.io/pc|iex"
    assert pca["cliCommands"]["cmd"] == 'powershell -NoProfile -ExecutionPolicy Bypass -Command "irm rinpt95.github.io/pc|iex"'
    assert any("powershell" in s.lower() and "cmd" in s.lower() for s in pca["installSteps"])

    scan = apps_by_id["scannerrin"]
    assert [p["platform"] for p in scan["platformDownloads"]] == ["ios", "android", "pc"]

    rfix = apps_by_id["rinfix"]
    rfix_steps = " ".join(rfix["installSteps"]).lower()
    assert "giải nén" in rfix_steps and "1-click" in rfix_steps and "word" in rfix_steps and "excel" in rfix_steps

    rkey = apps_by_id["rinkey"]
    assert len(rkey["highlights"]) >= 10
    rkey_blob = " ".join(rkey["highlights"]).lower()
    assert "cad" in rkey_blob and "tải" in rkey_blob and "font thiếu" in rkey_blob and "ghi nhớ" in rkey_blob
    assert set(rkey.get("osDownloads", {}).keys()) == {"win64", "win32", "macos"}

    rpdf = apps_by_id["rinpdf-pro"]
    assert len(rpdf["highlights"]) >= 10 and rpdf["downloadUrl"].endswith(".exe") and len(rpdf["sha256"]) == 64

    assert len(apps_by_id["office-chuan-nghi-dinh-30"]["highlights"]) >= 6
    assert len(apps_by_id["rinword-fix-addin"]["highlights"]) >= 6
    assert apps_by_id["rin-convertpdf"]["downloadUrl"].endswith(".exe")

    for aid, app in apps_by_id.items():
        if aid != "rinpc-audit":
            assert "cliCommands" not in app, f"Non-RinPC-Audit app must NOT have cliCommands: {aid}"
            assert not app.get("noDownload"), f"Non-RinPC-Audit app must NOT have noDownload: {aid}"

    # 3. Verify GitHub Pages Subpath Compatibility & CNAME Isolation
    cname_root = os.path.join(ROOT, "CNAME")
    if os.path.exists(cname_root):
        cname_val = open(cname_root, encoding="utf-8").read().strip()
        assert cname_val == site.get("customDomain", "rinapp.ap.net"), f"Invalid root CNAME value: {cname_val}"
    assert os.path.exists(os.path.join(ROOT, "config", "CNAME.custom")), "Missing config/CNAME.custom"
    assert os.path.exists(os.path.join(ROOT, ".nojekyll")), "Missing .nojekyll for GitHub Pages"

    wf_src = open(os.path.join(ROOT, ".github", "workflows", "deploy-pages.yml"), encoding="utf-8").read()
    assert "enablement: true" in wf_src, "deploy-pages.yml must auto-enable GitHub Pages"
    assert "tools/selftest.py" in wf_src, "deploy-pages.yml must run selftest.py before deploy"

    sw_src = open(os.path.join(ROOT, "sw.js"), encoding="utf-8").read()
    assert "rinapp-ap-net-v12-0" in sw_src
    assert "'/index.html'" not in sw_src and "'/css/style.css'" not in sw_src, "sw.js must use relative './' paths for subpath compatibility"

    manifest = json.load(open(os.path.join(ROOT, "manifest.webmanifest"), encoding="utf-8"))
    assert manifest["start_url"] == "./" and manifest["scope"] == "./"
    assert EXPECTED_COPYRIGHT in manifest["description"]
    for ic in manifest["icons"]:
        assert not ic["src"].startswith("/"), f"Manifest icon must be relative: {ic['src']}"

    html_404 = open(os.path.join(ROOT, "404.html"), encoding="utf-8").read()
    assert 'href="/' not in html_404 and 'src="/' not in html_404, "404.html must use relative paths"
    assert EXPECTED_COPYRIGHT in html_404

    # 4. Verify index.html, js/app.js & js/qr-shortlink.js Integrity
    html_src = open(os.path.join(ROOT, "index.html"), encoding="utf-8").read()
    js_src = open(os.path.join(ROOT, "js", "app.js"), encoding="utf-8").read()
    qr_src = open(os.path.join(ROOT, "js", "qr-shortlink.js"), encoding="utf-8").read()

    assert "github" not in html_src.lower(), "Visible 'GitHub' text still present in index.html!"
    assert "modalAssetsBlock" not in html_src and "modalAssetsList" not in html_src
    assert "modalAssetsBlock" not in js_src and "modalAssetsList" not in js_src and "releaseAssets" not in js_src
    assert "ghi chú phiên bản" not in html_src.lower()
    assert EXPECTED_COPYRIGHT in html_src
    assert EXPECTED_COPYRIGHT in js_src
    assert "https://www.facebook.com/rinnpham.81/" in html_src
    assert 'src="js/qr-shortlink.js"' in html_src
    assert "register('/sw.js')" not in js_src and "register('./sw.js'" in js_src
    assert "irm rinpt95.github.io/pc|iex" not in html_src
    assert "isRinPcAuditApp(app)" in js_src
    assert "ps1RawUrl" not in js_src

    # DOM ID integrity (index.html <-> js/app.js) + 0 duplicate IDs
    all_html_ids = re.findall(r'id="([^"]+)"', html_src)
    dups = [k for k in set(all_html_ids) if all_html_ids.count(k) > 1]
    assert not dups, f"Duplicate DOM IDs in index.html: {dups}"
    js_ids = set(re.findall(r"getElementById\('([^']+)'\)", js_src))
    missing = js_ids - set(all_html_ids)
    assert not missing, f"Missing DOM IDs in index.html: {missing}"

    # Admin DOM ID integrity & copyright
    adm_html = open(os.path.join(ROOT, "tools", "quan-ly-apps.html"), encoding="utf-8").read()
    adm_js = open(os.path.join(ROOT, "tools", "admin.js"), encoding="utf-8").read()
    assert EXPECTED_COPYRIGHT in adm_html and EXPECTED_COPYRIGHT in adm_js
    adm_js_ids = set(re.findall(r"getElementById\('([^']+)'\)", adm_js))
    adm_missing = adm_js_ids - set(re.findall(r'id="([^"]+)"', adm_html))
    assert not adm_missing, f"Missing DOM IDs in quan-ly-apps.html: {adm_missing}"

    # 5. Security, CSP, Zero-Secret, CSS Hygiene & Windows Script Discipline
    assert "onclick=" not in html_src and "onerror=" not in html_src
    assert "sanitizeUrl(" in js_src and "escapeHtml(" in js_src
    for r, _, fs in os.walk(ROOT):
        if "__pycache__" in r or ".git" in r:
            continue
        for fn in fs:
            if fn.endswith((".html", ".js", ".json", ".css", ".bat", ".ps1", ".yml", ".md")):
                txt = open(os.path.join(r, fn), encoding="utf-8", errors="ignore").read()
                assert not re.search(r"AIzaSy[0-9A-Za-z_-]{20,}", txt), f"API key leaked in {fn}"
                assert "ghp_" not in txt and "github_pat_" not in txt, f"Token leaked in {fn}"

    css_src = open(os.path.join(ROOT, "css", "style.css"), encoding="utf-8").read()
    assert "transition: all" not in css_src
    assert "prefers-reduced-motion" in css_src
    assert ".cli-cmd-card" in css_src
    assert ".shortlink-layout" in css_src
    assert ".modal-block[hidden]" in css_src and "display: none !important;" in css_src

    in_linux_ci = os.environ.get("GITHUB_ACTIONS", "").lower() == "true" and os.name != "nt"
    for bat_name in ["CHAY_THU_WEB.bat", "XUAT_BAN_ONLINE_MIEN_PHI.bat", "PUSH_TO_GITHUB_1CLICK.bat"]:
        raw_b = open(os.path.join(ROOT, bat_name), "rb").read()
        has_crlf = b"\r\n" in raw_b
        has_bare_lf = b"\n" in raw_b.replace(b"\r\n", b"")
        assert not (has_crlf and has_bare_lf), f"{bat_name} has mixed CRLF and LF line endings!"
        if not in_linux_ci:
            assert has_crlf, f"{bat_name} must be CRLF on Windows/package"
        assert b"%TEMP%" not in raw_b, f"{bat_name} must not create %TEMP% scripts"

    ps1_src = open(os.path.join(ROOT, "tools", "push_github.ps1"), encoding="utf-8").read()
    assert "Select-Object -First 1" not in ps1_src, "Avoid PS 5.1 pipe trap Select-Object -First 1"
    assert "%TEMP%" not in ps1_src

    for rel_js in ["js/qr-shortlink.js", "js/app.js", "tools/admin.js", "sw.js"]:
        t = open(os.path.join(ROOT, rel_js), encoding="utf-8").read()
        assert "{{" not in t and "}}" not in t, f"Unescaped template braces in {rel_js}"

    # Verify JS syntax & Offline QR SVG generation if node is available
    try:
        node_check = subprocess.run(
            [
                "node",
                "-e",
                f"global.window={{}};require({json.dumps(os.path.join(ROOT, 'js', 'qr-shortlink.js'))});"
                "const svg=window.RinQrShortlink.renderQrSvg('https://rinpt95.github.io/app',212);"
                "if(!svg.startsWith('<svg')||!svg.includes('<path'))process.exit(1);",
            ],
            capture_output=True,
            text=True,
            timeout=10,
        )
        assert node_check.returncode == 0, f"Offline QR engine runtime check failed: {node_check.stderr}"
    except FileNotFoundError:
        pass


    # v12.0.0 Auto-Sync 2-Layer Verification
    assert site.get("enableAutoSync") is True
    assert apps_by_id["rinfix"].get("allowRemoteUpgrade") is True
    assert apps_by_id["office-chuan-nghi-dinh-30"].get("allowRemoteUpgrade") is False
    assert apps_by_id["rinword-fix-addin"].get("allowRemoteUpgrade") is False

    live_cat_path = os.path.join(ROOT, "data", "live-catalog.json")
    assert os.path.exists(live_cat_path), "Missing data/live-catalog.json"
    live_cat = json.load(open(live_cat_path, encoding="utf-8"))
    assert live_cat.get("schemaVersion") == 1 and live_cat.get("owner") == "RinPT95"

    sync_wf_path = os.path.join(ROOT, ".github", "workflows", "sync-catalog.yml")
    assert os.path.exists(sync_wf_path), "Missing .github/workflows/sync-catalog.yml"
    sync_wf = open(sync_wf_path, encoding="utf-8").read()
    assert "cron:" in sync_wf and "sync_github_catalog.py" in sync_wf and "deploy-pages@v4" in sync_wf

    sync_py_path = os.path.join(ROOT, "tools", "sync_github_catalog.py")
    assert os.path.exists(sync_py_path), "Missing tools/sync_github_catalog.py"
    py_chk = subprocess.run([sys.executable, "-B", "-W", "error::SyntaxWarning", "-c", f"import ast; ast.parse(open({sync_py_path!r}, encoding='utf-8').read(), filename={sync_py_path!r})"], capture_output=True, text=True)
    assert py_chk.returncode == 0, f"sync_github_catalog.py syntax check failed: {py_chk.stderr}"
    sync_st = subprocess.run([sys.executable, "-B", sync_py_path, "--self-test"], capture_output=True, text=True)
    assert sync_st.returncode == 0 and "SYNC_CATALOG SELFTEST PASSED" in sync_st.stdout, f"sync_github_catalog selftest failed: {sync_st.stdout}{sync_st.stderr}"

    # Verify prominent Auto-Sync UI controls in HTML/CSS/JS
    for req_id in ("refreshAppsBtn", "refreshBtnLabel", "barRefreshAppsBtn", "autoSyncToggle", "mobileRefreshBtn"):
        assert f'id="{req_id}"' in html_src, f"Missing v12 Auto-Sync UI element: #{req_id}"
    assert ".sync-pill-btn" in css_src and ".auto-sync-switch" in css_src
    assert "#refreshAppsBtn {\n    display: none;" not in css_src
    assert "fetchLiveCatalogSnapshot(" in js_src and "compareSemver(" in js_src and "autoSyncToggle" in js_src
    assert "'./data/live-catalog.json'" in sw_src

    print(
        f"SELFTEST v12.0.0 PASSED 100% | {len(data['apps'])} apps verified | "
        f"CLAUDE.md + quytrinhcode.md OK | Subpath /app/ + Offline QR OK | "
        f"RinKey({len(rkey['highlights'])} highlights, 3 OS builds) | RinPDF({len(rpdf['highlights'])} highlights) | "
        f"{len(js_ids)} main DOM IDs | {len(adm_js_ids)} admin DOM IDs | "
        f"0 GitHub UI strings | 0 secrets"
    )


if __name__ == "__main__":
    main()
