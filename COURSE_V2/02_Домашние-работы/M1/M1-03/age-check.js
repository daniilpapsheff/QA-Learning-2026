const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const file = path.join(__dirname, "age.json");
const groups = JSON.parse(fs.readFileSync(file, "utf-8"));

function validateAge(age) {
  if (!Number.isInteger(age) || age < 18 || age > 65) {
    throw new Error("BAD_AGE");
  }
  return age;
}
let check = 0;
for (const group of groups) {
  assert.ok(
    Array.isArray(group.values),
    group.class + ": values должен быть массивом",
  );
  assert.ok(group.values.length > 0, group.class + ": пустое значение");
  for (const age of group.values) {
    if (group.expect === "ok") {
      const result = validateAge(age);
      assert.strictEqual(result, age, group.class + ": " + age);
    } else {
      assert.throws(
        () => validateAge(age),
        new RegExp(group.expect),
        group.class + ": " + age,
      );
    }
    check++;
  }
}

console.log(check);
