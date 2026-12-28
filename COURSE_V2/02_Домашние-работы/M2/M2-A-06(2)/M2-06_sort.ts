import assert from "node:assert/strict";
const nums: number[] = [10, 1, 2, 20, 3];
// ПЛОХО: sort() без компаратора — сортирует как строки
const wrongSort: number[] = [...nums].sort();
// [...nums] — поверхностная копия (M2-04), чтобы не мутировать nums
assert.deepEqual(wrongSort, [1, 10, 2, 20, 3]);
// "1" < "10" < "2" < "20" < "3" — алфавитный порядок строк
// ХОРОШО: sort() с компаратором (callback из M2-05)
const rightSort: number[] = [...nums].sort((a, b) => a - b);
assert.deepEqual(rightSort, [1, 2, 3, 10, 20]);
// nums не изменился — мы работали с копией
assert.deepEqual(nums, [10, 1, 2, 20, 3]);
// ES2023: toSorted — то же, но без [...arr]
const modernSort: number[] = nums.toSorted((a, b) => a - b);
assert.deepEqual(modernSort, [1, 2, 3, 10, 20]);
assert.deepEqual(nums, [10, 1, 2, 20, 3]); // не изменился
// Убывание — b - a
const descending: number[] = nums.toSorted((a, b) => b - a);
assert.deepEqual(descending, [20, 10, 3, 2, 1]);
console.log("sort: 6/6 проверок прошли");
