import assert = require("node:assert/strict");
function calculateTotal(price: number, quantity: number): number {
  return price * quantity;
}
const arrowTotal = (price: number, quantity: number): number =>
  price * quantity;
assert.strictEqual(calculateTotal(100, 2), 200);
assert.strictEqual(calculateTotal(100, 5), 500);
assert.strictEqual(arrowTotal(100, 2), 200);
assert.strictEqual(arrowTotal(100, 5), 500);
const savedCalculation = calculateTotal;
assert.strictEqual(savedCalculation(100, 5), 500);
console.log("HOME-FUNCTIONS: возвращены 200 и 500");
