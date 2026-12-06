const assert = require("node:assert/strict");
let quantity = 2;
assert.strictEqual(quantity, 2);
quantity = 3;
assert.strictEqual(quantity, 3); // до этой строки выполнение не дойдёт
