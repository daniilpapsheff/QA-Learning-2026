const assert = require("node:assert/strict");
const {
  requirements,
  cases,
  run,
  results,
  bug,
} = require("./training-data.js");
function validateLinks(candidate) {
  for (const requirement of requirements) {
    assert.ok(
      cases.some((item) => item.requirement === requirement.id),
      "Requirement has no case",
    );
  }
  for (const item of cases) {
    assert.ok(
      requirements.some((req) => req.id === item.requirement),
      "Unknown requirement",
    );
  }
  for (const result of candidate) {
    assert.ok(
      run.selected.includes(result.caseId),
      "Result outside run selection",
    );
    if (result.status === "Failed") {
      assert.ok(
        result.defects.includes(bug.key),
        "Training failure must reference QA-17",
      );
      assert.equal(bug.caseId, result.caseId);
      assert.equal(bug.resultId, result.id);
      assert.equal(bug.runId, run.id);
      assert.equal(bug.build, run.build);
    }
  }
}
validateLinks(results);
const broken = results.map((item) => ({ ...item, defects: [] }));
assert.throws(() => validateLinks(broken));
assert.equal(
  cases.find((item) => item.id === bug.caseId).requirement,
  bug.requirement,
);
assert.equal(bug.requirement, "REQ-02");
console.log("COVERAGE: REQ-01..REQ-03 each have a case");
console.log("TRACE: REQ-02 -> C102 -> R15/RES-2 -> QA-17");
console.log("NEGATIVE-CHECK: missing defect reference rejected");
