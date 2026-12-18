const assert = require("node:assert/strict");
const broad = "Система должна работать быстро и безопасно.";
const badQuestion = "Как должна работать авторизация?";
const testable = [
  "p95 ответа сервера на вход не более 800 мс при 50 одновременных запросах в training-staging",
  "При неверном пароле сессия не создаётся, ответ не различает несуществующий аккаунт и неверный пароль",
  "5-я неудачная попытка блокируется на 15 минут; после истечения срока вход снова доступен",
];
const questions = [
  {
    text: "При какой нагрузке и в каком окружении измеряем время ответа входа?",
    owner: "qa",
    blocking: true,
  },
  {
    text: "Какое сообщение и сессию получает пользователь при неверном пароле?",
    owner: "security",
    blocking: true,
  },
  {
    text: "Пятая неудачная попытка блокируется или только шестая?",
    owner: "product",
    blocking: true,
  },
];
function isTestable(text) {
  const hasNumber = /\d/.test(text);
  const hasObservable =
    /(не создаётся|не открывается|отсутствует|равно|совпадает)/.test(text);
  return (hasNumber && text.length > 25) || hasObservable;
}
function isAnswerable(question) {
  const broadPatterns = [
    "как должна работать",
    "что должно быть",
    "какие требования",
    "как сделать",
  ];
  if (
    broadPatterns.some((pattern) =>
      question.text.toLowerCase().includes(pattern),
    )
  )
    return false;
  return (
    question.text.trim().endsWith("?") &&
    question.text.trim().length >= 25 &&
    question.text.split("?").length === 2 &&
    Boolean(question.owner) &&
    typeof question.blocking === "boolean"
  );
}
assert.equal(isTestable(broad), false);
assert.equal(
  isAnswerable({ text: badQuestion, owner: "product", blocking: true }),
  false,
);
for (const item of testable) assert.equal(isTestable(item), true, item);
for (const question of questions)
  assert.equal(isAnswerable(question), true, question.text);
assert.equal(questions.filter((q) => q.blocking).length, 3);
console.log("FIX: broad statement rejected");
console.log(`FIX: testable criteria accepted (${testable.length})`);
console.log(`FIX: answerable questions accepted (${questions.length})`);
console.log(
  "NEXT: confirm wording with the product owner and record the source",
);
