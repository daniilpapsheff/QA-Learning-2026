# Домашнее задание

## Часть А

заданий нет

## Часть В

```bash
function parseUser(json: unknown): string {
    if (typeof json !== 'string') {
        return "json_must_be_string"
    }
  try {
    const data: unknown = JSON.parse(json)
    if (typeof data !== 'object' || data === null || !('user' in data) )
    {return 'data_error'}

    const user = (data as {user: unknown}).user
    if (typeof user !== 'object' || user === null || !('name' in user))
    {return 'user_error'}

    const name = (user as { name: unknown }).name
    if(typeof name !== 'string' || name.trim().length < 1)
    {return 'error_name'}
      return name.toUpperCase();
  } catch (e: unknown) {
    return e instanceof Error ? e.message : 'Error';
  }
}
```

## Контрольные вопросы

1. Своими словами: что включает strict: true и зачем он нужен?

- strict: true включает проверку несоответствия типов до запуска, а не в рантайме. Важные проверки это жесткая проверка на типы any, null\undefined где угодно, проверка правильного возврата передачи типа колбека, тип ошибки unknown

2. Что будет, если strictNullChecks выключен, а код делает user.name на user: User | null? Приведи пример, где это ловит баг, и где — пропускает.

- в локальных проверках может не вызвать ошибки если проверки были только на валиджном пользователе, но если в проде придет ответ null то вылезет ошибка так как у null нет свойства name.

3. Сравни any и unknown: чем отличаются и когда что использовать?

- any отключает проверку типов. Можно делать с переменной что угодно, при unknown тип неизвестен по этому компилятор возмущается без сужения типов

4. Подвох: «as — это приведение типа, как в C++/Java». Верно ли это?

- от куда я знаю это если я только учусь в джсе и тсе

5. Как unknown и narrowing применяются в Playwright-тестах или API-тестах? Приведи пример.

- ответ из блока ответов как я могу тебе отеветить на то что я еще не проходил
  В Playwright: const response = await page.request.get(url); const body: unknown = await response.json(); — дальше narrowing через проверку формы или Zod (M7-02). В API-тестах: unknown для тела ответа, instanceof Error в catch, typeof для полей JSON.

6. Когда strict: true навредит? Назови границу применимости.

- если использовать его в чистом JS, одноразовых скриптах, legacy-коде, без ресурсов на рефакторинг. Включать strict = true без плана миграции = 500 ошибок

7. Зачем noUncheckedIndexedAccess, если он не входит в strict? Свяжи с M2-06.

- onUncheckedIndexedAccess не входит в strict, потому что ломает много кода: arr[0] становится T | undefined.

8. Почему catch (e) в strict даёт e: unknown, а не any? Свяжи с M1-07 (баг-репорт: «неизвестная ошибка»).

- Бросить можно что угодно из за этого в strict catch (e) дает unknown. В M1-07 баг-репорт "неизвестная ошибка" - это ровно про catch(e: unknown) сначала проверить instanceof Error потом использовать e.message
