import assert from "node:assert/strict";
const original: number[] = [1, 2, 3, 4, 5];
// slice — НЕ мутирует, возвращает подмассив
const sliced: number[] = original.slice(1, 3); // от индекса 1 до 3 (не включая 3)
assert.deepEqual(sliced, [2, 3]);
assert.deepEqual(original, [1, 2, 3, 4, 5]); // не изменился
// slice с одним аргументом — от start до конца
assert.deepEqual(original.slice(2), [3, 4, 5]);
// slice с отрицательным start — с конца
assert.deepEqual(original.slice(-2), [4, 5]);
// slice end > length — не ошибка, берётся до конца (границы из M1-03)
assert.deepEqual(original.slice(3, 100), [4, 5]);
// slice(0, 0) — пустой массив
assert.deepEqual(original.slice(0, 0), []);
// splice — МУТИРУЕТ, возвращает УДАЛЁННОЕ
const copy: number[] = [...original]; // копия, чтобы не портить original
const removed: number[] = copy.splice(1, 2); // удалить 2 элемента с индекса 1
assert.deepEqual(removed, [2, 3]); // вернулось удалённое
assert.deepEqual(copy, [1, 4, 5]); // массив изменился
// splice с insert: второй аргумент 0 — ничего не удалять, только вставить
const inserted: number[] = [1, 2, 3];
inserted.splice(1, 0, 99, 100);
assert.deepEqual(inserted, [1, 99, 100, 2, 3]);
// ES2023: toSpliced — то же, но без мутации
const modern: number[] = original.toSpliced(1, 2);
assert.deepEqual(modern, [1, 4, 5]);
assert.deepEqual(original, [1, 2, 3, 4, 5]); // не изменился
console.log("slice/splice: 10/10 проверок прошли");
