const assert = require("node:assert/strict");
const { cases, run, results, bug } = require("./training-data.js");
const failed = results.find((item) => item.status === "Failed");
assert.ok(failed);
assert.equal(failed.caseId, "C102");
assert.equal(failed.defects[0], bug.key);
assert.equal(bug.resultId, failed.id);
assert.equal(bug.runId, run.id);
assert.equal(
  bug.requirement,
  cases.find((item) => item.id === failed.caseId).requirement,
);
const blocked = results.find((item) => item.status === "Blocked");
assert.equal(blocked.caseId, "C103");
assert.ok(blocked.actual.includes("prerequisite"));
assert.equal(
  results.some((item) => item.caseId === "C104"),
  false,
);
const retest = {
  caseId: "C102",
  status: "Passed",
  build: "1.3.1",
  environment: "training-staging",
  actual: "Error; no session",
};
assert.equal(retest.build, "1.3.1");
assert.equal(retest.caseId, bug.caseId);
assert.equal(retest.status, "Passed");
assert.equal(retest.environment, bug.environment);
assert.equal(failed.status, "Failed");
console.log("HOME-TRACE: C102 -> R15/RES-2 -> QA-17");
console.log("HOME-STATUS: C103 Blocked; C104 Untested");
console.log("HOME-RETEST: 1.3.1 Passed; initial failure preserved");
