## Часть Б

```bash
import assert from 'node:assert/strict';

// --- ТЕСТИРУЕМЫЙ КОД ---
type User = { id: number; name: string; age: number };

function getPage(users: User[], page: number, pageSize: number): User[] {
  if (page <= 0 || pageSize <= 0) return [];
  const startIndex = (page - 1) * pageSize;
  if (startIndex >= users.length) return [];
  return users.slice(startIndex, startIndex + pageSize);
}

## Часть В

function removeFirst(users: User[]): User[] {
  return users.slice(1);
}

const users: User[] = [
  { id: 1, name: "Ann", age: 30 },
  { id: 2, name: "Bob", age: 25 },
  { id: 3, name: "Cid", age: 35 },
  { id: 4, name: "Dan", age: 20 }
];

// ==========================================
// 1. ПРОВЕРКИ ДЛЯ getPage
// ==========================================

// Позитивные сценарии (штатная работа)
assert.deepEqual(getPage(users, 1, 2), [{ id: 1, name: "Ann", age: 30 },  { id: 2, name: "Bob", age: 25 },]); // 1-я страница
assert.deepEqual(getPage(users, 2, 2), [{ id: 3, name: "Cid", age: 35 },  { id: 4, name: "Dan", age: 20 }]); // 2-я страница
assert.deepEqual(getPage(users, 1, 10), users); // Размер страницы больше массива

// Граничные значения и негатив (возврат пустого массива)
assert.deepEqual(getPage(users, 0, 2), []);  // Граница page = 0
assert.deepEqual(getPage(users, -1, 2), []); // Отрицательный page
assert.deepEqual(getPage(users, 3, 2), []);  // Страница ровно за границей (3-я для 4 элементов по 2)
assert.deepEqual(getPage(users, 1, 0), []);  // Нулевой pageSize
assert.deepEqual(getPage([], 1, 2), []);     // Пустой массив на входе

// Проверка иммутабельности (исходный массив не изменился)
assert.equal(users.length, 4);

// ==========================================
// 2. ПРОВЕРКИ ДЛЯ removeFirst
// ==========================================

// Позитивный сценарий
assert.deepEqual(removeFirst(users), [{ id: 2, name: "Bob", age: 25 }, { id: 3, name: "Cid", age: 35 }, { id: 4, name: "Dan", age: 20 }]);

// Граничные значения
assert.deepEqual(removeFirst([{ id: 1, name: "Ann", age: 30 }]), []); // Массив из 1 элемента -> пустой массив
assert.deepEqual(removeFirst([]), []);                        // Пустой массив -> пустой массив

// Проверка иммутабельности (исходный массив не мутирован, Ann на месте)
assert.equal(users.length, 4);
assert.equal(users[0].name, 'Ann');

console.log('✅ Все проверки успешно пройдены!');
```

- не нашел никаких замечаний. ИИ сделал все без мутирующих методов, все копии были выполнены через метод slice, проверил граничные, позитивные и негативные сценарии. Задание В сделал сокращенно в моем примере избыточная переменная delFirst
