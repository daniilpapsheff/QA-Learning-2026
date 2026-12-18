const assert = require("node:assert/strict");
const { story } = require("./story-data.js");
const types = new Set([
  "Business",
  "Functional",
  "NFR",
  "Security",
  "UX",
  "Data",
]);
const forced = ["удобно", "правильно", "нормально", "хорошо", "как-нибудь"];
function validateQuestions(questions) {
  const issues = [];
  const ids = new Set();
  for (const q of questions) {
    if (ids.has(q.id)) issues.push({ code: "DUPLICATE_QUESTION", ref: q.id });
    ids.add(q.id);
    if (!q.text.trim().endsWith("?"))
      issues.push({ code: "NOT_A_QUESTION", ref: q.id });
    if (q.text.trim().length < 25)
      issues.push({ code: "TOO_BROAD", ref: q.id });
    if (forced.some((word) => q.text.toLowerCase().includes(word))) {
      issues.push({ code: "LEADING_OR_VAGUE", ref: q.id });
    }
    if (!types.has(q.type)) issues.push({ code: "UNKNOWN_TYPE", ref: q.id });
    if (!q.owner.trim()) issues.push({ code: "NO_OWNER", ref: q.id });
    if (typeof q.blocking !== "boolean")
      issues.push({ code: "NO_BLOCKING_FLAG", ref: q.id });
    if (q.status === "answered") {
      if (q.answer.trim().length < 5)
        issues.push({ code: "EMPTY_ANSWER", ref: q.id });
      if (q.source.trim().length < 5)
        issues.push({ code: "NO_SOURCE", ref: q.id });
    }
    if (q.status === "open" && (q.answer.trim() || q.source.trim())) {
      issues.push({ code: "OPEN_WITH_ANSWER", ref: q.id });
    }
  }
  return issues;
}
const issues = validateQuestions(story.questions);
assert.deepEqual(issues, []);
const open = story.questions.filter((q) => q.status === "open");
const blockers = open.filter((q) => q.blocking);
const byOwner = {};
for (const q of story.questions) byOwner[q.owner] = (byOwner[q.owner] || 0) + 1;
const plan = story.questions
  .filter((q) => q.status === "open")
  .sort(
    (a, b) =>
      Number(b.blocking) - Number(a.blocking) || a.id.localeCompare(b.id),
  );
assert.equal(story.questions.length, 8);
assert.equal(open.length, 7);
assert.equal(blockers.length, 5);
assert.equal(plan[0].id, "Q-02");
console.log(`QUESTIONS: ${story.questions.length}; OPEN: ${open.length};
BLOCKING-OPEN: ${blockers.length}`);
console.log(`BY-OWNER: product=${byOwner.product};
product+security=${byOwner["product+security"]};
security=${byOwner.security}`);
console.log(`NEXT: ${plan[0].id} — ${plan[0].text}`);
console.log("INVALID: none");
console.log("READY-FOR-TEST: no");
const broken = story.questions.map((q) => ({ ...q }));
broken[0].source = "";
assert.ok(
  validateQuestions(broken).some(
    (i) => i.code === "NO_SOURCE" && i.ref === "Q-01",
  ),
);
broken[0].source = "Ответ владельца продукта, встреча 12.01.2026";
broken[1].text = "Блокировка входа";
assert.ok(
  validateQuestions(broken).some(
    (i) => i.code === "NOT_A_QUESTION" && i.ref === "Q-02",
  ),
);
console.log(
  "NEGATIVE-CHECK: unsourced answer and topic-without-question rejected",
);
