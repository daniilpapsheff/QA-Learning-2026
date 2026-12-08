import assert = require("node:assert/strict");
const blankInput = " ";
const hasInput = blankInput.length.trim() > 0;
assert.strictEqual(hasInput, false);
console.log("TRIM-ERROR: эта строка не является результатом запуска");
