const assert = require("node:assert/strict");
const expectedTotal = 900;
{
  const actualTotal = 900;
  assert.strictEqual(
    actualTotal,
    expectedTotal,
    "проверка actualTotal c expectedTotal прошла с ошибкой",
  );
}
assert.strictEqual(expectedTotal, 900, "expectedTotal не 900");
console.log("HOME-SCOPE: сравнение внутри; ожидание доступно снаружи.");
