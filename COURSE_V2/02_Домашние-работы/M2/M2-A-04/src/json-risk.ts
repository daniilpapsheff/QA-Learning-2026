import assert = require("node:assert/strict");
const original = { quantity: 2, note: undefined };
const copy = structuredClone(original);
assert.strictEqual("note" in original, true);
assert.strictEqual("note" in copy, true);
assert.strictEqual(copy.note, undefined);
assert.strictEqual(JSON.stringify(original), '{"quantity":2}');
console.log("JSON-RISK: свойство undefined потерялось в JSON-тексте");
console.log("CLONE: свойство note со значением undefined сохранено");
