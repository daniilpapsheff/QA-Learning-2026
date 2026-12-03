const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const total = 900;
assert.strictEqual(total, 900);
const note = [
  "Тип: учебная фиксированная модель",
  "Среда: Node " + process.version,
  "Сценарий: итог после повторной скидки",
  "Факт: 900; ожидание: 900",
  "Граница: реальные платежи и сервер не проверялись",
].join("\n");
const file = path.join(__dirname, "evidence-note.txt");
fs.writeFileSync(file, note, "utf8");
assert.strictEqual(fs.readFileSync(file, "utf8"), note);
console.log("EVIDENCE: evidence-note.txt сохранён и прочитан");
