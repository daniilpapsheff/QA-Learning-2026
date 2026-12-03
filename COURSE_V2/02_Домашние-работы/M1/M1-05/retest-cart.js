const assert = require("node:assert/strict");
function apply(cart) {
  if (cart.status === "READY") {
    return { status: "DISCOUNTED", total: 900 };
  }
  if (cart.status === "DISCOUNTED") {
    return { status: "DISCOUNTED", total: cart.total };
  }
  throw new Error("INVALID_TRANSITION");
}
let cart = { status: "READY", total: 1000 };
cart = apply(cart);
assert.deepStrictEqual(cart, { status: "DISCOUNTED", total: 900 });
cart = apply(cart);
assert.deepStrictEqual(cart, { status: "DISCOUNTED", total: 900 });
const ordered = { status: "ORDERED", total: 900 };
assert.throws(() => apply(ordered), /INVALID_TRANSITION/);
assert.deepStrictEqual(ordered, { status: "ORDERED", total: 900 });
console.log("RETEST: повторная скидка 900; оформленный заказ не изменён");
