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
const actual = prepareOrder(template, 3);
assert.strictEqual(actual.total, 300);
assert.notStrictEqual(actual, template);
assert.notStrictEqual(actual.details, template.details);
assert.deepStrictEqual(template, {
  price: 100,
  total: 200,
  details: { quantity: 2 },
});
console.log("PREPARE: функция вернула копию 300; шаблон 200");
