const assert = require("node:assert/strict");
const quantity = 2;
{
  assert.strictEqual(quantity, 2);
  const quantity = 3;
  assert.strictEqual(quantity, 3);
}
