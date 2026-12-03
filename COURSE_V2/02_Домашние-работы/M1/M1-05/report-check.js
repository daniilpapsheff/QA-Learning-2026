const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const file = process.argv[2];
assert.ok(file, "нужен путь к отчёту");
const report = JSON.parse(fs.readFileSync(path.resolve(file), "utf8"));
const textFields = [
  "id",
  "title",
  "requirement",
  "environment",
  "actual",
  "expected",
  "impact",
  "severityReason",
  "priorityReason",
];
for (const name of textFields) {
  assert.strictEqual(typeof report[name], "string", name + ": нужен текст");
  assert.ok(report[name].trim().length > 0, name + ": поле пустое");
}
for (const name of ["preconditions", "steps", "evidence"]) {
  assert.ok(
    Array.isArray(report[name]) && report[name].length > 0,
    name + ": нужен непустой список",
  );
  for (const text of report[name]) {
    assert.ok(
      typeof text === "string" && text.trim().length > 0,
      name + ": каждый пункт должен содержать текст",
    );
  }
}
assert.ok(
  Number.isInteger(report.attempts) && report.attempts > 0,
  "attempts: положительное целое число",
);
assert.ok(
  Number.isInteger(report.reproduced) &&
    report.reproduced > 0 &&
    report.reproduced <= report.attempts,
  "reproduced: от 1 до attempts",
);
assert.ok(
  ["S1", "S2", "S3", "S4"].includes(report.severity),
  "severity: S1..S4",
);
assert.ok(["P1", "P2", "P3"].includes(report.priority), "priority: P1..P3");
assert.ok(
  [
    "New",
    "Triaged",
    "In Progress",
    "Ready for Retest",
    "Closed",
    "Reopened",
    "Deferred",
    "Duplicate",
    "Not a Bug",
  ].includes(report.status),
  "неизвестный статус",
);
console.log("REPORT: обязательные поля заполнены");
