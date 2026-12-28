import assert from "node:assert/strict";
type User = { id: number; name: string; age: number };
// Общий массив тестовых данных (как в реальном проекте)
const users: User[] = [
  { id: 1, name: "Ann", age: 30 },
  { id: 2, name: "Bob", age: 25 },
  { id: 3, name: "Cid", age: 35 },
];
// ПЛОХО: sort мутирует вход
function sortByAgeBad(arr: User[]): User[] {
  return arr.sort((a, b) => a.age - b.age); // МУТИРУЕТ arr!
}
// ХОРОШО: toSorted не мутирует
function sortByAgeGood(arr: User[]): User[] {
  return arr.toSorted((a, b) => a.age - b.age);
}
// Применяем плохую версию — users пересортирован
sortByAgeBad(users);
// С noUncheckedIndexedAccess users[0] — User | undefined (M2-03)
const firstAfterBad: User | undefined = users[0];
if (firstAfterBad !== undefined) {
  assert.equal(firstAfterBad.id, 2); // Bob (age 25) теперь первый
}
// users ПЕРЕСОРТИРОВАН — следующий тест это унаследует
// Свежий массив для правильной версии
const freshUsers: User[] = [
  { id: 1, name: "Ann", age: 30 },
  { id: 2, name: "Bob", age: 25 },
  { id: 3, name: "Cid", age: 35 },
];
const sortedGood: User[] = sortByAgeGood(freshUsers);
const firstFresh: User | undefined = freshUsers[0];
const firstSorted: User | undefined = sortedGood[0];
if (firstFresh !== undefined && firstSorted !== undefined) {
  assert.equal(firstFresh.id, 1); // исходный не изменился
  assert.equal(firstSorted.id, 2); // отсортированный — Bob первым
}
console.log("mutation test: 4/4 проверки прошли");
