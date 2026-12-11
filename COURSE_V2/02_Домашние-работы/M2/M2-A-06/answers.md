1. Почему savedCalculation(100, 5) даёт число, а savedCalculation — нет?

- savedCalculation ссылка на функцию, savedCalculation(100, 5) передача результата 500

2. Почему одной проверки разных ссылок недостаточно для home-prepare?

- так как ссылки не проверяют ожидаемый результат

3. Что проверяет assert в home-return-fixed и чего он не доказывает относительно приложения и требований?

- проверяет ожидаемый результат ноне проверят тип данных

лог подготовки

```bash
v24.19.0
Wrote to C:\Users\lfyz\QA-Learning-2026\COURSE_V2\02_Домашние-работы\M2\M2-A-06\package.json:

{
  "name": "m2-a-06",
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "type": "commonjs"
}



added 3 packages, and audited 4 packages in 2s

found 0 vulnerabilities
Version 5.9.3
```
