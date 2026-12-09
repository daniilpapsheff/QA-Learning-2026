import assert = require("node:assert/strict");
const template = { details: { quantity: 2 } };
const testData = structuredClone(template);
testData.details.quantity = 3;
assert.strictEqual(template.details.quantity, 2);
assert.strictEqual(testData.details.quantity, 3);
assert.notStrictEqual(testData, template);
assert.notDeepStrictEqual(testData, template);
console.log("FIXED-COPY: шаблон 2; копия 3");
