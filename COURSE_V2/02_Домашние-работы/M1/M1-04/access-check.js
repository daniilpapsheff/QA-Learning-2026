const path = require("node:path");
const assert = require("node:assert/strict");
const dir = path.resolve(process.argv[2] || ".");
const { canAccess } = require(path.join(dir, "access.js"));
let checked = 0;
for (const age of [17, 18, 19, 64, 65, 66]) {
  for (const accepted of [false, true]) {
    const expected = accepted && age >= 18 && age <= 65;
    assert.strictEqual(canAccess(age, accepted), expected);
    checked++;
  }
}
assert.strictEqual(canAccess("18", true), false);
assert.strictEqual(canAccess(18.5, true), false);
assert.throws(() => canAccess(18, "true"), /BAD_FLAGS/);
console.log("ACCESS: " + checked + " комбинаций и 3 риска типа пройдены");
