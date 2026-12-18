const assert = require("node:assert/strict");
const { story } = require("./story-data.js");
const questionById = new Map(story.questions.map((q) => [q.id, q]));
const caseById = new Map();
for (const testCase of story.cases) {
  assert.equal(
    caseById.has(testCase.id),
    false,
    `Duplicate case
${testCase.id}`,
  );
  caseById.set(testCase.id, testCase);
}
function statusFor(ac) {
  if (ac.cases.length > 0 && ac.measurable) return "Covered";
  const waits = ac.dependsOn.some(
    (id) => questionById.get(id).status === "open",
  );
  if (waits) return "Pending";
  return "Gap";
}
const rows = story.acceptance.map((ac) => ({ ac, status: statusFor(ac) }));
for (const row of rows) {
  const cases = row.ac.cases.join(", ") || "-";
  const waits =
    row.ac.dependsOn
      .filter((id) => questionById.get(id).status === "open")
      .join(", ") || "-";
  console.log(`${row.ac.id}: ${row.status}; cases=${cases}; waits=${waits}`);
}
const covered = rows.filter((r) => r.status === "Covered").length;
const pending = rows.filter((r) => r.status === "Pending").length;
const gaps = rows.filter((r) => r.status === "Gap").length;
const orphans = story.cases.filter(
  (testCase) => !story.acceptance.some((ac) => ac.id === testCase.ac),
);
assert.equal(covered, 2);
assert.equal(pending, 2);
assert.equal(gaps, 0);
assert.equal(orphans.length, 0);
console.log(`COVERAGE: covered=${covered}; pending=${pending}; gaps=${gaps}`);
console.log("ORPHANS: none");
const missing = story.acceptance.map((ac) => ({
  ...ac,
  cases: ac.id === "AC-2" ? [] : [...ac.cases],
}));
assert.equal(missing.find((ac) => ac.id === "AC-2").cases.length, 0);
assert.equal(statusFor(missing.find((ac) => ac.id === "AC-2")), "Gap");
const orphan = [
  ...story.cases,
  { id: "TC-99", ac: "AC-99", kind: "negative", title: "Broken link" },
];
assert.equal(
  orphan.some(
    (testCase) => !story.acceptance.some((ac) => ac.id === testCase.ac),
  ),
  true,
);
console.log("NEGATIVE-CHECK: missing case makes a gap; orphan case rejected");
