const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const file = process.argv[2];
assert.ok(file, "передай путь к JSON набора");
const fullPath = path.resolve(file);
const rows = JSON.parse(fs.readFileSync(fullPath, "utf8"));
const { offer } = require(path.join(path.dirname(fullPath), "offer.js"));
assert.ok(Array.isArray(rows) && rows.length > 0, "нужен непустой набор");
const fields = ["member", "promo", "mobile"];
const covered = new Set();
const completeRows = new Set();
function pairKey(a, x, b, y) {
  return a + "=" + x + "|" + b + "=" + y;
}
for (const row of rows) {
  for (const name of fields) {
    assert.strictEqual(typeof row[name], "boolean", name + ": boolean");
  }
  const rowKey = fields.map((name) => row[name]).join(":");
  assert.ok(!completeRows.has(rowKey), "повтор полной строки");
  completeRows.add(rowKey);
  for (let i = 0; i < fields.length; i++) {
    for (let j = i + 1; j < fields.length; j++) {
      const a = fields[i];
      const b = fields[j];
      covered.add(pairKey(a, row[a], b, row[b]));
    }
  }
  assert.strictEqual(
    offer(row.member, row.promo, row.mobile),
    row.expected,
    "неверная скидка в " + rowKey,
  );
}
console.log(typeof covered);
const missing = [];
for (let i = 0; i < fields.length; i++) {
  for (let j = i + 1; j < fields.length; j++) {
    for (const x of [false, true]) {
      for (const y of [false, true]) {
        const key = pairKey(fields[i], x, fields[j], y);
        if (!covered.has(key)) {
          missing.push(key);
        }
      }
    }
  }
}
assert.deepStrictEqual(missing, [], "непокрытые пары");
console.log("PAIRWISE: " + rows.length + " строк, 12 из 12 пар");
