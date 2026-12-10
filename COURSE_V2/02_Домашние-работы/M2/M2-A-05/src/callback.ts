import assert = require("node:assert/strict");
function calculateTotal(price: number, quantity: number = 1): number {
  return price * quantity;
}
function useCalculation(
  calculation: (price: number, quantity: number) => number,
  price: number,
  quantity: number,
): number {
  return calculation(price, quantity);
}
assert.strictEqual(calculateTotal(100), 100);
assert.strictEqual(calculateTotal(100, undefined), 100);
assert.strictEqual(calculateTotal(100, 0), 0);
const actualTotal = useCalculation(calculateTotal, 100, 3);
assert.strictEqual(actualTotal, 300);
console.log("CALLBACK: передана функция; получен результат 300");
console.log("DEFAULT: undefined включает 1; ноль остаётся нулём");
