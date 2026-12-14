$ErrorActionPreference = "Stop"
$directory = Join-Path $PSScriptRoot "bridge-tools"
New-Item -ItemType Directory -Force -Path $directory | Out-Null
if (-not (Test-Path -LiteralPath $directory -PathType Container)) {
  throw "Directory missing"
}
$file = Join-Path $directory "qa-file-demo.ps1"
if (Test-Path -LiteralPath $file) { throw "File already exists; inspect it
first" }
Set-Content -LiteralPath $file -Encoding UTF8 -Value '"QA-FILE-DEMO: OK"'
if (-not (Test-Path -LiteralPath $file -PathType Leaf)) { throw "File missing"
}
$output = & $file
if ($output -ne "QA-FILE-DEMO: OK") { throw "Unexpected file output" }
"BRIDGE-M0-01-M0-03: directory and file verified"
"BRIDGE-DIRECT-INVOKE: OK"
