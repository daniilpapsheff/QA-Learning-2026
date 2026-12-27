import assert from "node:assert/strict";
// ПЛОХО: any пропускает всё, баг всплывёт в рантайме
function getUserNameAny(user: any): string {
  return user.name.toUpperCase(); // если user = {} — рантайм-ошибка
}
// ХОРОШО: unknown требует проверки
function getUserNameUnknown(user: unknown): string {
  if (typeof user !== "object" || user === null || !("name" in user)) {
    return "UNKNOWN";
  }
  // после проверки TypeScript знает: user — object с полем name
  const name = (user as { name: unknown }).name;
  if (typeof name !== "string") return "UNKNOWN";
  return name.toUpperCase();
}

assert.equal(getUserNameUnknown({ name: "alice" }), "ALICE");
assert.equal(getUserNameUnknown({}), "UNKNOWN");
assert.equal(getUserNameUnknown(null), "UNKNOWN");
assert.equal(getUserNameUnknown({ name: 42 }), "UNKNOWN");

assert.throws(() => getUserNameAny({}), /Cannot read properties/);
assert.throws(() => getUserNameAny(null), /Cannot read properties/);

console.log("unknown: 4/4 проверки; any 2/2 рантайм-ошибки пойманы");
