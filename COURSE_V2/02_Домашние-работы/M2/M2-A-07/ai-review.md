```bash
import assert from 'node:assert/strict';

// --- ТИПЫ И ТЕСТИРУЕМЫЕ ФУНКЦИИ ---
interface Product {
id: number;
name: string;
price: number;
inStock: boolean;
}

type User = { id: number; name: string };

function getInStockPage(
products: Product[],
page: number,
pageSize: number,
): Product[] {
if (page <= 0 || pageSize <= 0) {
return [];
}

const sortedInStock = products
.filter((product) => product.inStock)
.toSorted((a, b) => a.price - b.price);

const startIndex = (page - 1) * pageSize;
return sortedInStock.slice(startIndex, startIndex + pageSize);
}

// задание 2
function findUserName(users: User[], id: number): string | undefined {
// Если user не найден, ?. вернет undefined и не вызовет toUpperCase()
return users.find((u) => u.id === id)?.name.toUpperCase();
}

// --- ТЕСТОВЫЕ ДАННЫЕ (ФИКСТУРЫ) ---
const products: Product[] = [
{ id: 1, name: 'Laptop', price: 1000, inStock: true },
{ id: 2, name: 'Mouse', price: 50, inStock: false }, // Нет в наличии (должен отфильтроваться)
{ id: 3, name: 'Keyboard', price: 150, inStock: true },
{ id: 4, name: 'Monitor', price: 300, inStock: true },
];

const users: User[] = [
{ id: 10, name: 'Alice' },
{ id: 20, name: 'Bob' },
];

// ==========================================
// 1. ПРОВЕРКИ ДЛЯ getInStockPage
// ==========================================

// Позитивные сценарии: фильтрация inStock + сортировка по цене (150 -> 300 -> 1000) + пагинация
assert.deepEqual(getInStockPage(products, 1, 2), [
{ id: 3, name: 'Keyboard', price: 150, inStock: true },
{ id: 4, name: 'Monitor', price: 300, inStock: true },
]);
assert.deepEqual(getInStockPage(products, 2, 2), [
{ id: 1, name: 'Laptop', price: 1000, inStock: true },
]);

// Граничные значения и некорректные параметры
assert.deepEqual(getInStockPage(products, 0, 2), []); // page <= 0
assert.deepEqual(getInStockPage(products, -1, 2), []); // отрицательный page
assert.deepEqual(getInStockPage(products, 1, 0), []); // pageSize <= 0
assert.deepEqual(getInStockPage(products, 3, 2), []); // page за пределами отфильтрованных товаров
assert.deepEqual(getInStockPage([], 1, 2), []); // пустой массив на входе

// Проверка иммутабельности (исходный порядок и длина не изменились)
assert.equal(products.length, 4);
assert.equal(products[0].id, 1);

// ==========================================
// 2. ПРОВЕРКИ ДЛЯ findUserName
// ==========================================

// Позитивный сценарий: пользователь найден, имя в верхнем регистре
assert.equal(findUserName(users, 10), 'ALICE');
assert.equal(findUserName(users, 20), 'BOB');

// Граничные и негативные сценарии: пользователь не найден (возврат undefined, без падения)
assert.equal(findUserName(users, 999), undefined);
assert.equal(findUserName([], 10), undefined);
```

- замечаний не нашел кроме того что задание два написано без прямой проверки undefinrd аи ответила что ?. заменяет эту проверку.
- не просил проверить ассертами по заданию
