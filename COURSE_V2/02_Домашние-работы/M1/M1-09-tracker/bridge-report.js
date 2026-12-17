const assert = require("node:assert/strict");
const { bug } = require("./training-data.js");
const plainReport = {
  title: bug.title,
  preconditions: bug.preconditions,
  steps: [...bug.steps],
  expected: bug.expected,
  actual: bug.actual,
  environment: bug.environment,
  build: bug.build,
};
const trackerRecord = {
  ...plainReport,
  key: "QA-17",
  status: "Open",
  resultReference: "R15/RES-2",
  ownerRole: "Developer assigned during triage",
};
assert.deepEqual(trackerRecord.steps, plainReport.steps);
assert.equal(trackerRecord.expected, plainReport.expected);
assert.equal(trackerRecord.actual, plainReport.actual);
assert.equal(trackerRecord.build, "1.3.0");
assert.equal(trackerRecord.resultReference, "R15/RES-2");
console.log("BRIDGE-M1-07-M1-08: report content preserved");
console.log("TRACKER: stable key, workflow and run reference added");
