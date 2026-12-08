import assert = require("node:assert/strict");
let quantity = 2;
quantity = "5";
assert.strictEqual(quantity, 5);
console.log("ASSIGNMENT: до этой строки обычный запуск не разрешаем");
