import * as assert from "node:assert/strict";
const template: string[] = ["A", "B", "C"];
assert.equal(template.at(0), "A");
assert.equal(template.at(-1), "C");
assert.equal(template.at(3), undefined);
const empty: string[] = [];
assert.equal(empty.at(-1), undefined);
assert.equal(template.includes("B"), true);
assert.equal(template.includes("X"), false);
assert.equal(template.indexOf("A"), 0);
assert.equal(template.indexOf("X"), -1);
const wrong = template.slice();
wrong.splice(wrong.indexOf("X"), 1); // -1 удаляет последний элемент
assert.deepEqual(wrong, ["A", "B"]);
function removeOne(source: string[], value: string): string[] {
  const copy = source.slice();
  const index = copy.indexOf(value);
  if (index !== -1) {
    copy.splice(index, 1);
  }
  return copy;
}
assert.deepEqual(removeOne(template, "X"), ["A", "B", "C"]);
assert.deepEqual(removeOne(template, "A"), ["B", "C"]);
assert.deepEqual(removeOne(template, "B"), ["A", "C"]);
assert.deepEqual(template, ["A", "B", "C"]);
assert.notStrictEqual(removeOne(template, "X"), template);
const unordered: number[] = [2, 9, 1];
assert.deepEqual(unordered.toReversed(), [1, 9, 2]);
assert.deepEqual(
  unordered.toSorted((a, b) => b - a),
  [9, 2, 1],
);
assert.deepEqual(unordered, [2, 9, 1]);
assert.equal([NaN].includes(NaN), true);
assert.equal([NaN].indexOf(NaN), -1);
console.log("LOOKUP: missing=-1; last=C");
console.log("LOOKUP: bad=[A,B]; fixed=[A,B,C]");
console.log("LOOKUP: OK");
