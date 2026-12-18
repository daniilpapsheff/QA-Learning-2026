const assert = require("node:assert/strict");
const { story } = require("./story-data.js");
const acIds = new Set(story.acceptance.map((ac) => ac.id));
const caseIds = new Set();
for (const testCase of story.cases) {
  assert.equal(caseIds.has(testCase.id), false, `Duplicate ${testCase.id}`);
  assert.ok(acIds.has(testCase.ac), `Unknown AC ${testCase.ac}`);
  caseIds.add(testCase.id);
}
for (const ac of story.acceptance) {
  for (const id of ac.cases) assert.ok(caseIds.has(id), `Unknown case ${id}`);
  if (ac.cases.length > 0) {
    const linked = ac.cases.map((id) => story.cases.find((c) => c.id === id));
    console.log(
      `TRACE: ${story.id} -> ${ac.id} -> ${linked.map((c) => `${c.id} (${c.kind})`).join(", ")}`,
    );
  }
}
const kinds = new Set(story.cases.map((c) => c.kind));
assert.ok(kinds.has("positive"));
assert.ok(kinds.has("negative"));
assert.equal(
  story.cases.some((c) => c.kind === "boundary"),
  false,
);
console.log("PENDING: AC-3 boundary case waits for Q-02..Q-04");
console.log("CASE-LINKS: valid");
