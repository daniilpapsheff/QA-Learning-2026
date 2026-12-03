const assert = require("node:assert/strict");
const allowed = {
  New: ["Triaged", "Duplicate", "Not a Bug"],
  Triaged: ["In Progress", "Deferred"],
  "In Progress": ["Ready for Retest"],
  "Ready for Retest": ["Closed", "Reopened"],
  Reopened: ["In Progress"],
  Deferred: ["Triaged"],
  Closed: [],
  Duplicate: [],
  "Not a Bug": [],
};
function move(from, to, retestPassed) {
  assert.ok(allowed[from] && allowed[from].includes(to), "BAD_TRANSITION");
  if (from === "Ready for Retest") {
    assert.strictEqual(
      typeof retestPassed,
      "boolean",
      "нужен результат retest",
    );
    assert.strictEqual(
      to,
      retestPassed ? "Closed" : "Reopened",
      "статус противоречит результату retest",
    );
  }
  return to;
}
let status = "New";
status = move(status, "Triaged");
status = move(status, "In Progress");
status = move(status, "Ready for Retest");
status = move(status, "Reopened", false);
assert.strictEqual(status, "Reopened");
status = move(status, "In Progress");
status = move(status, "Ready for Retest");
status = move(status, "Closed", true);
assert.strictEqual(status, "Closed");
assert.throws(() => move("In Progress", "Closed"), /BAD_TRANSITION/);
assert.throws(
  () => move("Ready for Retest", "Closed", false),
  /статус противоречит/,
);
console.log("LIFECYCLE: неуспешный retest — Reopened; успешный — Closed");
