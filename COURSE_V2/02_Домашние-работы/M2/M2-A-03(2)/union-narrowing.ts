import assert from "node:assert/strict";
type Id = string | number;
type User = { kind: "user"; id: Id; name: string };
type Guest = { kind: "guest"; sessionId: string };
type Actor = User | Guest;
function describe(actor: Actor): string {
  // narrowing через discriminant-поле kind
  if (actor.kind === "user") {
    // здесь actor: User
    const idStr = typeof actor.id === "number" ? actor.id.toFixed(0) : actor.id;
    return `user:${idStr}:${actor.name}`;
  }
  // здесь actor: Guest
  return `guest:${actor.sessionId}`;
}
function toDisplayId(id: Id): string {
  // narrowing через typeof
  if (typeof id === "number") return id.toFixed(0);
  return id.trim();
}
assert.equal(describe({ kind: "user", id: 42, name: "Ann" }), "user:42:Ann");
assert.equal(
  describe({ kind: "user", id: "u-1", name: "Bob" }),
  "user:u-1:Bob",
);
assert.equal(describe({ kind: "guest", sessionId: "s-9" }), "guest:s-9");
assert.equal(toDisplayId(7), "7");
assert.equal(toDisplayId("  u-2  "), "u-2");
console.log("union+narrowing: 5/5 проверок прошли");
