const assert = require("node:assert/strict");
const rows = [
  { quantity: 0, expected: "BAD_QUANTITY" },
  { quantity: 1, expected: 500 },
  { quantity: 2, expected: 1000 },
  { quantity: 9, expected: 4500 },
  { quantity: 10, expected: 5000 },
  { quantity: 11, expected: "BAD_QUANTITY" },
];
function total(quantity) {
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
    return "BAD_QUANTITY";
  }
  return quantity * 500;
}
for (const row of rows) {
  assert.strictEqual(total(row.quantity), row.expected);
}
assert.strictEqual(rows.length, 6);
console.log("BOUNDARIES: 6 соседей границ проверены");
