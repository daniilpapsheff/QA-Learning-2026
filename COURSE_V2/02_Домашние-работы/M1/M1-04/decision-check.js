const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const dir = path.resolve(process.argv[2] || ".");
const { discount } = require(path.join(dir, "discount.js"));
const rows = JSON.parse(
  fs.readFileSync(path.join(dir, "decisions.json"), "utf8"),
);
assert.ok(Array.isArray(rows), "нужен массив правил");
const seen = new Set();
for (const row of rows) {
  assert.strictEqual(typeof row.member, "boolean", "member: boolean");
  assert.strictEqual(typeof row.promo, "boolean", "promo: boolean");
  const key = String(row.member) + ":" + String(row.promo);
  assert.ok(!seen.has(key), "дубль комбинации: " + key);
  seen.add(key);
  assert.strictEqual(
    discount(row.member, row.promo),
    row.expected,
    row.id + ": неверная скидка",
  );
}
assert.strictEqual(seen.size, 4, "не все 4 комбинации проверены");
assert.throws(() => discount("true", false), /BAD_FLAGS/);
console.log("DECISION: 4 правила и отказ типа пройдены");
