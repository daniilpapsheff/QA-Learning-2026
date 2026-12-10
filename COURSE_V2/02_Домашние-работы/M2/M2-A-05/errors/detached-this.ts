import assert = require("node:assert/strict");
const cart = {
  price: 100,
  calculate(this: { price: number }, quantity: number): number {
    return this.price * quantity;
  },
};
const detached = cart.calculate;
const actualTotal = detached(3);
assert.strictEqual(actualTotal, 300);
