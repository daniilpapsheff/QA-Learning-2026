import * as assert from "node:assert/strict";
type Item = {
  id: string;
  price: number;
  details: { quantity: number };
};

const template: Item[] = [
  { id: "B", price: 100, details: { quantity: 2 } },
  { id: "A", price: 20, details: { quantity: 1 } },
];
function prepareData(source: Item[], quantity: number): Item[] {
  const copy = structuredClone(source);
  copy[0].details.quantity = quantity;
  return copy.toSorted((a, b) => a.price - b.price);
}
const double = prepareData(template, 5);
assert.equal(double[0].id, "A");
assert.equal(double[1].id, "B");
assert.deepEqual(double[1].details.quantity, 5);
assert.deepEqual(template[0].details.quantity, 2);
assert.equal(template[0].id, "B");
assert.deepEqual(template, [
  { id: "B", price: 100, details: { quantity: 2 } },
  { id: "A", price: 20, details: { quantity: 1 } },
]);
assert.notStrictEqual(template[0], double[1]);
assert.notStrictEqual(template[1], double[0]);
assert.notStrictEqual(template[0].details, double[1].details);
assert.notStrictEqual(template[1].details, double[0].details);
console.log("HOME-DATA: OK");
