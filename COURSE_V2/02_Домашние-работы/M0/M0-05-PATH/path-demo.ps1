$ErrorActionPreference = "Stop"
$beforePath = $env:PATH
$separator = [IO.Path]::PathSeparator
$tools = Join-Path $PSScriptRoot "tools"
New-Item -ItemType Directory -Force -Path $tools | Out-Null
$tool = Join-Path $tools "qa-path-demo.ps1"
if (Test-Path -LiteralPath $tool) { throw "Demo file already exists; inspect it first" }
Set-Content -LiteralPath $tool -Encoding UTF8 -Value '"QA-PATH-DEMO: OK"'
if (-not (Test-Path -LiteralPath $tool -PathType Leaf)) { throw "Demo file missing" }
try {
  $missing = Get-Command qa-path-demo.ps1 -ErrorAction SilentlyContinue
  if ($null -ne $missing) { throw "Name is already available; use a clean lesson directory" }
  "DISCOVERY-BEFORE: missing"
  $direct = & $tool
  if ($direct -ne "QA-PATH-DEMO: OK") { throw "Direct invocation failed" }
  "DIRECT-PATH: OK"
  $env:PATH = $tools + $separator + $beforePath
  $found = Get-Command qa-path-demo.ps1 -CommandType ExternalScript -ErrorAction Stop | Select-Object -First 1
  if ($found.Path -ne $tool) { throw "Unexpected script was selected" }
  $byName = & qa-path-demo.ps1
  if ($byName -ne "QA-PATH-DEMO: OK") { throw "Name invocation failed" }
    "DISCOVERY-AFTER: found"
}
finally {
  $env:PATH = $beforePath
}
if ($env:PATH -ne $beforePath) { throw "PATH not restored" }
if ($null -ne (Get-Command qa-path-demo.ps1 -ErrorAction SilentlyContinue)) {
  throw "Demo name is still available"
}
"PATH-RESTORE: OK"
