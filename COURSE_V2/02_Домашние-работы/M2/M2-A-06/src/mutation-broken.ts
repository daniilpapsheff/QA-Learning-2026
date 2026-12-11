import * as assert from "node:assert/strict";
const template: number[] = [100, 3, 20];
const prepared = template.sort((a, b) => a - b);
assert.deepEqual(prepared, [3, 20, 100]);
console.log("BROKEN: checking template");
assert.deepEqual(template, [100, 3, 20]);
