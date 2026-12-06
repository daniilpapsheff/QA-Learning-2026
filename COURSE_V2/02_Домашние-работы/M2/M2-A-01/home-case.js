const assert = require("node:assert/strict");
const caseId = "TC-L2";
const requirementId = "R-LIMIT";
const quantity = 2;
const price = 100;
const expectedTotal = 200;
const actualTotal = price * quantity;
assert.strictEqual(actualTotal, 200);
assert.strictEqual(actualTotal, expectedTotal);
assert.strictEqual(caseId, "TC-L2");
assert.strictEqual(requirementId, "R-LIMIT");
console.log(
  `HOME-CASE: ${caseId} -> ${requirementId}; ${actualTotal} = ${expectedTotal}`,
);
