<#
.SYNOPSIS
  Kiểm tra & khởi tạo môi trường Workspace ("Ê Đít Tơ") trên máy mới.
.DESCRIPTION
  Toàn bộ 35 kỹ năng Motion Video & YouTube SEO đã nằm sẵn trong .\.agents\skills\ (Workspace-Only,
  KHÔNG sao chép vào thư mục Global ~/.gemini/config/skills/).
  Script này chỉ kiểm tra danh sách skill và cài node_modules (FFmpeg/FFprobe) cho
  .\.agents\skills\motion-studio\ nếu thư mục đó chưa được cài đặt.
#>

$ErrorActionPreference = "Stop"

$RepoRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$WorkspaceSkillsDir = Join-Path $RepoRoot ".agents\skills"
$MotionStudioDir = Join-Path $WorkspaceSkillsDir "motion-studio"

if (-not (Test-Path $WorkspaceSkillsDir)) {
  Write-Error "Không tìm thấy thư mục .agents\skills tại: $WorkspaceSkillsDir"
  exit 1
}

$skillFolders = Get-ChildItem -Path $WorkspaceSkillsDir -Directory
Write-Host "[OK] Tìm thấy $($skillFolders.Count) kỹ năng trong workspace: $WorkspaceSkillsDir" -ForegroundColor Green

if (Test-Path $MotionStudioDir) {
  $ffmpegExe = Join-Path $MotionStudioDir "node_modules\ffmpeg-static\ffmpeg.exe"
  if (-not (Test-Path $ffmpegExe)) {
    Write-Host "Đang cài FFmpeg/FFprobe (npm install) cho motion-studio tại workspace..." -ForegroundColor Cyan
    if (Test-Path "D:\cache") {
      $env:NPM_CONFIG_CACHE = "D:\cache\npm-cache"
    }
    Push-Location $MotionStudioDir
    try {
      npm install --no-audit --no-fund
      if ($LASTEXITCODE -ne 0) { throw "npm install thất bại (mã $LASTEXITCODE)" }
    } finally {
      Pop-Location
    }
  } else {
    Write-Host "[OK] FFmpeg/FFprobe cục bộ của motion-studio đã sẵn sàng." -ForegroundColor Green
  }
}

Write-Host "`nHoàn tất! Chỉ cần mở thư mục workspace này trong Antigravity để dùng trọn bộ $($skillFolders.Count) skill." -ForegroundColor Cyan
Write-Host "Lưu ý: Toàn bộ cache/model/render hướng về D:\cache theo Global Cache Policy." -ForegroundColor Yellow
