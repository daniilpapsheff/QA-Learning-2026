import * as assert from "node:assert/strict";
function isAllowedQuantity(quantity: number): boolean {
  return Number.isInteger(quantity) && quantity >= 1 && quantity <= 5;
}
const template: number[] = [6, 0, 5, 1];
const ordered = template.toSorted((a, b) => a - b);
assert.deepEqual(ordered, [0, 1, 5, 6]);
assert.deepEqual(template, [6, 0, 5, 1]);
assert.equal(isAllowedQuantity(ordered[0]), false);
assert.equal(isAllowedQuantity(ordered[1]), true);
assert.equal(isAllowedQuantity(ordered[2]), true);
assert.equal(isAllowedQuantity(ordered[3]), false);
assert.equal(isAllowedQuantity(1.5), false);
assert.deepEqual(ordered.slice(1, 3), [1, 5]);
console.log("BOUNDARIES: ordered=[0,1,5,6]; original=[6,0,5,1]");
console.log("BOUNDARIES: false,true,true,false; decimal=false");
console.log("BOUNDARIES: OK");
