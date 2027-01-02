import assert from "node:assert/strict";
// 1. Без g — только первое совпадение
const text = "id=1 id=22 id=333";
const noG = text.match(/id=\d+/);
assert.ok(noG !== null);
assert.equal(noG[0], "id=1"); // только первое
const withG = text.match(/id=\d+/g);
assert.ok(withG !== null);
assert.deepEqual(withG, ["id=1", "id=22", "id=333"]);
// 2. Жадность: .* захватывает как можно больше
const html = "<b>one</b><b>two</b>";
const greedy = html.match(/<b>.*<\/b>/);
assert.ok(greedy !== null);
assert.equal(greedy[0], "<b>one</b><b>two</b>"); // одно большое совпадение
// Ленивый .*? — минимальный захват
const lazy = html.match(/<b>.*?<\/b>/g);
assert.ok(lazy !== null);
assert.deepEqual(lazy, ["<b>one</b>", "<b>two</b>"]);
// 3. replace без g — только первое вхождение
const oneSpace = "a b c".replace(/\s/, "_");
assert.equal(oneSpace, "a_b c"); // заменился только первый пробел
const allSpaces = "a b c".replace(/\s/g, "_");
assert.equal(allSpaces, "a_b_c");
// 4. test с флагом g — stateful: regex запоминает позицию
const reG = /a/g;
assert.equal(reG.test("a"), true); // нашёл с позиции 0, lastIndex = 1
assert.equal(reG.test("a"), false); // ищет с позиции 1 — там конец
// Без g — stateless, можно вызывать сколько угодно
const reNoG = /a/;
assert.equal(reNoG.test("a"), true);
assert.equal(reNoG.test("a"), true);
console.log("regex pitfalls: 10/10 проверок прошли");
