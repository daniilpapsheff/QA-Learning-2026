const assert = require("node:assert/strict");
const { homeStory } = require("./home-story.js");
const defects = [];
const acById = new Map(homeStory.acceptance.map((ac) => [ac.id, ac]));
const openById = new Map(homeStory.questions.map((q) => [q.id, q]));
for (const ac of homeStory.acceptance) {
  if (!ac.measurable || ac.metric.trim().length < 10)
    defects.push(`AC_NOT_TESTABLE: ${ac.id}`);
  const waits = ac.dependsOn.some((id) => openById.get(id)?.status === "open");
  if (ac.measurable && ac.cases.length === 0 && !waits)
    defects.push(`AC_WITHOUT_CASE: ${ac.id}`);
  for (const id of ac.cases)
    assert.ok(
      homeStory.cases.some((c) => c.id === id),
      `Unknown case ${id}`,
    );
}
for (const q of homeStory.questions) {
  if (!q.owner.trim()) defects.push(`QUESTION_NO_OWNER: ${q.id}`);
  if (q.status === "answered" && (!q.answer.trim() || !q.source.trim()))
    defects.push(`ANSWER_UNSOURCED: ${q.id}`);
}
for (const testCase of homeStory.cases)
  assert.ok(acById.has(testCase.ac), `Unknown AC ${testCase.ac}`);
const measurable = homeStory.acceptance.filter(
  (ac) => ac.measurable && ac.metric.trim().length >= 10,
);
const covered = measurable.filter((ac) => ac.cases.length > 0).length;
const openBlockers = homeStory.questions.filter(
  (q) => q.status === "open" && q.blocking,
).length;
for (const item of defects) console.log(`DEFECT: ${item}`);
console.log(`HOME-CHECK: ${defects.length} defects`);
console.log(`HOME-COVERAGE: ${covered}/${measurable.length}`);
console.log(`HOME-OPEN-BLOCKERS: ${openBlockers}`);
const ready = defects.length === 0 && openBlockers === 0;
console.log(`HOME-READY: ${ready ? "yes" : "no"}`);
if (!ready) {
  console.error("Fix the defects above and run again");
  process.exitCode = 1;
}
assert.equal(openBlockers, 0);
