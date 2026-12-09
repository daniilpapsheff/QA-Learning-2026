import assert = require("node:assert/strict");
const template = { details: { quantity: 2 } };
const testData = { ...template };
testData.details.quantity = 3;
assert.strictEqual(template.details.quantity, 2);
console.log("BROKEN-COPY: шаблон остался прежним");
