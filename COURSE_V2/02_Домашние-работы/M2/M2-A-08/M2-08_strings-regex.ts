// 1.  test :  text  содержит слово  order  →  true  (regex без  g ).
// 2.  match  без  g : первое число в тексте →  "42" .
// 3.  match  с  g : все числа →  ["42", "7"] .
// 4.  match  с  g : все email →  ["ann@example.com", "bob@mail.ru"] .
// 5.  replace : заменить все  ;  на  \n  → строки с переводами.
// 6.  split : разрезать по  ;  → массив из 4 частей.
// 7. Именованные группы: разбери  "order=42"  через  /^order=(?<id>\d+)$/  и достань  id  →
// "42" .
// 8.  match  не нашёл ( /xyz/ ) →  null .
// 9. Границы из M1-03: regex  /^\d{2}$/  на  "9"  →  false ,  "10"  →  true ,  "99"  →  true ,  "100"
// →  false .
// 10.  test  с  g  — покажи ловушку:  const re = /a/g; re.test("a")  →  true , второй
// re.test("a")  →  false

import assert from "node:assert/strict";

const text = "order=42; user=ann@example.com; order=7; user=bob@mail.ru";
assert.equal(/order/.test(text), true);
const matchNum = text.match(/\d+/);
assert.ok(matchNum !== null);
assert.equal(matchNum[0], "42");
const allNum = text.match(/\d+/g);
assert.ok(allNum !== null);
assert.deepEqual(allNum, ["42", "7"]);
const allEmail = text.match(/[^=\s@]+@[^\s@]+\.[^;\s@]+/g);
assert.ok(allEmail !== null);
assert.deepEqual(allEmail, ["ann@example.com", "bob@mail.ru"]);
const allRemove = text.replace(/;/g, "\n");
assert.equal(
  allRemove,
  "order=42\n user=ann@example.com\n order=7\n user=bob@mail.ru",
);
const splits = text.split(/;\s*/);
assert.deepEqual(splits, [
  "order=42",
  "user=ann@example.com",
  "order=7",
  "user=bob@mail.ru",
]);
const m = "order=42".match(/^order=(?<id>\d+)$/);
assert.ok(m !== null);
assert.ok(m.groups !== undefined);
assert.equal(m.groups.id, "42");
const unfined = text.match(/xyz/);
assert.equal(unfined, null);
const boundary = /^\d{2}$/;
assert.equal(boundary.test("9"), false);
assert.equal(boundary.test("10"), true);
assert.equal(boundary.test("99"), true);
assert.equal(boundary.test("100"), false);
const re = /a/g;
assert.equal(re.test("a"), true);
assert.equal(re.test("a"), false);

// Часть Б
// isValidEmail(email: string): boolean  — regex  ^[^\s@]+@[^\s@]+\.[^\s@]+$ , без  g .
// getValidEmails(emails: string[]): string[]  — через  filter  +  isValidEmail .
// getDomains(emails: string[]): string[]  — через  map  +  match  с группой  @(?<domain>
// [^@]+)$ ; если  match  вернул  null , вернуть  "UNKNOWN"  (не  undefined ).
// allValid(emails: string[]): boolean  — через  every ; пустой массив →  false  (защита от
// вакуумной истины из M2-07:  emails.length > 0 && emails.every(...) ).
// firstShortEmail(emails: string[]): string | undefined  — через  find , длина локальной
// части до  @  меньше 2 (используй  slice(0, atIndex)  из M2-06 и  indexOf("@") ; если  @  нет
// — пропустить).
// Проверь  assert :  getValidEmails(rawEmails)  →  ["ann@example.com", "bob@mail.ru",
// "cid@test.org", "x@y.z"] ;  getDomains(getValidEmails(rawEmails))  →  ["example.com",
// "mail.ru", "test.org", "y.z"] ;  allValid(rawEmails)  →  false ;  allValid([])  →  false ;
// allValid(["a@b.co", "c@d.co"])  →  true ;  firstShortEmail(["ann@example.com",
// "a@b.co"])  →  "a@b.co" ;  rawEmails  не изменился.

const rawEmails: string[] = [
  "ann@example.com",
  "bad@",
  "bob@mail.ru",
  "a b@c.com",
  "cid@test.org",
  "x@y.z",
];
function isValidEmail(email: string): boolean {
  const m = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return m.test(email);
}

function getValidEmails(emails: string[]): string[] {
  const filters = emails.filter((a) => isValidEmail(a));
  return filters;
}
function getDomains(emails: string[]): string[] {
  const domains = /@(?<domain>[^@]+)$/;
  return emails.map((a) => {
    const match = a.match(domains);
    if (
      match !== null &&
      match.groups !== undefined &&
      match.groups.domain !== undefined
    ) {
      return match.groups.domain;
    }
    return "UNKNOWNS";
  });
}
function allValid(emails: string[]): boolean {
  const reg = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  return emails.length > 0 && emails.every((a) => reg.test(a));
}
function firstShortEmail(emails: string[]): string | undefined {
  return emails.find((email) => {
    const atIndex = email.indexOf("@");
    if (atIndex === -1) {
      return false;
    }
    const localPart = email.slice(0, atIndex);
    return localPart.length < 3;
  });
}

assert.deepEqual(getValidEmails(rawEmails), [
  "ann@example.com",
  "bob@mail.ru",
  "cid@test.org",
  "x@y.z",
]);
assert.deepEqual(getDomains(getValidEmails(rawEmails)), [
  "example.com",
  "mail.ru",
  "test.org",
  "y.z",
]);
assert.equal(allValid(rawEmails), false);
assert.equal(allValid(["a@b.co", "c@d.co"]), true);
assert.equal(firstShortEmail(["ann@example.com", "a@b.co"]), "a@b.co");
assert.deepEqual(rawEmails, [
  "ann@example.com",
  "bad@",
  "bob@mail.ru",
  "a b@c.com",
  "cid@test.org",
  "x@y.z",
]);

// Часть В

// function extractNumbers(text: string): string[] {
//   const re = new RegExp("\d+");
//   const m = text.match(re);
//   return m ?? [];
// }

function extractNumbers(text: string): string[] {
  const re = /\d+/g;
  const m = text.match(re);
  return m !== null ? m : [];
}
assert.deepEqual(extractNumbers(text), ["42", "7"]);
assert.equal(text, "order=42; user=ann@example.com; order=7; user=bob@mail.ru");
assert.deepEqual(extractNumbers(" "), []);
assert.deepEqual(extractNumbers("dasd"), []);
