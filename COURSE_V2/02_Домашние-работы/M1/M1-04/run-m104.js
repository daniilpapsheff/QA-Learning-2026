const path = require("node:path");
const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const dir = path.resolve(process.argv[2] || ".");
const checks = [
  ["decision-check.js", dir],
  ["pair-check.js", path.join(dir, "pairwise.json")],
  ["state-check.js", dir],
  ["access-check.js", dir],
];
for (const [file, argument] of checks) {
  const result = spawnSync(
    process.execPath,
    [path.join(__dirname, file), argument],
    { encoding: "utf8" },
  );
  if (result.stdout) {
    process.stdout.write(result.stdout);
  }
  if (result.stderr) {
    process.stderr.write(result.stderr);
  }
  assert.ifError(result.error);
  assert.strictEqual(result.status, 0, file + "общий прогон не пройден");
}
console.log("RUN: 4 набора пройдено");
