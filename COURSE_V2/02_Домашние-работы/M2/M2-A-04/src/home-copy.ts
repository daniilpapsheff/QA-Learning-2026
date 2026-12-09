import assert = require("node:assert/strict");
const template = { total: 200, details: { quantity: 2 } };
const testData = structuredClone(template);
assert.notStrictEqual(testData, template);
assert.notStrictEqual(testData.details, template.details);
testData.details.quantity = 4;
testData.total = 100 * testData.details.quantity;
assert.strictEqual(testData.total, 400);
assert.strictEqual(testData.details.quantity, 4);
assert.strictEqual(template.total, 200);
assert.strictEqual(template.details.quantity, 2);
console.log("HOME-COPY: копия 400; шаблон 200");
// у testData = template объект становится одним при изменении одного параметра в копии, эт от параметр меняется и в оригинале
// спред тут не поможет потому что ест вложеный объект который не затрагивается при спреде и изменения в копии внутри вложеного объекта несут изменеия и в оригинал
