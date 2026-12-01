const path = require("node:path");
const assert = require("node:assert/strict");
const dir = path.resolve(process.argv[2] || ".");
const { step } = require(path.join(dir, "cart-state.js"));
const starting = {
  EMPTY: { status: "EMPTY", total: 0 },
  READY: { status: "READY", total: 1000 },
  DISCOUNTED: { status: "DISCOUNTED", total: 900 },
  ORDERED: { status: "ORDERED", total: 900 },
};
// Независимые ожидания: четыре ячейки на каждое состояние.
const expected = {
  EMPTY: [["READY", 1000], null, null, ["EMPTY", 0]],
  READY: [
    ["READY", 1000],
    ["DISCOUNTED", 900],
    ["ORDERED", 1000],
    ["EMPTY", 0],
  ],
  DISCOUNTED: [
    ["READY", 1000],
    ["DISCOUNTED", 900],
    ["ORDERED", 900],
    ["EMPTY", 0],
  ],
  ORDERED: [null, null, null, ["EMPTY", 0]],
};
const events = ["ADD", "APPLY", "CHECKOUT", "RESET"];
let checked = 0;
for (const name of Object.keys(starting)) {
  for (let i = 0; i < events.length; i++) {
    const before = { ...starting[name] };
    const snapshot = { ...before };
    const want = expected[name][i];
    const label = name + " + " + events[i];
    if (want === null) {
      assert.throws(() => step(before, events[i]), /INVALID_TRANSITION/, label);
    } else {
      assert.deepStrictEqual(
        step(before, events[i]),
        { status: want[0], total: want[1] },
        label,
      );
    }
    assert.deepStrictEqual(before, snapshot, "изменён вход: " + label);
    checked++;
  }
}
function follow(eventsToRun) {
  let current = { status: "EMPTY", total: 0 };
  for (const event of eventsToRun) {
    current = step(current, event);
  }
  return current;
}
assert.deepStrictEqual(
  follow(["ADD", "APPLY", "APPLY", "CHECKOUT"]),
  { status: "ORDERED", total: 900 },
  "повторная скидка",
);
assert.deepStrictEqual(
  follow(["ADD", "APPLY", "ADD", "APPLY"]),
  { status: "DISCOUNTED", total: 900 },
  "сброс старой скидки",
);
assert.deepStrictEqual(
  follow(["ADD", "CHECKOUT", "RESET", "ADD"]),
  { status: "READY", total: 1000 },
  "новая сессия",
);
console.log("STATE: " + checked + " пар и 3 последовательности пройдены");
