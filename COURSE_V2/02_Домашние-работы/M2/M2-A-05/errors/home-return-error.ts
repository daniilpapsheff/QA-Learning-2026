import assert = require("node:assert/strict");
function calculateTotal(price: number, quantity: number): number {
  price * quantity;
}
const actualTotal = calculateTotal(100, 3);
assert.strictEqual(actualTotal, 300);
