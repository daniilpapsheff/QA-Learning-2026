import assert from "node:assert/strict";
type User = { id: number; name: string; age: number; isActive: boolean };
const users: User[] = [
  { id: 1, name: "Ann", age: 30, isActive: true },
  { id: 2, name: "Bob", age: 17, isActive: false },
  { id: 3, name: "Cid", age: 35, isActive: true },
];
// find: первый по id — User | undefined
const bob: User | undefined = users.find((u) => u.id === 2);
assert.ok(bob !== undefined);
assert.equal(bob.name, "Bob");
// find: нет такого — undefined
const nobody: User | undefined = users.find((u) => u.id === 999);
assert.equal(nobody, undefined);
// find останавливается на первом — не идёт дальше
const firstAdult: User | undefined = users.find((u) => u.age >= 18);
assert.ok(firstAdult !== undefined);
assert.equal(firstAdult.name, "Ann"); // Ann первая, Cid не проверяется
// some: есть ли хоть один несовершеннолетний
const hasMinor: boolean = users.some((u) => u.age < 18);
assert.equal(hasMinor, true);
// some: на пустом массиве — false
const emptySome: boolean = ([] as User[]).some((u) => u.age < 18);
assert.equal(emptySome, false);
// every: все ли активны
const allActive: boolean = users.every((u) => u.isActive);
assert.equal(allActive, false); // Bob неактивен
// every: на пустом массиве — true (вакуумная истина!)
const emptyEvery: boolean = ([] as User[]).every((u) => u.isActive);
assert.equal(emptyEvery, true); // ЛОВУШКА
// every после фильтра: все ли совершеннолетние среди совершеннолетних
const adultsOnly: User[] = users.filter((u) => u.age >= 18);
const allAdultsAreActive: boolean = adultsOnly.every((u) => u.isActive);
assert.equal(allAdultsAreActive, true);
// Правильная проверка «все совершеннолетние» с защитой от пустого массива
function allAdults(list: User[]): boolean {
  return list.length > 0 && list.every((u) => u.age >= 18);
}
assert.equal(allAdults(users), false);
assert.equal(allAdults([]), false); // не true, потому что пустой
assert.equal(allAdults(adultsOnly), true);
console.log("find/some/every: 12/12 проверок прошли");
