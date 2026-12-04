const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
assert.ok(process.argv[2], "нужен путь к набору");
const suite = JSON.parse(
  fs.readFileSync(path.resolve(process.argv[2]), "utf8"),
);
const bug = {
  id: "BUG-TRAIN-01",
  caseId: "TC-REPEAT",
  requirement: "R-DISCOUNT",
  actual: 810,
  expected: 900,
};
const test = suite.cases.find((item) => item.id === bug.caseId);
assert.ok(test, "кейс бага не найден");
assert.ok(test.requirements.includes(bug.requirement), "неверная связь бага");
assert.strictEqual(test.expected.total, bug.expected);
assert.notStrictEqual(bug.actual, bug.expected);
console.log("BUG-LINK: BUG-TRAIN-01 -> TC-REPEAT -> R-DISCOUNT");
