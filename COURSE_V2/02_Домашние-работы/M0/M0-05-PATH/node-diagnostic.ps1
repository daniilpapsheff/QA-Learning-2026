$ErrorActionPreference = "Stop"
$node = Get-Command node -CommandType Application -ErrorAction SilentlyContinue | Select-Object -First 1
if ($null -eq $node) { throw "Node is not discoverable; inspect installation and PATH" }
if (-not (Test-Path -LiteralPath $node.Path -PathType Leaf)) { throw "Selected file missing" }
$versionByPath = & $node.Path --version
if ($LASTEXITCODE -ne 0) { throw "Node failed by full path" }
$versionByName = & node --version
if ($LASTEXITCODE -ne 0) { throw "Node failed by name" }
if ($versionByPath -ne $versionByName) { throw "Name selects a different command" }
if ($versionByPath -notmatch '^v[0-9]+\.[0-9]+\.[0-9]+$') {
  throw "Unexpected version format"
}
"NODE-DISCOVERY: found"
"NODE-DIRECT: OK"
"NODE-NAME-MATCH: OK"
