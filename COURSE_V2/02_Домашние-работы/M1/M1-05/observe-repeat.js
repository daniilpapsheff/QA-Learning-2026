const assert = require("node:assert/strict");
function apply(total) {
  return Math.round(total * 0.9); // учебная ошибка: повторная скидка
}
const before = 1000;
const once = apply(before);
const twice = apply(once);
assert.strictEqual(once, 900);
assert.strictEqual(twice, 810);
assert.notStrictEqual(twice, 900);
console.log("OBSERVE: первый раз 900; повторно 810; по правилу 900");
