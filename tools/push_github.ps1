$ErrorActionPreference = 'Continue'
try {
    [Console]::InputEncoding  = [System.Text.Encoding]::UTF8
    [Console]::OutputEncoding = [System.Text.Encoding]::UTF8
    [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
} catch {}

if ($PSScriptRoot) {
    $rootDir = Split-Path -Parent $PSScriptRoot
} else {
    $rootDir = (Get-Location).Path
}
Set-Location -LiteralPath $rootDir

$ghUser = "RinPT95"
$ghRepo = "app"
$verFile = Join-Path $rootDir "VERSION"
$curVer = "12.0.0"
if (Test-Path -LiteralPath $verFile) {
    $vRaw = [System.IO.File]::ReadAllText($verFile, [System.Text.Encoding]::UTF8).Trim()
    if ($vRaw) { $curVer = $vRaw }
}

function Find-ExePath {
    param([string]$CmdName, [string[]]$ExtraPaths)
    $cmd = Get-Command $CmdName -ErrorAction SilentlyContinue
    if ($cmd -and $cmd.Source -and (Test-Path -LiteralPath $cmd.Source)) {
        return $cmd.Source
    }
    foreach ($p in $ExtraPaths) {
        if ($p -and (Test-Path -LiteralPath $p)) {
            return $p
        }
    }
    return $null
}

function Get-ShortenedUrl {
    param([string]$LongUrl)
    $encoded = [System.Uri]::EscapeDataString($LongUrl)
    $endpoints = @(
        "https://is.gd/create.php?format=simple&url=$encoded",
        "https://v.gd/create.php?format=simple&url=$encoded"
    )
    foreach ($ep in $endpoints) {
        try {
            $resp = Invoke-RestMethod -Uri $ep -Method Get -TimeoutSec 10
            if ($resp) {
                $clean = ([string]$resp).Trim()
                if ($clean -match '^https?://') {
                    return $clean
                }
            }
        } catch {}
    }
    return ""
}

function Update-SavedShortUrl {
    param([string]$AppsJsonPath, [string]$PrimaryUrl, [string]$ShortUrl)
    if (-not (Test-Path -LiteralPath $AppsJsonPath)) { return $false }
    try {
        $utf8NoBom = New-Object System.Text.UTF8Encoding($false)
        $raw = [System.IO.File]::ReadAllText($AppsJsonPath, [System.Text.Encoding]::UTF8)
        $obj = $raw | ConvertFrom-Json
        $changed = $false
        if ($PrimaryUrl -and $obj.site.primaryUrl -ne $PrimaryUrl) {
            $obj.site.primaryUrl = $PrimaryUrl
            $changed = $true
        }
        if ($ShortUrl -and $obj.site.shortUrl -ne $ShortUrl) {
            $obj.site.shortUrl = $ShortUrl
            $changed = $true
        }
        if ($changed) {
            $jsonOut = $obj | ConvertTo-Json -Depth 12
            [System.IO.File]::WriteAllText($AppsJsonPath, $jsonOut + "`n", $utf8NoBom)
            return $true
        }
    } catch {}
    return $false
}

Write-Host "============================================================================" -ForegroundColor Cyan
Write-Host "  XUAT BAN WEBSITE RINAPP v$curVer LEN GITHUB PAGES & TAO LINK NGAN 1-CLICK" -ForegroundColor Cyan
Write-Host "  Ban quyen : Copyright (c) - Tien Pham - BQLDA DTXD Cong trinh Nong Nghiep TP Dong Nai" -ForegroundColor White
Write-Host "  Kho dich  : https://github.com/$ghUser/$ghRepo" -ForegroundColor White
Write-Host "  Link ngan : https://rinpt95.github.io/$ghRepo" -ForegroundColor Green
Write-Host "============================================================================" -ForegroundColor Cyan
Write-Host ""

if ($rootDir -match 'OneDrive') {
    Write-Host "[LUU Y] Thu muc hien tai dang nam trong OneDrive ($rootDir)." -ForegroundColor Yellow
    Write-Host "        Neu gap loi khoa tep (WinError 5), hay chep thu muc ra D:\rinapp-ap-net roi chay lai." -ForegroundColor Yellow
    Write-Host ""
}

$gitCandidates = @(
    "C:\Program Files\Git\cmd\git.exe",
    "C:\Program Files\Git\bin\git.exe",
    "C:\Program Files (x86)\Git\cmd\git.exe"
)
if ($env:LOCALAPPDATA) { $gitCandidates += (Join-Path $env:LOCALAPPDATA "Programs\Git\cmd\git.exe") }
if ($env:USERPROFILE)  { $gitCandidates += (Join-Path $env:USERPROFILE "scoop\shims\git.exe") }

$gitExe = Find-ExePath -CmdName "git" -ExtraPaths $gitCandidates
if (-not $gitExe) {
    Write-Host "[LOI] May tinh chua cai Git for Windows!" -ForegroundColor Red
    Write-Host "      Tai va cai Git tai: https://git-scm.com/download/win" -ForegroundColor Yellow
    Write-Host "      Hoac chay XUAT_BAN_ONLINE_MIEN_PHI.bat -> chon [2] Netlify Drop khong can Git." -ForegroundColor Yellow
    exit 1
}

$ghCandidates = @(
    "C:\Program Files\GitHub CLI\gh.exe",
    "C:\Program Files (x86)\GitHub CLI\gh.exe"
)
if ($env:LOCALAPPDATA) { $ghCandidates += (Join-Path $env:LOCALAPPDATA "Programs\GitHub CLI\gh.exe") }
$ghExe = Find-ExePath -CmdName "gh" -ExtraPaths $ghCandidates

$inRepo = Read-Host "Nhan Enter de xuat ban len link ngan [https://rinpt95.github.io/$ghRepo] hoac go ten kho khac"
if ($inRepo -and $inRepo.Trim() -ne "") {
    $cleanedRepo = ($inRepo.Trim() -replace '\.git$', '').Trim('/')
    if ($cleanedRepo -match 'github\.com/([^/]+)/([^/]+)') {
        $ghUser = $Matches[1]
        $ghRepo = $Matches[2]
    } elseif ($cleanedRepo -match '^([^/]+)/([^/]+)$') {
        $ghUser = $Matches[1]
        $ghRepo = $Matches[2]
    } else {
        $ghRepo = $cleanedRepo
    }
}

$ghRemote = "https://github.com/$ghUser/$ghRepo.git"
$pagesUrl = "https://$($ghUser.ToLower()).github.io/$ghRepo/"
$pagesShortDisplay = "https://$($ghUser.ToLower()).github.io/$ghRepo"

# Buoc 1: Kiem tra che do CNAME an toan (Mac dinh XOA CNAME o goc de link github.io chay ngay 100% khong loi DNS)
$rootCname = Join-Path $rootDir "CNAME"
$customCnameCfg = Join-Path $rootDir "config\CNAME.custom"
$useCustom = Read-Host "Ban co muon kich hoat ten mien rieng rinapp.ap.net (CHI chon Y khi da tro DNS CNAME)? [mac dinh N]"
if ($useCustom -match '^[yY]') {
    $dnsOk = $false
    try {
        $dnsRes = Resolve-DnsName -Name "rinapp.ap.net" -ErrorAction Stop
        if ($dnsRes) { $dnsOk = $true }
    } catch {}
    if (-not $dnsOk) {
        Write-Host "  [CANH BAO] Ten mien rinapp.ap.net CHUA tro DNS thanh cong!" -ForegroundColor Yellow
        Write-Host "             He thong tu dong GIU che do link mien phi $pagesShortDisplay de web khong bi loi khong truy cap duoc." -ForegroundColor Green
        if (Test-Path -LiteralPath $rootCname) { Remove-Item -LiteralPath $rootCname -Force }
    } else {
        if (Test-Path -LiteralPath $customCnameCfg) {
            Copy-Item -LiteralPath $customCnameCfg -Destination $rootCname -Force
        } else {
            [System.IO.File]::WriteAllText($rootCname, "rinapp.ap.net`n", (New-Object System.Text.UTF8Encoding($false)))
        }
        $pagesUrl = "https://rinapp.ap.net/"
        $pagesShortDisplay = "https://rinapp.ap.net"
        Write-Host "  -> Da bat ten mien rieng: https://rinapp.ap.net" -ForegroundColor Green
    }
} else {
    if (Test-Path -LiteralPath $rootCname) {
        Remove-Item -LiteralPath $rootCname -Force
    }
}

# Dam bao co tep .nojekyll de GitHub Pages khong chan tep tinh
$noJekyllPath = Join-Path $rootDir ".nojekyll"
if (-not (Test-Path -LiteralPath $noJekyllPath)) {
    [System.IO.File]::WriteAllText($noJekyllPath, "", (New-Object System.Text.UTF8Encoding($false)))
}

# Buoc 2: Chay bo tu kiem thu ky thuat truoc khi day (neu may co Python)
$pyExe = Find-ExePath -CmdName "python" -ExtraPaths @()
$selftestFile = Join-Path $rootDir "tools\selftest.py"
if ($pyExe -and (Test-Path -LiteralPath $selftestFile)) {
    Write-Host "[1/5] Dang chay tu kiem thu ky thuat (selftest.py)..." -ForegroundColor Cyan
    $stOut = & $pyExe $selftestFile 2>&1
    $stCode = $LASTEXITCODE
    $stOut | ForEach-Object { Write-Host "      $_" }
    if ($stCode -ne 0) {
        Write-Host "[LOI] Kiem thu selftest.py phat hien loi. Da dung day de bao ve web!" -ForegroundColor Red
        exit 1
    }
} else {
    Write-Host "[1/5] Bo qua selftest.py cuc bo (GitHub Actions se tu kiem tra tren may chu)." -ForegroundColor DarkGray
}

# Buoc 3: Tao link rut gon sieu ngan is.gd/v.gd va luu san vao data/apps.json truoc khi commit
Write-Host "[2/5] Dang tao link web rut gon sieu ngan cho moi thiet bi..." -ForegroundColor Cyan
$ultraShort = Get-ShortenedUrl -LongUrl $pagesUrl
$appsJsonPath = Join-Path $rootDir "data\apps.json"
if ($ultraShort) {
    Write-Host "      -> Da tao link rut gon: $ultraShort" -ForegroundColor Green
    [void](Update-SavedShortUrl -AppsJsonPath $appsJsonPath -PrimaryUrl $pagesUrl -ShortUrl $ultraShort)
} else {
    Write-Host "      -> Su dung link ngan chinh thuc: $pagesShortDisplay" -ForegroundColor Yellow
    [void](Update-SavedShortUrl -AppsJsonPath $appsJsonPath -PrimaryUrl $pagesUrl -ShortUrl "")
}

# Buoc 4: Khoi tao Git, danh tinh va kiem tra/khoi tao kho dich tren GitHub
Write-Host "[3/5] Dang chuan bi kho Git cuc bo va ket noi $ghRemote ..." -ForegroundColor Cyan
$gitDir = Join-Path $rootDir ".git"
if (-not (Test-Path -LiteralPath $gitDir)) {
    $initOut = & $gitExe init 2>&1
}

$curName = (& $gitExe config user.name 2>$null)
if (-not $curName) {
    & $gitExe config user.name "Tien Pham"
}
$curMail = (& $gitExe config user.email 2>$null)
if (-not $curMail) {
    & $gitExe config user.email "RinPT95@users.noreply.github.com"
}

& $gitExe branch -M main 2>$null
$existingOrigins = & $gitExe remote 2>$null
if ($existingOrigins -contains "origin") {
    & $gitExe remote set-url origin $ghRemote 2>$null
} else {
    & $gitExe remote add origin $ghRemote 2>$null
}

# Thu tu dong tao kho neu may da dang nhap GitHub CLI (gh) va kho chua ton tai
if ($ghExe) {
    $viewOut = & $ghExe repo view "$ghUser/$ghRepo" 2>&1
    if ($LASTEXITCODE -ne 0) {
        Write-Host "      Kho $ghUser/$ghRepo chua ton tai. Dang tu dong tao kho cong khai bang GitHub CLI..." -ForegroundColor Yellow
        $createOut = & $ghExe repo create "$ghUser/$ghRepo" --public --description "Kho phan mem RinApp - Copyright (c) Tien Pham - BQLDA DTXD Cong trinh Nong Nghiep TP Dong Nai" 2>&1
        if ($LASTEXITCODE -eq 0) {
            Write-Host "      -> Da tao kho cong khai https://github.com/$ghUser/$ghRepo thanh cong!" -ForegroundColor Green
        }
    }
}

& $gitExe add -A
$statusLines = & $gitExe status --porcelain
if ($statusLines) {
    $commitOut = & $gitExe commit -m "Deploy RinApp Portal v$curVer Final" 2>&1
} else {
    $commitOut = & $gitExe commit --allow-empty -m "Deploy RinApp Portal v$curVer Final" 2>&1
}

# Buoc 5: Day len GitHub (co co che tu xu ly loi chua tao kho hoac ket tai khoan Git cu)
Write-Host "[4/5] Dang day ma nguon len GitHub ($ghUser/$ghRepo)..." -ForegroundColor Cyan
$pushOut = & $gitExe push -u origin main --force 2>&1
$pushCode = $LASTEXITCODE

if ($pushCode -ne 0) {
    $pushText = ($pushOut | Out-String)
    Write-Host ""
    Write-Host "  [CAN XU LY NHANH] GitHub tra ve thong bao:" -ForegroundColor Yellow
    Write-Host "  $($pushText.Trim())" -ForegroundColor Gray
    Write-Host ""
    Write-Host "  Nguyen nhan thuong gap: (1) Chua tao kho '$ghRepo' tren GitHub, hoac (2) Ket tai khoan Git cu trong Windows." -ForegroundColor Yellow
    Write-Host "  -> Dang mo trang tao nhanh kho cong khai '$ghRepo' tren trinh duyet..." -ForegroundColor Cyan
    Start-Process "https://github.com/new?name=$ghRepo&visibility=public&description=Kho+phan+mem+RinApp+-+Tien+Pham"

    $clearCred = Read-Host "  Ban co muon xoa tai khoan Git cu luu trong Windows Credential de dang nhap lai '$ghUser'? [Y/N, mac dinh N]"
    if ($clearCred -match '^[yY]') {
        $cmdKeyOut = & cmdkey /delete:git:https://github.com 2>&1
        Write-Host "  -> Da xoa Credential cu. Khi cua so dang nhap GitHub hien ra, hay dang nhap tai khoan $ghUser." -ForegroundColor Green
    }

    [void](Read-Host "  Sau khi bam [Create repository] tren trinh duyet xong, nhan Enter tai day de day lai ngay")
    $pushOut2 = & $gitExe push -u origin main --force 2>&1
    $pushCode = $LASTEXITCODE
    if ($pushCode -ne 0) {
        Write-Host ($pushOut2 | Out-String) -ForegroundColor Red
        Write-Host "[LOI] Van chua day duoc len $ghRemote. Kiem tra lai quyen tai khoan $ghUser hoac dung Netlify Drop." -ForegroundColor Red
        exit 1
    }
}

# Buoc 6: Tu dong bat GitHub Pages sang che do GitHub Actions neu co gh CLI
Write-Host "[5/5] Dang kich hoat che do xuat ban tu dong GitHub Pages..." -ForegroundColor Cyan
if ($ghExe) {
    $pagesEnable = & $ghExe api -X POST "repos/$ghUser/$ghRepo/pages" -f build_type=workflow 2>&1
    if ($LASTEXITCODE -ne 0) {
        $pagesUpdate = & $ghExe api -X PUT "repos/$ghUser/$ghRepo/pages" -f build_type=workflow 2>&1
    }
}

$bestShareLink = if ($ultraShort) { $ultraShort } else { $pagesShortDisplay }
try { Set-Clipboard -Value $bestShareLink } catch {}

Write-Host ""
Write-Host "============================================================================" -ForegroundColor Green
Write-Host "  XUAT BAN THANH CONG 100%! WEBSITE SAN SANG TREN MOI MAY TINH & DIEN THOAI" -ForegroundColor Green
Write-Host "============================================================================" -ForegroundColor Green
Write-Host "  1. Link Web ngan chinh thuc : $pagesShortDisplay" -ForegroundColor White
if ($ultraShort) {
    Write-Host "  2. Link rut gon sieu ngan   : $ultraShort" -ForegroundColor Cyan
}
Write-Host "  3. Da sao chep san vao Bo nho tam (Ctrl+V de dan gui Zalo / Messenger ngay)!" -ForegroundColor Green
Write-Host ""
Write-Host "  * Luu y lan dau tien tao kho moi: Neu sau 60 giay mo link chua len ngay," -ForegroundColor Yellow
Write-Host "    mo https://github.com/$ghUser/$ghRepo/settings/pages -> muc Source chon [GitHub Actions]." -ForegroundColor Yellow
Write-Host "============================================================================" -ForegroundColor Green

$openNow = Read-Host "Nhan Enter de mo trang theo doi xuat ban & xem web ngay (hoac go N de dong)"
if ($openNow -notmatch '^[nN]') {
    Start-Process "https://github.com/$ghUser/$ghRepo/actions"
    Start-Process $pagesUrl
}
