import assert = require("node:assert/strict");
function calculateTotal(price: number, quantity: number): number {
  return price * quantity;
}
const requirementId: "R-LIMIT" = "R-LIMIT";
const caseId: "TC-Q3" = "TC-Q3";
const expectedTotal = 300;
const actualTotal = calculateTotal(100, 3);
assert.strictEqual(requirementId, "R-LIMIT");
assert.strictEqual(caseId, "TC-Q3");
assert.strictEqual(actualTotal, expectedTotal);
console.log("CASE-FUNCTION: TC-Q3; локальный расчёт 300");
