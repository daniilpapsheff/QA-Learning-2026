import assert = require("node:assert/strict");
const coupon: string | null = null;
const couponLength = coupon.length;
assert.strictEqual(couponLength, 0);
console.log("NULL-ERROR: эта строка не является результатом запуска");
