const assert = require("node:assert/strict");
const price = 500;
let total = 1000;
{
  const total = 900; // отдельное внутреннее имя, не изменение внешнего
  const quantity = 2;
  assert.strictEqual(price * quantity, 1000);
  assert.strictEqual(total, 900);
}
assert.strictEqual(total, 1000);
{
  total = 900; // присваивание внешнему let без нового объявления
}
assert.strictEqual(total, 900);
console.log("SCOPE: внутреннее 900; внешнее 1000; после присваивания 900");
