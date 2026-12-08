import assert = require("node:assert/strict");
const price = 100;
let quantity = 2;
quantity = 5;
assert.strictEqual(quantity, 5);
assert.strictEqual(quantity * price, 500);
let rawQuantity: number | string = "4";
let parsedQuantity: number;
if (typeof rawQuantity === "string") {
  parsedQuantity = Number(rawQuantity);
} else {
  parsedQuantity = rawQuantity;
}
assert.strictEqual(rawQuantity, "4");
assert.strictEqual(parsedQuantity, 4);
assert.strictEqual(parsedQuantity * price, 400);
console.log("HOME-INFERENCE: number сохранён; строка 4 -> сумма 400");
