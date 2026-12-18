const assert = require("node:assert/strict");
function blockedOnFifth(attempts) {
  return attempts >= 5;
}
function blockedAfterFifth(attempts) {
  return attempts > 5;
}
const rows = [0, 1, 4, 5, 6].map((attempts) => ({
  attempts,
  onFifth: blockedOnFifth(attempts),
  afterFifth: blockedAfterFifth(attempts),
}));
for (const row of rows) {
  console.log(`${row.attempts}: on-fifth=${row.onFifth ? "yes" : "no"}; after-
fifth=${row.afterFifth ? "yes" : "no"}`);
}
assert.equal(blockedOnFifth(4), false);
assert.equal(blockedOnFifth(5), true);
assert.equal(blockedAfterFifth(5), false);
assert.equal(blockedAfterFifth(6), true);
assert.notEqual(blockedOnFifth(5), blockedAfterFifth(5));
assert.equal(blockedOnFifth(4), blockedAfterFifth(4));
assert.equal(blockedOnFifth(6), blockedAfterFifth(6));
console.log("BOUNDARY: 4 allowed by both; 5 differs; 6 blocked by both");
console.log("QUESTION: is the fifth attempt denied or only the sixth?");
