import * as assert from "node:assert/strict";
function removeOne(source: string[], value: string): string[] {
  const copy = source.slice();
  const index = copy.indexOf(value);
  if (index !== -1) {
    copy.splice(index, 1);
  }
  return copy;
}
const template: string[] = ["A", "B", "C"];

assert.deepStrictEqual(removeOne(template, "X"), ["A", "B", "C"]);
assert.deepStrictEqual(removeOne(template, "A"), ["B", "C"]);
assert.deepStrictEqual(removeOne(template, "B"), ["A", "C"]);
const empty: string[] = [];
assert.deepStrictEqual(removeOne(empty, "A"), []);
const double: string[] = ["A", "A", "B"];
assert.deepStrictEqual(removeOne(double, "A"), ["A", "B"]);
assert.deepStrictEqual(template, ["A", "B", "C"]);
assert.notStrictEqual(removeOne(template, "A"), template);
console.log("HOME-REMOVE: OK");
