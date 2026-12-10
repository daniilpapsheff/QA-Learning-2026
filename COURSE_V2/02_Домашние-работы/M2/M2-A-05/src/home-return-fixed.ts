import assert = require("node:assert/strict");
function calculateTotal(price: number, quantity: number): number {
  return price * quantity;
}
const actualTotal = calculateTotal(100, 3);
assert.strictEqual(actualTotal, 300);
console.log("HOME-RETURN-FIXED: результат 300 возвращён");
