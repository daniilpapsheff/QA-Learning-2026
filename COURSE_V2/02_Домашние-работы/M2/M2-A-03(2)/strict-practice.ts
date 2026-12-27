//М2-01 (const/let), М2-02 (null/undefined), М1-03 (граничные значения)
import assert from "node:assert/strict";
function validateScore(
  input: unknown,
): "ok" | "too_low" | "too_high" | "invalid" {
  if (
    typeof input !== "number" ||
    Number.isNaN(input) ||
    input < 0 ||
    input > 100
  ) {
    return "invalid";
  } else if (input >= 0 && input <= 59) {
    return "too_low";
  } else if (input >= 60 && input <= 89) {
    return "ok";
  } else {
    return "too_high";
  }
}

assert.strictEqual(validateScore(0), "too_low");
assert.strictEqual(validateScore(59), "too_low");
assert.strictEqual(validateScore(60), "ok");
assert.strictEqual(validateScore(89), "ok");
assert.strictEqual(validateScore(90), "too_high");
assert.strictEqual(validateScore(100), "too_high");
assert.strictEqual(validateScore(-1), "invalid");
assert.strictEqual(validateScore(null), "invalid");
assert.strictEqual(validateScore("abc"), "invalid");
assert.strictEqual(validateScore(NaN), "invalid");
