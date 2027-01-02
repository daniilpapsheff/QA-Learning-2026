import assert from "node:assert/strict";
// Именованные группы: (?<name>...)
const logRe = /^(?<level>INFO|WARN|ERROR)\s+(?<time>\d{2}:\d{2})\s+(?<msg>.+)$/;
const line = "ERROR 12:30 payment failed";
const m = line.match(logRe);
assert.ok(m !== null);
assert.ok(m.groups !== undefined);
assert.equal(m.groups.level, "ERROR");
assert.equal(m.groups.time, "12:30");
assert.equal(m.groups.msg, "payment failed");
// Не подходит — null
assert.equal("DEBUG 12:30 x".match(logRe), null);
// matchAll: все совпадения с группами, нужен флаг g
const logs = ["INFO 10:00 ok", "WARN 10:05 slow", "ERROR 10:10 fail"];
const text = logs.join("\n");
const allRe =
  /^(?<level>INFO|WARN|ERROR)\s+(?<time>\d{2}:\d{2})\s+(?<msg>.+)$/gm;
// m — чтобы ^ и $ работали для каждой строки, g — чтобы найти все
const matches = [...text.matchAll(allRe)]; // matchAll возвращает итератор, [...]собирает в массив (spread из M2-04)
assert.equal(matches.length, 3);
const first = matches[0];
assert.ok(first !== undefined);
assert.ok(first.groups !== undefined);
assert.equal(first.groups.level, "INFO");
const third = matches[2];
assert.ok(third !== undefined);
assert.ok(third.groups !== undefined);
assert.equal(third.groups.msg, "fail");
// Без m: ^ и $ — края всей строки, поэтому многострочный текст не разберётся
const noM = [
  ...text.matchAll(
    /^(?<level>INFO|WARN|ERROR)\s+(?<time>\d{2}:\d{2})\s+(?<msg>.+)$/g,
  ),
];
assert.equal(noM.length, 0); // ни одной строки не совпало
console.log("regex groups: 9/9 проверок прошли");
