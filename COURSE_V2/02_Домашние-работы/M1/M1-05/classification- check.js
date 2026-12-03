const assert = require("node:assert/strict");
const cases = [
  { name: "Неверная сумма", severity: "S2", priority: "P1" },
  { name: "Опечатка перед демонстрацией", severity: "S4", priority: "P1" },
];
assert.strictEqual(cases[0].severity, "S2");
assert.strictEqual(cases[1].severity, "S4");
assert.strictEqual(cases[0].priority, cases[1].priority);
assert.notStrictEqual(cases[0].severity, cases[1].severity);
console.log("CLASSIFY: неверная сумма S2/P1; опечатка S4/P1");
