import assert = require("node:assert/strict");
function double(value: number): number {
  return value * 2;
}
const quantities = [2, 3];
const doubled = quantities.map(double);
assert.deepStrictEqual(doubled, [4, 6]);
assert.deepStrictEqual(quantities, [2, 3]);
console.log("MAP-CALLBACK: функция вызвана для 2 и 3; получены 4 и 6");
