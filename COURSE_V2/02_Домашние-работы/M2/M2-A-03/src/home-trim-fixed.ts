import assert = require("node:assert/strict");
const blankInput = " ";
const hasInput = blankInput.trim().length > 0;
assert.strictEqual(hasInput, false);
console.log("HOME-TRIM-FIXED: пустота обнаружена до преобразования");
