import * as assert from "node:assert/strict";
type Product = {
  id: string;
  price: number;
  details: { quantity: number };
};
const template: Product[] = [
  { id: "B", price: 100, details: { quantity: 2 } },
  { id: "A", price: 20, details: { quantity: 1 } },
];
const sorted = template.toSorted((a, b) => a.price - b.price);
assert.notStrictEqual(sorted, template);
assert.strictEqual(sorted[0], template[1]); // объект остался общим
assert.equal(sorted[0].id, "A");
assert.equal(template[0].id, "B");
const independent = structuredClone(template);
independent[0].details.quantity = 5;
assert.equal(independent[0].details.quantity, 5);
assert.equal(template[0].details.quantity, 2);
assert.notStrictEqual(independent[0], template[0]);
assert.notStrictEqual(independent[0].details, template[0].details);
const first: Product = template[0];
assert.equal(template.includes(first), true);
assert.equal(
  template.includes({
    id: "B",
    price: 100,
    details: { quantity: 2 },
  }),
  false,
);
console.log("OBJECTS: order copy keeps object references");
console.log("OBJECTS: deep quantity=5; template quantity=2");
console.log("OBJECTS: OK");
