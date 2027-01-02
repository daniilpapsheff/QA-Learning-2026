import assert from "node:assert/strict";
// test: проверка формата email простым шаблоном
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
assert.equal(emailRe.test("user@example.com"), true);
assert.equal(emailRe.test("bad@"), false); // нет домена с точкой
assert.equal(emailRe.test("a b@c.com"), false); // пробел в локальной части
assert.equal(emailRe.test("user@example"), false); // нет точки после @
// match без g: только первое совпадение
const text = "abc123def456";
const first = text.match(/\d+/);
assert.ok(first !== null);
assert.equal(first[0], "123");
// match с g: все совпадения
const all = text.match(/\d+/g);
assert.ok(all !== null);
assert.deepEqual(all, ["123", "456"]);
// replace: заменить все пробелы на один
const cleaned = "  hello   world  ".replace(/\s+/g, " ").trim();
assert.equal(cleaned, "hello world");
// split: разрезать по запятой или точке с запятой + пробелы
const parts = "a,b; c".split(/[,;]\s*/);
assert.deepEqual(parts, ["a", "b", "c"]);
// match не нашёл — null, а не []
assert.equal("no digits".match(/\d+/), null);
console.log("regex basics: 9/9 проверок прошли");
