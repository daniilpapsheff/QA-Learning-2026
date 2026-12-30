import assert from "node:assert/strict";

type Order = { userId: number; amount: number; status: "paid" | "pending" };

const orders: Order[] = [
  { userId: 1, amount: 100, status: "paid" },
  { userId: 1, amount: 50, status: "pending" },
  { userId: 2, amount: 200, status: "paid" },
  { userId: 3, amount: 75, status: "paid" },
];

// 1. Сумма всех заказов — начальное значение 0 (number)
const total: number = orders.reduce((acc, order) => acc + order.amount, 0);
assert.equal(total, 425);

// 2. Сумма только оплаченных — filter + reduce
const paidTotal: number = orders
  .filter((o) => o.status === "paid")
  .reduce((acc, o) => acc + o.amount, 0);
assert.equal(paidTotal, 375);

// 3. Максимальная сумма — начальное значение -Infinity или первый элемент
const maxAmount: number = orders.reduce(
  (acc, o) => (o.amount > acc ? o.amount : acc),
  0,
);
assert.equal(maxAmount, 200);

// 4. Группировка по userId — начальное значение {} (объект)
// Тип: Record<number, number> — объект с числовыми ключами и числовыми значениями
const totalsByUser: Record<number, number> = orders.reduce(
  (acc, o) => {
    acc[o.userId] = (acc[o.userId] ?? 0) + o.amount;
    return acc;
  },
  {} as Record<number, number>,
);
assert.equal(totalsByUser[1], 150);
assert.equal(totalsByUser[2], 200);
assert.equal(totalsByUser[3], 75);

// 5. reduce без начального значения — работает на непустом, падает на пустом
const sumNoInit: number = [1, 2, 3].reduce((a, b) => a + b);
assert.equal(sumNoInit, 6);

// На пустом массиве без начального значения — TypeError
assert.throws(() => ([] as number[]).reduce((a, b) => a + b), TypeError);

// С начальным значением 0 — пустой массив даёт 0, не падает
assert.equal(
  ([] as number[]).reduce((a, b) => a + b, 0),
  0,
);

// 6. reduce с начальным значением [] — собрать массив имён
type User = { id: number; name: string };
const users: User[] = [
  { id: 1, name: "Ann" },
  { id: 2, name: "Bob" },
];
const names: string[] = users.reduce<string[]>((acc, u) => {
  acc.push(u.name);
  return acc;
}, []);
assert.deepEqual(names, ["Ann", "Bob"]);

console.log("reduce: 10/10 проверок прошли");
