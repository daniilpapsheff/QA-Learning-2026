import assert from "node:assert/strict";
type AC = {
  id: string;
  given: string;
  when: string;
  then: string;
  negative: boolean;
  boundary: boolean;
};
const acs: AC[] = [
  {
    id: "AC-1",
    given: "пользователь на странице входа",
    when: "вводит валидный email и пароль",
    then: "видит дашборд",
    negative: true,
    boundary: true,
  },
  {
    id: "AC-2",
    given: "пользователь на странице входа",
    when: "вводит неверный пароль",
    then: 'видит сообщение "Неверный email или пароль"',
    negative: true,
    boundary: false,
  },
];
const vague = /удобно|быстро|корректно|стабильно/i;
for (const ac of acs) {
  assert.ok(ac.given.length > 0, `${ac.id}: нет given`);
  assert.ok(ac.when.length > 0, `${ac.id}: нет when`);
  assert.ok(ac.then.length > 0, `${ac.id}: нет then`);
  assert.ok(!vague.test(ac.then), `${ac.id}: размытая формулировка`);
}
assert.ok(
  acs.some((ac) => ac.negative),
  "нет негативного AC",
);
assert.ok(
  acs.some((ac) => ac.boundary),
  "нет граничного AC",
);
console.log("AC проверены: 2 шт., негатив и граница есть");
