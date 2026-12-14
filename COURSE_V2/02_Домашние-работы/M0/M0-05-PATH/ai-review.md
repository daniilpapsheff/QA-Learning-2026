# AI-review: M0-05-PATH

## Исходная задача

Разобрать два учебных случая без изменения системных настроек и без отключения защиты:
А. Node запускается по полному пути, но не по имени.
Б. node найден, но node missing-file.js пишет Cannot find module.
Не отправлять полное окружение, токены, приватные ключи, пароли.

## Предложенные действия (ассистент)

### Случай А

1. `Get-Command node -All` - что находит терминал; проверить тип (алиас/функция/cmdlet/внешняя программа).
2. `Test-Path -LiteralPath "<полный путь>" -PathType Leaf` - подтвердить файл.
3. Выборочно проверить наличие папки в PATH (без вывода всего PATH):
   `($env:PATH -split [IO.Path]::PathSeparator) | Where-Object { $_ -like '*nodejs*' }`
4. Временно добавить папку в Process PATH через try/finally, проверить `node --version`.
5. Для постоянного изменения - интерфейс Windows с бэкапом и одной новой строкой; не `setx PATH`.
6. Полностью закрыть VS Code, открыть заново.
7. Проверить `Get-Command node -All` и `node --version`.

### Случай Б

1. `node --version` - Node работает.
2. `Get-Location` - текущая папка.
3. `Test-Path -LiteralPath .\missing-file.js -PathType Leaf` - файл есть?
4. Если нет - исправить путь/имя.
5. Если есть - проверить `node_modules`/`package.json`, рабочую папку, при необходимости `npm install`.
6. PATH не менять, Node не переустанавливать.

## Что проверил

- Урок 1.7: порядок диагностики «команда не найдена» - совпадает.
- Урок 1.4: `where` в PowerShell - это `Where-Object`; для поиска файлов - `where.exe`/`Get-Command`. Учтено.
- Урок 1.6: не выводить всё окружение в лог - соблюдено (выборочная проверка PATH).
- Урок 1.8: не `setx PATH`, не `node.exe` в PATH, не менять PATH для случая Б - соблюдено.
- Урок 1.5: после постоянного изменения - полностью закрыть VS Code.
- Для случая Б ассистент не предлагает менять PATH/переустанавливать Node - верно.

## Неточность ассистента

- [x] не обнаружена
- [ ] обнаружена: <описание>

## Окончательный безопасный порядок

### Случай А

1. `Get-Command node -All`
2. `Test-Path -LiteralPath "<полный путь>" -PathType Leaf`
3. Выборочно проверить папку в PATH
4. Временно добавить папку в Process PATH через try/finally, проверить `node --version`
5. Для постоянного - интерфейс Windows с бэкапом и одной новой строкой; не `setx PATH`
6. Полностью закрыть VS Code, открыть заново
7. Проверить `Get-Command node -All` и `node --version`

### Случай Б

1. `node --version`
2. `Get-Location`
3. `Test-Path -LiteralPath .\missing-file.js -PathType Leaf`
4. Если нет - исправить путь/имя
5. Если есть - проверить `node_modules`/`package.json`, при необходимости `npm install`
6. PATH не менять, Node не переустанавливать
