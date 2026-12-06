const assert = require("node:assert/strict");
const quantity = 2;
assert.strictEqual(quantity, 2);
{
  const price = 500;
  const total = price * quantity;
  assert.strictEqual(total, 1000);
}
console.log("ORDER: quantity объявлено до чтения; сумма 1000");
