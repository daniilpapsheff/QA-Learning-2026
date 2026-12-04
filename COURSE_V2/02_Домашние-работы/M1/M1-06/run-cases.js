const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const source = process.argv[2];
const target = process.argv[3];
assert.ok(source && target, "нужны пути набора и результата");
assert.notStrictEqual(
  path.resolve(source),
  path.resolve(target),
  "результат не должен перезаписывать набор",
);
const suite = JSON.parse(fs.readFileSync(path.resolve(source), "utf8"));
function observe(test) {
  const input = test.input;
  if (test.kind === "qty") {
    if (
      !Number.isInteger(input.quantity) ||
      input.quantity < 1 ||
      input.quantity > 10
    ) {
      return { error: "BAD_QUANTITY" };
    }
    return { total: input.quantity * 500 };
  }
  assert.strictEqual(test.kind, "apply", "неизвестный kind");
  assert.ok(
    ["READY", "DISCOUNTED", "ORDERED"].includes(input.status),
    "неподдерживаемое исходное состояние",
  );
  assert.ok(
    Number.isInteger(input.times) && input.times > 0,
    "times: положительное целое",
  );
  assert.strictEqual(
    input.total,
    input.status === "READY" ? 1000 : 900,
    "сумма не соответствует исходному состоянию",
  );
  let current = { status: input.status, total: input.total };
  for (let i = 0; i < input.times; i++) {
    if (current.status === "ORDERED") {
      return { error: "INVALID_TRANSITION", ...current };
    }
    if (current.status === "READY") {
      current = { status: "DISCOUNTED", total: 900 };
    }
  }
  return current;
}
const results = [];
for (const test of suite.cases) {
  const actual = observe(test);
  let status = "Pass";
  try {
    assert.deepStrictEqual(actual, test.expected);
  } catch (error) {
    if (error.code !== "ERR_ASSERTION") {
      throw error;
    }
    status = "Fail";
  }
  results.push({ caseId: test.id, status, actual });
}
const report = {
  runId: "RUN-TRAIN-01",
  model: "training-v1",
  node: process.version,
  results,
};
fs.writeFileSync(path.resolve(target), JSON.stringify(report, null, 2), "utf8");
const passed = results.filter((item) => item.status === "Pass").length;
console.log(
  "RUN: " + passed + "/" + results.length + " Pass; результат сохранён",
);
if (passed !== results.length) {
  process.exitCode = 1;
}
