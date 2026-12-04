const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const file = process.argv[2];
assert.ok(file, "нужен путь к набору");
const suite = JSON.parse(fs.readFileSync(path.resolve(file), "utf8"));
function text(value) {
  return typeof value === "string" && value.trim().length > 0;
}
function list(value) {
  assert.ok(Array.isArray(value) && value.length > 0, "нужен список");
  for (const item of value) {
    assert.ok(text(item), "пустой пункт");
  }
}
list(suite.requirements);
assert.strictEqual(
  new Set(suite.requirements).size,
  suite.requirements.length,
  "дубль требования",
);
assert.ok(Array.isArray(suite.cases) && suite.cases.length > 0, "нужны кейсы");
const ids = new Set();
for (const test of suite.cases) {
  assert.ok(text(test.id) && text(test.title), "нужны ID и название");
  assert.ok(!ids.has(test.id), "дубль ID кейса");
  ids.add(test.id);
  list(test.requirements);
  assert.strictEqual(
    new Set(test.requirements).size,
    test.requirements.length,
    "дубль связи в кейсе",
  );
  for (const req of test.requirements) {
    assert.ok(suite.requirements.includes(req), "неизвестное требование");
  }
  list(test.preconditions);
  list(test.steps);
  assert.ok(["qty", "apply"].includes(test.kind), "неизвестный kind");
  assert.ok(
    test.input && typeof test.input === "object" && !Array.isArray(test.input),
    "нужен объект input",
  );
  assert.ok(
    test.expected &&
      typeof test.expected === "object" &&
      !Array.isArray(test.expected) &&
      Object.keys(test.expected).length > 0,
    "нужен непустой expected",
  );
}
console.log("CASES: " + suite.cases.length + " кейса, структура верна");
