const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
assert.ok(
  process.argv[2] && process.argv[3] && process.argv[4],
  "нужны набор, результат и путь матрицы",
);
const suite = JSON.parse(
  fs.readFileSync(path.resolve(process.argv[2]), "utf8"),
);
const run = JSON.parse(fs.readFileSync(path.resolve(process.argv[3]), "utf8"));
const out = path.resolve(process.argv[4]);
assert.ok(
  out !== path.resolve(process.argv[2]) &&
    out !== path.resolve(process.argv[3]),
  "матрица не перезаписывает исходники",
);
assert.ok(Array.isArray(run.results), "нужны результаты");
const byId = new Map();
for (const result of run.results) {
  assert.ok(
    suite.cases.some((test) => test.id === result.caseId),
    "результат неизвестного кейса",
  );
  assert.ok(!byId.has(result.caseId), "дубль результата");
  assert.ok(
    ["Pass", "Fail", "Blocked", "Not Run"].includes(result.status),
    "неизвестный статус результата",
  );
  byId.set(result.caseId, result.status);
}
const lines = [
  "# Матрица выбранного запуска",
  "Запуск: " + run.runId + "; модель: " + run.model + "; Node: " + run.node,
  "",
  "| Требование | Кейсы и результаты |",
  "|---|---|",
];
let planned = 0;
let passed = 0;
for (const req of suite.requirements) {
  const tests = suite.cases.filter((test) => test.requirements.includes(req));
  if (tests.length > 0) {
    planned++;
  }
  const cells = tests.map(
    (test) => test.id + ": " + (byId.get(test.id) || "Not Run"),
  );
  if (tests.length > 0 && tests.every((test) => byId.get(test.id) === "Pass")) {
    passed++;
  }
  lines.push("| " + req + " | " + (cells.join("; ") || "Нет кейсов") + " |");
}
fs.writeFileSync(out, lines.join("\n"), "utf8");
console.log(
  "TRACE: план " +
    planned +
    "/" +
    suite.requirements.length +
    "; все связанные Pass " +
    passed +
    "/" +
    suite.requirements.length,
);
assert.strictEqual(
  planned,
  suite.requirements.length,
  "есть требование без проверки",
);
