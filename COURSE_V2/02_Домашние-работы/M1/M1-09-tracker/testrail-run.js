const assert = require("node:assert/strict");
const { cases, run, results } = require("./training-data.js");
const counts = { Passed: 0, Failed: 0, Blocked: 0, Retest: 0, Untested: 0 };
for (const caseId of run.selected) {
  assert.ok(cases.some((item) => item.id === caseId));
  const result = results.find((item) => item.caseId === caseId);
  const status = result ? result.status : "Untested";
  assert.ok(Object.hasOwn(counts, status));
  counts[status] += 1;
}
assert.deepEqual(counts, {
  Passed: 1,
  Failed: 1,
  Blocked: 1,
  Retest: 0,
  Untested: 1,
});
const decided = counts.Passed + counts.Failed;
assert.equal(decided, 2);
assert.equal(counts.Passed / decided, 0.5);
assert.equal(counts.Passed / run.selected.length, 0.25);
const originalFailure = results.find((item) => item.caseId === "C102");
assert.equal(originalFailure.status, "Failed");
const newRun = {
  id: "R16",
  build: "1.3.1",
  environment: run.environment,
  selected: ["C102"],
};
const newResult = {
  id: "RES-4",
  caseId: "C102",
  status: "Passed",
  actual: "Error shown; no session",
  defects: ["QA-17"],
};
assert.equal(newRun.selected[0], newResult.caseId);
assert.equal(originalFailure.status, "Failed");
assert.equal(newResult.status, "Passed");
console.log("R15: 4 selected; Passed=1 Failed=1 Blocked=1 Untested=1");
console.log("REPORT: 50% among Passed+Failed; 25% of all selected passed");
console.log("HISTORY: R15 Failed preserved; R16 Passed on 1.3.1");
