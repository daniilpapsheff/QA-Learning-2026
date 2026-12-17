const assert = require("node:assert/strict");
const original = {
  caseId: "C102",
  runId: "R15",
  build: "1.3.0",
  status: "Failed",
};
const blocked = {
  caseId: "C103",
  runId: "R15",
  status: "Blocked",
  reason: "Form unavailable",
};
const retest = {
  caseId: "C102",
  runId: "R16",
  build: "1.3.1",
  environment: "training-staging",
  status: "Passed",
  actual: "Error shown; no session",
  originalResult: "R15/RES-2",
};
const report = {
  retest,
  blocked,
  untested: ["C104"],
  releaseDecision: "Not assessed by this training check",
};
assert.equal(original.status, "Failed");
assert.equal(blocked.status, "Blocked");
assert.equal(retest.build, "1.3.1");
assert.equal(retest.originalResult, "R15/RES-2");
assert.deepEqual(report.untested, ["C104"]);
assert.equal(report.releaseDecision, "Not assessed by this training check");
console.log("FIX: original Failed and Blocked preserved");
console.log("FIX: separate retest on 1.3.1; C104 still untested");
console.log("RELEASE: not assessed by this training check");
