import assert from "node:assert/strict";
type Session = {
  id: string;
  charter: string;
  timeboxMin: number;
  notes: string[];
  debriefDone: boolean;
  riskLinked: string;
};
const vague = /исследовать всё|посмотреть всё|проверить всё/i;
function validate(s: Session): string[] {
  const errors: string[] = [];
  if (s.charter.trim().length < 20)
    errors.push(`${s.id}: чартер слишком короткий`);
  if (vague.test(s.charter)) errors.push(`${s.id}: чартер слишком широкий`);
  if (s.timeboxMin < 30 || s.timeboxMin > 120)
    errors.push(`${s.id}: timebox вне 30–120
мин`);
  if (s.notes.length < 3) errors.push(`${s.id}: меньше трёх заметок`);
  if (!s.debriefDone) errors.push(`${s.id}: нет дебрифа`);
  if (s.riskLinked.trim().length === 0) errors.push(`${s.id}: не указан риск`);
  return errors;
}
const sessions: Session[] = [
  {
    id: "S-01",
    charter:
      "Исследовать сброс пароля на повторные запросы и инвалидацию ссылок",
    timeboxMin: 60,
    notes: ["два письма", "первая ссылка инвалидна", "граница 15:00 активна"],
    debriefDone: true,
    riskLinked: "М1-12 AC-5",
  },
  {
    id: "S-02",
    charter: "Исследовать всё",
    timeboxMin: 240,
    notes: ["кликал"],
    debriefDone: false,
    riskLinked: "",
  },
];
const allErrors = sessions.flatMap(validate);
assert.equal(allErrors.length, 5, "должно быть 5 ошибок в S-02");
assert.ok(
  allErrors.every((e) => e.startsWith("S-02")),
  "S-01 должен быть валиден",
);
assert.equal(validate(sessions[0]).length, 0);
console.log("S-01 валидна; S-02 ошибок:", allErrors.length);
