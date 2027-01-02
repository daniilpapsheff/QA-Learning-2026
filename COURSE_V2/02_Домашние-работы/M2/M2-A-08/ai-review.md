```bash
import assert from 'node:assert/strict';

// 1. Функция валидации
function isValidEmail(email: string): boolean {
// Регулярка без флага g, чтобы избежать багов с состоянием lastIndex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
return emailRegex.test(email);
}

// 2. Исходные данные
const rawEmails: string[] = [
"ann@example.com",
"bad@",
"bob@mail.ru",
"a b@c.com",
"cid@test.org",
"x@y.z",
];

// Фильтруем только валидные адреса
const validEmails = rawEmails.filter(isValidEmail);

// 3. Проверка ассертами
// deepEqual проверяет содержимое массивов, а не ссылки на них в памяти
assert.deepEqual(
validEmails,
["ann@example.com", "bob@mail.ru", "cid@test.org", "x@y.z"],
"Список отфильтрованных email не совпадает с ожидаемым"
);

// Точечные проверки граничных случаев
assert.strictEqual(isValidEmail("bad@"), false, "Невалидный адрес без домена прошел проверку");
assert.strictEqual(isValidEmail("a b@c.com"), false, "Адрес с пробелом прошел проверку");
```

2 часть

```bash
import assert from 'node:assert/strict';

function extractNumbers(text: string): string[] {
  // Используем литерал регулярного выражения (не нужно двойное экранирование)
  // Флаг 'g' заставляет искать ВСЕ совпадения, а не только первое
  const re = /\d+/g;
  const matches = text.match(re);

  // Если совпадений нет, match возвращает null — подменяем его на пустой массив
  return matches ?? [];
}

// --- Проверка ассертами ---

// 1. Базовый кейс: несколько чисел в строке (проверка флага 'g' и экранирования '\d')
assert.deepEqual(
  extractNumbers("Заказ №104 на сумму 2500 руб., скидка 15%"),
  ["104", "2500", "15"],
  "Должны извлекаться все числа из строки"
);

// 2. Кейс с буквой 'd': проверяем, что мы действительно исправили баг с "\d+"
assert.deepEqual(
  extractNumbers("ddd"),
  [],
  "Буква 'd' не должна определяться как число"
);

// 3. Строка без цифр: проверка обработки null через оператор ??
assert.deepEqual(
  extractNumbers("Текст без единой цифры"),
  [],
  "Для строки без цифр должен возвращаться пустой массив"
);

// 4. Пустая строка
assert.deepEqual(
  extractNumbers(""),
  [],
  "Для пустой строки должен возвращаться пустой массив"
);
```

- в превой задаче сделано все хорошо, замечаний не обнаружил.
- во втором же не выполнил проверку на null но как ответила нейронка это необязательно так как в итоговом результате все равно вернется []
