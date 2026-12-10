import assert = require("node:assert/strict");
function prepareOrder(
  template: { price: number; total: number; details: { quantity: number } },
  quantity: number,
) {
  const copy = structuredClone(template);
  copy.details.quantity = quantity;
  copy.total = copy.price * quantity;
  return copy;
}
const template = { price: 100, total: 200, details: { quantity: 2 } };
const prepared = prepareOrder(template, 5);
assert.notStrictEqual(prepared, template);
assert.notStrictEqual(prepared.details, template.details);
assert.strictEqual(prepared.details.quantity, 5);
assert.strictEqual(prepared.total, 500);
assert.deepStrictEqual(template, {
  price: 100,
  total: 200,
  details: { quantity: 2 },
});
const requirementId: "R-LIMIT" = "R-LIMIT";
const caseId: "TC-Q5" = "TC-Q5";
assert.strictEqual(requirementId, "R-LIMIT");
assert.strictEqual(caseId, "TC-Q5");
console.log("HOME-PREPARE: TC-Q5; копия 500; шаблон 200");
