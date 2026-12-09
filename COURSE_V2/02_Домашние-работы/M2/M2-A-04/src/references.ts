import assert = require("node:assert/strict");
const original = { quantity: 2, total: 200 };
const secondName = original;
assert.strictEqual(secondName, original);
// Меняем объект через второе имя.
secondName.quantity = 3;
secondName.total = 300;
assert.strictEqual(original.quantity, 3);
assert.strictEqual(original.total, 300);
// Это отдельный объект с такими же данными.
const separate = { quantity: 3, total: 300 };
assert.notStrictEqual(separate, original);
assert.deepStrictEqual(separate, original);
console.log("REFERENCES: два имени — один объект");
console.log("SEPARATE: данные одинаковы; объекты разные");
