# Downloads the site photography from Unsplash's image CDN
# (Unsplash License: free for commercial use, no attribution required).
# Run from the project folder:   powershell -ExecutionPolicy Bypass -File tools\get-images.ps1
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$out  = Join-Path $root 'img\_raw'
New-Item -ItemType Directory -Force $out | Out-Null
$list = Get-Content (Join-Path $PSScriptRoot 'images.json') -Raw | ConvertFrom-Json
foreach ($p in $list) {
  $dest = Join-Path $out ($p.file + '.jpg')
  if (Test-Path $dest) { Write-Host "skip  $($p.file)"; continue }
  Write-Host "get   $($p.file)"
  try {
    Invoke-WebRequest -Uri ($p.url + '?fm=jpg&q=85&w=2400&fit=max') -OutFile $dest -UseBasicParsing
  } catch { Write-Warning "failed $($p.file): $($_.Exception.Message)" }
}
Write-Host "Optimising..."
python (Join-Path $PSScriptRoot 'optimize.py')
