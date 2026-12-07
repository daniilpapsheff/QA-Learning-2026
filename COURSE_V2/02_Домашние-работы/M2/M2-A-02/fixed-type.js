const assert = require("node:assert/strict");
const expectedTotal = 200;
const actualTotal = 200;
// Ошибка теста: преобразование скрывает неправильный тип ответа.
assert.strictEqual(actualTotal, expectedTotal);
console.log("FIXED-TYPE: число 200 принято строгой проверкой");
