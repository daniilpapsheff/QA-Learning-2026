import assert = require("node:assert/strict");
const expectedTotal: number = 200;
const actualTotal: string = "200";
assert.strictEqual(actualTotal, expectedTotal);
