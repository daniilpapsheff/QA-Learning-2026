const assert = require("node:assert/strict");
const expectedTotal = 900;
let actualTotal = 1000;
{
  actualTotal = 900;
}
assert.strictEqual(actualTotal, expectedTotal);
console.log("FIXED-SHADOW: внешняя сумма 900");
