import assert = require("node:assert/strict");
const original = {
  price: 100,
  quantity: 2,
  total: 200,
  delivery: { city: "Москва", fee: 0 },
};
const copy = structuredClone(original);
assert.notStrictEqual(copy, original);
assert.notStrictEqual(copy.delivery, original.delivery);
assert.deepStrictEqual(copy, original);
copy.quantity = 3;
copy.delivery.city = "Казань";
copy.delivery.fee = 200;
copy.total = copy.price * copy.quantity + copy.delivery.fee;
assert.strictEqual(copy.total, 500);
assert.strictEqual(copy.delivery.city, "Казань");
assert.strictEqual(copy.delivery.fee, 200);
// Ожидание исходника записано отдельно, не взято из copy.
assert.deepStrictEqual(original, {
  price: 100,
  quantity: 2,
  total: 200,
  delivery: { city: "Москва", fee: 0 },
});
console.log("DEEP: копия 500, исходник 200");
console.log("DEEP: доставка копии не изменила исходную");
