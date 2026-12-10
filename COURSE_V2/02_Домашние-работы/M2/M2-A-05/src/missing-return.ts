import assert = require("node:assert/strict");
const brokenTotal = (price: number, quantity: number) => {
  return price * quantity;
};
const actualTotal = brokenTotal(100, 3);
assert.strictEqual(actualTotal, 300);
console.log("MISSING-RETURN: сумма получена");
