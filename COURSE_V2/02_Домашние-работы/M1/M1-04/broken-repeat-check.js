const path = require("node:path");
const assert = require("node:assert/strict");
const dir = path.resolve(process.argv[2] || ".");
const { step } = require(path.join(dir, "cart-state.js"));
let current = { status: "EMPTY", total: 0 };
for (const event of ["ADD", "APPLY", "APPLY"]) {
  current = step(current, event);
}
assert.strictEqual(current.status, "DISCOUNTED");
assert.strictEqual(current.total, 900, "BAD_TOTAL: " + current.total);
console.log("BROKEN: состояние проверено");
//старая проверка следилда только за тем что метка дискаунт присутсвовала после второго применения, но не отслеживала проверку суммы. следууя из спецификации дискаунт, скидка применяется один раз и повторный аплай не кменьшает сумму повторно
