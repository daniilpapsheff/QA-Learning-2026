import assert = require("node:assert/strict");
let rawQuantity: number | string = "3";
let parsedQuantity: number;
if (typeof rawQuantity === "string") {
  // Разрешение преобразования задано условием R-FORM.
  parsedQuantity = Number(rawQuantity);
} else {
  parsedQuantity = rawQuantity;
}
assert.strictEqual(rawQuantity, "3");
assert.strictEqual(parsedQuantity, 3);
assert.strictEqual(Number.isInteger(parsedQuantity), true);
assert.strictEqual(parsedQuantity * 100, 300);
rawQuantity = 4;
if (typeof rawQuantity === "number") {
  parsedQuantity = rawQuantity;
} else {
  parsedQuantity = Number(rawQuantity);
}
assert.strictEqual(parsedQuantity, 4);
assert.strictEqual(parsedQuantity * 100, 400);
console.log("UNION: строка 3 разобрана; число 4 сохранено");
