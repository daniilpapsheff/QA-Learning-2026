const assert = require("node:assert/strict");
const { bug } = require("./training-data.js");
const item = { ...bug, steps: [...bug.steps] };
const history = [];
const workflow = {
  Open: ["In Progress"],
  "In Progress": ["Ready for QA"],
  "Ready for QA": ["Done", "Reopened"],
  Reopened: ["In Progress"],
  Done: ["Reopened"],
};
function move(next, retest) {
  assert.ok(
    workflow[item.status].includes(next),
    "Transition not allowed in the training workflow",
  );
  if (next === "Done") {
    assert.ok(retest, "Retest evidence is required");
    assert.equal(retest.caseId, item.caseId);
    assert.equal(retest.status, "Passed");
    assert.equal(retest.build, "1.3.1");
    assert.equal(retest.environment, item.environment);
  }
  history.push({ from: item.status, to: next });
  item.status = next;
}
assert.ok(item.title.includes("wrong password"));
assert.equal(item.steps.length, 3);
assert.ok(item.expected.length > 0 && item.actual.length > 0);
assert.throws(() => move("Done"));
move("In Progress");
move("Ready for QA");
assert.throws(() => move("Done"));
assert.throws(() =>
  move("Done", {
    caseId: "C102",
    status: "Failed",
    build: "1.3.1",
    environment: "training-staging",
  }),
);
move("Reopened");
move("In Progress");
move("Ready for QA");
move("Done", {
  caseId: "C102",
  status: "Passed",
  build: "1.3.1",
  environment: "training-staging",
});
assert.equal(item.status, "Done");
assert.equal(bug.status, "Open");
assert.equal(history.length, 6);
console.log("BUG: QA-17; complete training report");
console.log("WORKFLOW: premature closure rejected; reopen supported");
console.log("RETEST: C102 Passed on 1.3.1; bug Done");
