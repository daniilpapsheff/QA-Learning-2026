const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
assert.ok(process.argv[2] && process.argv[3], "нужны чек-лист и набор");
const items = JSON.parse(
  fs.readFileSync(path.resolve(process.argv[2]), "utf8"),
);
const suite = JSON.parse(
  fs.readFileSync(path.resolve(process.argv[3]), "utf8"),
);
assert.ok(Array.isArray(items) && items.length > 0, "нужен чек-лист");
const ids = new Set();
for (const item of items) {
  assert.ok(typeof item.id === "string" && item.id.trim(), "нужен ID");
  assert.ok(!ids.has(item.id), "дубль пункта");
  ids.add(item.id);
  assert.ok(
    typeof item.criterion === "string" && item.criterion.trim(),
    "нужен критерий",
  );
  assert.ok(
    suite.requirements.includes(item.requirement),
    "неизвестное требование пункта",
  );
  const test = suite.cases.find((entry) => entry.id === item.caseId);
  assert.ok(test, "пункт ссылается на отсутствующий кейс");
  assert.ok(
    test.requirements.includes(item.requirement),
    "связь пункта не совпадает с кейсом",
  );
}
console.log("CHECKLIST: " + items.length + " пункта, ссылки верны");
