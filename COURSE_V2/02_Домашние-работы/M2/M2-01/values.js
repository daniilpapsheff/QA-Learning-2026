const assert = require("node:assert/strict");
const price = 500;
let quantity = 2;
const initialTotal = price * quantity;
assert.strictEqual(initialTotal, 1000);
quantity = 3;
assert.strictEqual(initialTotal, 1000); // число не пересчиталось само
const updatedTotal = price * quantity;
assert.strictEqual(updatedTotal, 1500);
assert.strictEqual(quantity, 3);
console.log("VALUES: количество 3; первая сумма 1000; новая сумма 1500");
