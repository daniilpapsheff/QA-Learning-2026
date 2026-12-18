const assert = require("node:assert/strict");
const { story } = require("./story-data.js");
const vague = [
  "быстро",
  "удобно",
  "правильно",
  "нормально",
  "безопасно",
  "надёжно",
  "качественно",
];
function findVagueWords(value) {
  const lower = value.toLowerCase();
  return vague.filter((word) => lower.includes(word));
}
function reviewStory(candidate) {
  const issues = [];
  if (!candidate.persona.trim())
    issues.push({ code: "STORY_NO_PERSONA", ref: candidate.id });
  if (!candidate.value.trim())
    issues.push({ code: "STORY_NO_VALUE", ref: candidate.id });
  if (candidate.scope.length === 0)
    issues.push({ code: "STORY_NO_SCOPE", ref: candidate.id });
  for (const word of findVagueWords(candidate.action)) {
    issues.push({ code: "STORY_VAGUE_TERM", ref: candidate.id, detail: word });
  }
  for (const ac of candidate.acceptance) {
    if (!ac.measurable || ac.metric.trim().length < 10) {
      issues.push({ code: "AC_NOT_TESTABLE", ref: ac.id });
    }
    if (ac.cases.length === 0 && ac.dependsOn.length === 0) {
      issues.push({ code: "AC_WITHOUT_EVIDENCE", ref: ac.id });
    }
  }
  const questions = new Map(candidate.questions.map((q) => [q.id, q]));
  for (const ac of candidate.acceptance) {
    for (const id of ac.dependsOn)
      assert.ok(questions.has(id), `Unknown question ${id}`);
  }
  for (const q of candidate.questions) {
    if (!q.owner.trim()) issues.push({ code: "QUESTION_NO_OWNER", ref: q.id });
    if (q.status === "answered" && (!q.answer.trim() || !q.source.trim())) {
      issues.push({ code: "ANSWER_UNSOURCED", ref: q.id });
    }
    if (q.status === "open" && q.blocking)
      issues.push({ code: "OPEN_BLOCKER", ref: q.id });
  }
  const openBlockers = candidate.questions.filter(
    (q) => q.status === "open" && q.blocking,
  );
  const pending = candidate.acceptance.filter(
    (ac) =>
      ac.cases.length === 0 &&
      ac.dependsOn.some((id) => questions.get(id).status === "open"),
  );
  return { issues, openBlockers, pending, readyForTest: issues.length === 0 };
}
const report = reviewStory(story);
for (const issue of report.issues) {
  console.log(
    `ISSUE: ${issue.code}; ${issue.ref}${
      issue.detail ? "; " + issue.detail : ""
    }`,
  );
}
assert.equal(report.issues.length, 8);
assert.equal(report.openBlockers.length, 5);
assert.equal(report.pending.length, 2);
assert.equal(report.readyForTest, false);
assert.ok(
  report.issues.some(
    (i) => i.code === "STORY_VAGUE_TERM" && i.detail === "быстро",
  ),
);
assert.ok(
  report.issues.some((i) => i.code === "AC_NOT_TESTABLE" && i.ref === "AC-3"),
);
assert.ok(
  report.issues.some((i) => i.code === "OPEN_BLOCKER" && i.ref === "Q-02"),
);
console.log(
  `SUMMARY: issues=${report.issues.length}; open-blockers=${report.openBlockers.length}; pending-ac=${report.pending.length}`,
);
console.log("READY-FOR-TEST: no");
