import assert = require("node:assert/strict");
let coupon: string | null;
// Boolean возвращает boolean; сейчас условие ложно.
if (Boolean("")) {
  coupon = "SAVE";
} else {
  coupon = null;
}
let couponLength: number;
if (coupon === null) {
  couponLength = 0;
} else {
  couponLength = coupon.length;
}
assert.strictEqual(coupon, null);
assert.strictEqual(couponLength, 0);
coupon = "";
if (coupon !== null) {
  couponLength = coupon.length;
} else {
  couponLength = 0;
}
assert.strictEqual(coupon, "");
assert.strictEqual(couponLength, 0);
assert.strictEqual(Boolean(coupon), false);
const blankInput = " ";
const normalizedInput = blankInput.trim();
assert.strictEqual(normalizedInput.length, 0);
assert.strictEqual(normalizedInput === "", true);
assert.strictEqual(typeof Number("2x"), "number");
assert.strictEqual(Number.isNaN(Number("2x")), true);
console.log("ABSENCE-TS: null учтён; пустая строка сохранена");
console.log("TRIM-TS: сначала строка, затем её длина");
