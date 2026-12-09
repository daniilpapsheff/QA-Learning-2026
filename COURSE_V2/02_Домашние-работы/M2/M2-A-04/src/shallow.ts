import assert = require("node:assert/strict");
const original = {
  total: 200,
  details: { quantity: 2 },
};
const copy = { ...original };
assert.notStrictEqual(copy, original);
assert.strictEqual(copy.details, original.details);
copy.total = 300;
copy.details.quantity = 3;
assert.strictEqual(copy.total, 300);
assert.strictEqual(original.total, 200);
assert.strictEqual(copy.details.quantity, 3);
assert.strictEqual(original.details.quantity, 3);
const assigned = Object.assign({}, original);
assert.notStrictEqual(assigned, original);
assert.strictEqual(assigned.details, original.details);
console.log("SHALLOW: внешний total независим");
console.log("SHALLOW: вложенное quantity изменилось в исходнике");
