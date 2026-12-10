import assert = require("node:assert/strict");
// Объявленную функцию можно вызвать до её строки объявления.
const firstTotal = calculateTotal(100, 2);
function calculateTotal(price: number, quantity: number): number {
  return price * quantity;
}
const expressionTotal = function (price: number, quantity: number): number {
  return price * quantity;
};
const arrowTotal = (price: number, quantity: number): number =>
  price * quantity;
const blockTotal = (price: number, quantity: number): number => {
  return price * quantity;
};
assert.strictEqual(firstTotal, 200);
assert.strictEqual(calculateTotal(100, 3), 300);
assert.strictEqual(expressionTotal(100, 4), 400);
assert.strictEqual(arrowTotal(100, 5), 500);
assert.strictEqual(blockTotal(100, 2), 200);
console.log("FUNCTIONS: объявления и стрелки вернули ожидаемые суммы");
