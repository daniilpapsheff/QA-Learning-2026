import assert from "node:assert/strict";
type Risk = {
  id: string;
  probability: 1 | 2 | 3; // 1 — низкая, 2 — средняя, 3 — высокая
  impact: 1 | 2 | 3; // 1 — низкое, 2 — среднее, 3 — высокое
};
const risks: Risk[] = [
  { id: "T-01 вход по паролю", probability: 3, impact: 3 },
  { id: "T-02 оплата картой", probability: 2, impact: 3 },
  { id: "T-03 смена аватара", probability: 1, impact: 1 },
  { id: "T-04 поиск по каталогу", probability: 2, impact: 2 },
];
const score = (r: Risk): number => r.probability * r.impact;
const prioritized = [...risks].sort((a, b) => score(b) - score(a));
const top = prioritized[0];
assert.equal(
  top.id,
  "T-01 вход по паролю",
  "первым должен идти критический риск",
);
assert.equal(score(top), 9);
assert.equal(score(prioritized[prioritized.length - 1]), 1);
console.log(
  "Приоритет:",
  prioritized.map((r) => `${r.id} (${score(r)})`).join(" > "),
);
