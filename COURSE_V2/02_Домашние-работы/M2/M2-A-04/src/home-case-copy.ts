import assert = require("node:assert/strict");
const requirementId: "R-LIMIT" = "R-LIMIT";
const caseId: "TC-Q3" = "TC-Q3";
const expectedTotal: number = 300;
const template = { price: 100, total: 200, details: { quantity: 2 } };
const testData = structuredClone(template);
testData.details.quantity = 3;
testData.total = testData.price * testData.details.quantity;
assert.strictEqual(requirementId, "R-LIMIT");
assert.strictEqual(caseId, "TC-Q3");
assert.ok(
  Number.isInteger(testData.details.quantity),
  "quantity не целое число",
);
assert.strictEqual(testData.details.quantity, 3);
assert.strictEqual(testData.total, 300);
assert.strictEqual(testData.total, expectedTotal);
assert.notStrictEqual(testData.details, template.details);
assert.deepStrictEqual(template, {
  price: 100,
  total: 200,
  details: { quantity: 2 },
});
console.log("HOME-CASE-COPY: TC-Q3 -> R-LIMIT. шаблон не изменён");
