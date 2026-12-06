# Đóng gói tệp .zip chuẩn để nộp lên Firefox Add-ons (AMO)
$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$manifest = Get-Content (Join-Path $root "manifest.json") -Raw | ConvertFrom-Json
$version = $manifest.version

$distDir = Join-Path $root "dist"
New-Item -ItemType Directory -Force -Path $distDir | Out-Null

$zipPath = Join-Path $distDir "member-emoji-downloader-firefox-$version.zip"
if (Test-Path $zipPath) {
    Remove-Item $zipPath -Force
}

Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

$filesToPack = @(
    "manifest.json",
    "popup.html",
    "popup.js",
    "content.js",
    "icons/icon-16.png",
    "icons/icon-48.png",
    "icons/icon-128.png"
)

$zip = [System.IO.Compression.ZipFile]::Open($zipPath, [System.IO.Compression.ZipArchiveMode]::Create)
try {
    foreach ($relPath in $filesToPack) {
        $fullPath = Join-Path $root ($relPath -replace '/', '\')
        if (-not (Test-Path $fullPath)) {
            throw "Thiếu tệp bắt buộc: $relPath"
        }
        # Dùng dấu '/' chuẩn POSIX để AMO validator trên Linux nhận đúng đường dẫn
        [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile(
            $zip,
            $fullPath,
            $relPath,
            [System.IO.Compression.CompressionLevel]::Optimal
        ) | Out-Null
    }
} finally {
    $zip.Dispose()
}

Write-Host "Đã đóng gói thành công: $zipPath" -ForegroundColor Green
