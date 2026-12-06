# Đóng gói tệp .zip bản Chrome (Edge, Brave, Cốc Cốc) để gửi cài thủ công (Load unpacked)
$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$manifestObj = Get-Content (Join-Path $root "manifest.json") -Raw -Encoding UTF8 | ConvertFrom-Json
$version = $manifestObj.version

# Xóa trường riêng của Firefox để Chrome không báo cảnh báo
$manifestObj.PSObject.Properties.Remove("browser_specific_settings")
$chromeManifestJson = $manifestObj | ConvertTo-Json -Depth 10

$distDir = Join-Path $root "dist"
$stagingFolderName = "Member-Emoji-Downloader-Chrome"
$stagingDir = Join-Path $distDir $stagingFolderName
if (Test-Path $stagingDir) {
    Remove-Item $stagingDir -Recurse -Force
}
New-Item -ItemType Directory -Force -Path (Join-Path $stagingDir "icons") | Out-Null

# Ghi manifest.json bản Chrome (UTF-8 không BOM)
[System.IO.File]::WriteAllText(
    (Join-Path $stagingDir "manifest.json"),
    $chromeManifestJson,
    (New-Object System.Text.UTF8Encoding($false))
)

# Copy mã nguồn và icon
foreach ($file in @("popup.html", "popup.js", "content.js", "icons\icon-16.png", "icons\icon-48.png", "icons\icon-128.png")) {
    Copy-Item (Join-Path $root $file) (Join-Path $stagingDir $file) -Force
}

# Thêm file hướng dẫn ngắn cho người nhận
$readmeText = @"
HUONG DAN CAI DAT (Chrome / Edge / Brave / Coc Coc)
===================================================
1. Giai nen file .zip nay ra mot thu muc co dinh (khong xoa thu muc sau khi cai).
2. Mo trinh duyet, go vao thanh dia chi:
   - Chrome / Coc Coc / Brave: chrome://extensions
   - Edge: edge://extensions
3. Bat cong tac "Che do danh cho nha phat trien" (Developer mode) o goc tren ben phai.
4. Bam nut "Tai tien ich da giai nen" (Load unpacked) -> chon thu muc "Member-Emoji-Downloader-Chrome".

CACH SU DUNG
============
1. Mo kenh YouTube bat ky -> bam nut "Tham gia" (Join) hoac mo bang "Dac quyen cua ban" (neu da la hoi vien).
2. Bam bieu tuong Extension tren thanh cong cu de xem va tai tung anh hoac "Tai tat ca".
3. Anh 512x512 se tu dong luu vao: Downloads/<Ten kenh>/<Ten kenh>_emoji_01.png

Luu y: Neu trinh duyet hoi noi luu cho tung file khi bam "Tai tat ca", hay tat tuy chon
"Hoi vi tri luu truoc khi tai xuong tung tep" trong Cai dat -> Tep da tai xuong.
"@

[System.IO.File]::WriteAllText(
    (Join-Path $stagingDir "HUONG-DAN-CAI-DAT.txt"),
    $readmeText,
    (New-Object System.Text.UTF8Encoding($false))
)

$zipPath = Join-Path $distDir "member-emoji-downloader-chrome-$version.zip"
if (Test-Path $zipPath) {
    Remove-Item $zipPath -Force
}

Compress-Archive -Path $stagingDir -DestinationPath $zipPath -CompressionLevel Optimal
Remove-Item $stagingDir -Recurse -Force

Write-Host "Đã đóng gói bản Chrome thành công: $zipPath" -ForegroundColor Green
