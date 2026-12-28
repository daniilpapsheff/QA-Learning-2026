// Часть A

import assert from "node:assert/strict";
const nums: number[] = [5, 1, 10, 3, 2];

const sort1: number[] = [...nums].sort();
console.log(`${sort1} результат 1, 10, 2, 3, 5 так как сортируется как строка`);
assert.deepEqual(sort1, [1, 10, 2, 3, 5]);
const sort2: number[] = [...nums].sort((a, b) => a - b);
assert.deepEqual(sort2, [1, 2, 3, 5, 10]);
const tosort: number[] = nums.toSorted((a, b) => a - b);
assert.deepEqual(tosort, [1, 2, 3, 5, 10]);
assert.deepEqual(nums, [5, 1, 10, 3, 2]);
assert.deepEqual(nums.slice(1, 3), [1, 10]);
assert.deepEqual(nums.slice(2), [10, 3, 2]);
assert.deepEqual(nums.slice(-2), [3, 2]);
assert.deepEqual(nums.slice(10, 20), []);
const spliced: number[] = [...nums].splice(1, 2);
assert.deepEqual(spliced, [1, 10]);
assert.deepEqual(nums, [5, 1, 10, 3, 2]);

// Часть Б

type User = { id: number; name: string; age: number };
const users: User[] = [
  { id: 1, name: "Ann", age: 30 },
  { id: 2, name: "Bob", age: 25 },
  { id: 3, name: "Cid", age: 35 },
  { id: 4, name: "Dan", age: 20 },
];

function getPage(users: User[], page: number, pageSize: number): User[] {
  if (page <= 0 || pageSize <= 0) {
    return [];
  }
  const startIndex = (page - 1) * pageSize;
  const lastIndex = startIndex + pageSize;
  return users.slice(startIndex, lastIndex);
}
assert.deepEqual(getPage(users, 1, 2), [
  { id: 1, name: "Ann", age: 30 },
  { id: 2, name: "Bob", age: 25 },
]);
assert.deepEqual(getPage(users, 2, 2), [
  { id: 3, name: "Cid", age: 35 },
  { id: 4, name: "Dan", age: 20 },
]);
assert.deepEqual(getPage(users, 3, 2), []);
assert.deepEqual(getPage(users, -1, 2), []);
const arr0 = users[0];
assert.ok(arr0 !== undefined);
assert.equal(arr0.id, 1);

// Часть В

function removeFirst(users: User[]): User[] {
  return users.slice(1);
}

assert.deepEqual(removeFirst(users), [
  { id: 2, name: "Bob", age: 25 },
  { id: 3, name: "Cid", age: 35 },
  { id: 4, name: "Dan", age: 20 },
]);
assert.deepEqual(removeFirst([{ id: 1, name: "Ann", age: 30 }]), []);
assert.deepEqual([], []);
