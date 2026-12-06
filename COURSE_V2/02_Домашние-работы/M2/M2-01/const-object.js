const assert = require("node:assert/strict");
const cart = { total: 1000 };
cart.total = 900; // поле того же объекта меняется
assert.strictEqual(cart.total, 900);
console.log("CONST-OBJECT: поле total стало 900; имя cart не переназначалось");
