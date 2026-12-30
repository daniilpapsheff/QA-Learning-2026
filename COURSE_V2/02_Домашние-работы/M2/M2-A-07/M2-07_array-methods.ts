// Часть А

// 1. map : массив имён всех товаров.
// 2. filter : товары в наличии (inStock: true ).
// 3. find : товар с id === 3  — и проверь !== undefined  перед .name .
// 4. find : товар с id === 999  → undefined .
// 5. some : есть ли товар дороже 200 → true .
// 6. every : все ли товары в наличии → false .
// 7. reduce : сумма всех price  → 460 .
// 8. reduce : сумма price  только товаров в наличии → 410 .
// 9. some  на пустом массиве → false .
// 10. every  на пустом массиве → true  (ловушка, прокомментируй).

import assert from "node:assert/strict";

type Product = { id: number; name: string; price: number; inStock: boolean };
const products: Product[] = [
  { id: 1, name: "Keyboard", price: 100, inStock: true },
  { id: 2, name: "Mouse", price: 50, inStock: false },
  { id: 3, name: "Monitor", price: 300, inStock: true },
  { id: 4, name: "Cable", price: 10, inStock: true },
];
const maps: string[] = products.map((a) => a.name);
assert.deepEqual(maps[0], "Keyboard");
const filters: Product[] = products.filter((a) => a.inStock);
assert.deepEqual(filters, [
  { id: 1, name: "Keyboard", price: 100, inStock: true },
  { id: 3, name: "Monitor", price: 300, inStock: true },
  { id: 4, name: "Cable", price: 10, inStock: true },
]);

const find1: Product | undefined = products.find((a) => a.id === 3);
if (find1 !== undefined) {
  assert.equal(find1.name, "Monitor");
}

const find2: Product | undefined = products.find((a) => a.id === 999);
if (find2 !== undefined) {
  assert.equal(find2, undefined);
}

const somes: boolean = products.some((f) => f.price > 200);
assert.equal(somes, true);

const everes: boolean = products.every((a) => a.inStock);
assert.equal(everes, false);

const reduce1: number = products.reduce((a, b) => a + b.price, 0);
assert.equal(reduce1, 460);

const reduce2: number = products.reduce(
  (a, b) => (b.inStock === true ? a + b.price : a),
  0,
);
assert.equal(reduce2, 410);

const some2: boolean = ([] as Product[]).some((a) => a.price > 0);
assert.equal(some2, false);

const every2: boolean = ([] as Product[]).every((a) => a.inStock === true);
assert.equal(every2, true);

assert.deepEqual(products, [
  { id: 1, name: "Keyboard", price: 100, inStock: true },
  { id: 2, name: "Mouse", price: 50, inStock: false },
  { id: 3, name: "Monitor", price: 300, inStock: true },
  { id: 4, name: "Cable", price: 10, inStock: true },
]);

// Часть Б

// Напиши функцию getInStockPage(products: Product[], page: number, pageSize: number): Product[] : фильтрует товары в наличии (inStock: true ); сортирует по price  по возрастанию через toSorted  (не мутирует); возвращает страницу page  (с 1) размером pageSize  через slice ; page <= 0  или pageSize <= 0  → [] ;page  за пределами → [] ; не мутирует products . Проверь assert : getInStockPage(products, 1, 2)  → первые два в наличии по цене (Cable, Keyboard); getInStockPage(products, 2, 2)  → Monitor; getInStockPage(products, 3, 2)  → [] ; getInStockPage(products, 0, 2)  → [] ; getInStockPage(products, -1, 2)  → [] ; после всех вызовов products  в исходном порядке (products[0].id === 1  с проверкой на undefined ). Плюс напиши countInStock(products: Product[]): number  через reduce  или filter().length  — на выбор, но объясни выбор одной строкой. Укажи номера модулей в заголовках.

function getInStockPage(
  products: Product[],
  page: number,
  pageSize: number,
): Product[] {
  if (page <= 0 || pageSize <= 0) {
    return [];
  }
  const filterInStock: Product[] = products
    .filter((a) => a.inStock)
    .toSorted((a, b) => a.price - b.price);
  const startIndex = (page - 1) * pageSize;
  return filterInStock.slice(startIndex, startIndex + pageSize);
}
assert.deepEqual(getInStockPage(products, 1, 2), [
  { id: 4, name: "Cable", price: 10, inStock: true },
  { id: 1, name: "Keyboard", price: 100, inStock: true },
]);
assert.deepEqual(getInStockPage(products, 2, 2), [
  { id: 3, name: "Monitor", price: 300, inStock: true },
]);
assert.deepEqual(getInStockPage(products, 3, 2), []);
assert.deepEqual(getInStockPage(products, 0, 2), []);
assert.deepEqual(getInStockPage(products, -1, 2), []);
assert.deepEqual(products, [
  { id: 1, name: "Keyboard", price: 100, inStock: true },
  { id: 2, name: "Mouse", price: 50, inStock: false },
  { id: 3, name: "Monitor", price: 300, inStock: true },
  { id: 4, name: "Cable", price: 10, inStock: true },
]);
if (products[0] !== undefined) {
  assert.equal(products[0].id === 1, true);
}
function countInStock(products: Product[]): number {
  const reduces: number = products.reduce((a, b) => a + (b.inStock ? 1 : 0), 0);
  return reduces;
}
assert.deepEqual(products, [
  { id: 1, name: "Keyboard", price: 100, inStock: true },
  { id: 2, name: "Mouse", price: 50, inStock: false },
  { id: 3, name: "Monitor", price: 300, inStock: true },
  { id: 4, name: "Cable", price: 10, inStock: true },
]);
assert.equal(countInStock(products), 3);

// Часть В

// type User = { id: number; name: string };
// function findUserName(users: User[], id: number): string {
//   const user = users.find((u) => u.id === id);
//   return user.name.toUpperCase();
// }
// Найди минимум две проблемы и исправь

type Prof = { id: number; name: string };

const user: Prof[] = [
  { id: 1, name: "Keyboard" },
  { id: 2, name: "Mouse" },
  { id: 3, name: "Monitor" },
  { id: 4, name: "Cable" },
];

type User = { id: number; name: string };
function findUserName(users: User[], id: number): string {
  const user = users.find((u) => u.id === id);
  if (user === undefined) return "UNKNOWN";
  return user.name.toUpperCase();
}
assert.equal(findUserName(user, 3), "MONITOR");
assert.deepEqual(user, [
  { id: 1, name: "Keyboard" },
  { id: 2, name: "Mouse" },
  { id: 3, name: "Monitor" },
  { id: 4, name: "Cable" },
]);
