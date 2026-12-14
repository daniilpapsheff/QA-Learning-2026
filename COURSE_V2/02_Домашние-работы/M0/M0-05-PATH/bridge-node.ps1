$ErrorActionPreference = "Stop"
$oldMode = [Environment]::GetEnvironmentVariable("QA_COURSE_MODE", "Process")
$node = Get-Command node -CommandType Application -ErrorAction Stop | Select-Object -First 1
try {
  $env:QA_COURSE_MODE = "study"
  $actual = & $node.Path -p 'process.env.QA_COURSE_MODE'
  if ($LASTEXITCODE -ne 0) { throw "Node could not read the variable" }
  if ($actual -ne "study") { throw "Unexpected environment value" }
  "BRIDGE-M0-04: Node reads study"
}
finally {
  [Environment]::SetEnvironmentVariable("QA_COURSE_MODE", $oldMode, "Process")
}
if ([Environment]::GetEnvironmentVariable("QA_COURSE_MODE", "Process") -ne $oldMode) {
  throw "Mode not restored"
}
"BRIDGE-NODE-RESTORE: OK"
