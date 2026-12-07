const assert = require("node:assert/strict");
const expectedTotal = 200;
const actualTotal = "200";
// Ошибка теста: преобразование скрывает неправильный тип ответа.
assert.strictEqual(actualTotal, expectedTotal);
console.log("STRICT-TYPE: совпадение подтверждено");
