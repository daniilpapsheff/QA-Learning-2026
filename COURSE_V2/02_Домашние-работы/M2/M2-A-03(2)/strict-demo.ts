import assert from "node:assert/strict";
// Пример A: noImplicitAny — параметр без типа
// В strict: ошибка компиляции "Parameter 's' implicitly has an 'any' type"
// В non-strict: компилируется, s: any
function getLength(s: string): number {
  return s.length;
}
// Пример B: strictNullChecks — null нельзя в string
// В strict: ошибка "Type 'null' is not assignable to type 'string'"
// В non-strict: компилируется
function safeName(user: { name: string } | null): string {
  if (user === null) return "ANON";
  return user.name;
}
// Пример C: useUnknownInCatchVariables — e: unknown
function parseJsonSafe(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch (e: unknown) {
    if (e instanceof SyntaxError) return { error: e.message };
    return { error: "unknown error" };
  }
}
// Пример D: noUncheckedIndexedAccess — arr[0] это string | undefined
function firstOrDefault(arr: string[], fallback: string): string {
  const first = arr[0];
  if (first === undefined) return fallback;
  return first;
}
assert.equal(getLength("abc"), 3);
assert.equal(safeName(null), "ANON");
assert.equal(safeName({ name: "Bob" }), "Bob");
assert.deepEqual(parseJsonSafe("{bad"), { error: expectSyntaxMessage() });
assert.equal(firstOrDefault([], "N/A"), "N/A");
assert.equal(firstOrDefault(["x"], "N/A"), "x");
function expectSyntaxMessage(): string {
  try {
    JSON.parse("{bad");
  } catch (e) {
    return e instanceof SyntaxError ? e.message : "no";
  }
  return "no";
}
console.log("strict: 6/6 проверок прошли");
