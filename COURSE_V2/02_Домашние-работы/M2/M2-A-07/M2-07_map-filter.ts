import assert from "node:assert/strict";
type User = { id: number; name: string; age: number };
const users: User[] = [
  { id: 1, name: "Ann", age: 30 },
  { id: 2, name: "Bob", age: 17 },
  { id: 3, name: "Cid", age: 35 },
  { id: 4, name: "Dan", age: 20 },
];
// map: имена всех пользователей — новый массив строк
const names: string[] = users.map((u) => u.name);
assert.deepEqual(names, ["Ann", "Bob", "Cid", "Dan"]);
// filter: только совершеннолетние — новый массив объектов
const adults: User[] = users.filter((u) => u.age >= 18);
assert.equal(adults.length, 3);
// adults[0] — Ann, adults[1] — Cid, adults[2] — Dan
// noUncheckedIndexedAccess: adults[0] это User | undefined (M2-03)
const firstAdult: User | undefined = adults[0];
assert.ok(firstAdult !== undefined);
assert.equal(firstAdult.name, "Ann");
// map + filter цепочкой: имена совершеннолетних
const adultNames: string[] = users
  .filter((u) => u.age >= 18)
  .map((u) => u.name);
assert.deepEqual(adultNames, ["Ann", "Cid", "Dan"]);
// Исходный users не изменился
assert.equal(users.length, 4);
assert.equal(users[0]?.name, "Ann");
// ЛОВУШКА: map без копии возвращает те же объекты по ссылке
const sameObjects: User[] = users.map((u) => u);
// sameObjects[0] и users[0] — один и тот же объект
if (sameObjects[0] !== undefined) {
  sameObjects[0].name = "CHANGED";
}
assert.equal(users[0]?.name, "CHANGED"); // исходник мутирован!
// Вернуть исходное имя, чтобы не портить следующие проверки
if (users[0] !== undefined) {
  users[0].name = "Ann";
}
// ЛОВУШКА: map с поверхностной копией — объекты всё равно общие внутри
const shallowCopy: User[] = users.map((u) => ({ ...u }));
if (shallowCopy[0] !== undefined) {
  shallowCopy[0].name = "SHALLOW";
}
// users[0].name не изменился — новый внешний объект
assert.equal(users[0]?.name, "Ann");
console.log("map/filter: 9/9 проверок прошли");
