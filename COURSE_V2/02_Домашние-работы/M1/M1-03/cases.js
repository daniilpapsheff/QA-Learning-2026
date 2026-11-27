const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const {
  subtotal,
} = require("C:\\Users\\lfyz\\QA-Learning-2026\\COURSE_V2\\02_Домашние-работы\\M1\\M1-02\\cart.js");

const file = path.join(__dirname, "cases.json");
const groups = JSON.parse(fs.readFileSync(file, "utf8"));
let checked = 0;

for (const group of groups) {
  assert.ok(group.values.length > 0, group.class + ": пустой класс");
  for (const [price, quantity] of group.values) {
    if (group.expect === "ok") {
      const result = subtotal(price, quantity);
      assert.strictEqual(
        result,
        price * quantity,
        group.class + ": " + price + " x " + quantity,
      );
    } else {
      assert.throws(
        () => subtotal(price, quantity),
        new RegExp(group.expect),
        group.class,
      );
    }
    checked++;
  }
}
console.log(
  "CASES: " + groups.length + " классов, " + checked + " значений проверено",
);
