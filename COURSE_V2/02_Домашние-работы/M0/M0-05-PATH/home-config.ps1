$ErrorActionPreference = "Stop";
$oldMode = [Environment]::GetEnvironmentVariable("QA_COURSE_MODE", "Process")
$oldUrl = [Environment]::GetEnvironmentVariable("QA_COURSE_BASE_URL","Process")
$oldRetries = [Environment]::GetEnvironmentVariable("QA_COURSE_RETRIES","Process")
$node = Get-Command node -CommandType Application -ErrorAction Stop | Select-Object -First 1
$probe = Join-Path $PSScriptRoot "home-config.js"
if (-not (Test-Path -LiteralPath $probe -PathType Leaf)) {
  throw "home-config.js not found"
}
try {
  $mode = "only-a-powershell-variable"
  $env:QA_COURSE_MODE = "homework"
  $env:QA_COURSE_BASE_URL = "https://example.test"
  $env:QA_COURSE_RETRIES = "2"
  if ($mode -ne "only-a-powershell-variable") { throw "Local variable changed"
}
  if ($env:QA_COURSE_MODE -ne "homework") { throw "Mode not set" }
  & $node.Path $probe
  if ($LASTEXITCODE -ne 0) { throw "Node environment check failed" }
  "POWERSHELL-ENV: OK"
}
finally {
  [Environment]::SetEnvironmentVariable("QA_COURSE_MODE", $oldMode, "Process")
  [Environment]::SetEnvironmentVariable("QA_COURSE_BASE_URL", $oldUrl,"Process")
  [Environment]::SetEnvironmentVariable("QA_COURSE_RETRIES", $oldRetries,"Process")
}
if ([Environment]::GetEnvironmentVariable("QA_COURSE_MODE", "Process") -ne $oldMode) {
  throw "Mode not restored"
}
if ([Environment]::GetEnvironmentVariable("QA_COURSE_BASE_URL", "Process") -ne $oldUrl) {
  throw "URL not restored"
}
if ([Environment]::GetEnvironmentVariable("QA_COURSE_RETRIES", "Process") -ne $oldRetries) {
  throw "Retries not restored"
}
"HOME-RESTORE: OK"
