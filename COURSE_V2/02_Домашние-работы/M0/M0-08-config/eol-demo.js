const assert = require("node:assert/strict");
const { makeLab } = require("./lab-kit.js");
const lab = makeLab("eol");
lab.copyRule(".gitattributes");
lab.write("sample.txt", "alpha\r\nbeta\r\n");
const binary = Buffer.from([137, 80, 78, 71, 0, 13, 10, 255]);
lab.write("bytes.png", binary);
lab.git(["add", "--", ".gitattributes", "sample.txt", "bytes.png"]);
assert.equal(lab.read("sample.txt").toString("utf8"), "alpha\r\nbeta\r\n");
assert.equal(lab.git(["show", ":sample.txt"]).text, "alpha\nbeta\n");
assert.deepEqual(lab.git(["show", ":bytes.png"]).bytes, binary);
const eol = lab.git(["ls-files", "--eol", "--", "sample.txt"]).text;
assert.ok(eol.includes("i/lf"));
assert.ok(eol.includes("w/crlf"));
assert.ok(eol.includes("text eol=lf"));
assert.ok(
  lab.git(["check-attr", "eol", "--", "sample.txt"]).text.includes("eol: lf"),
);
console.log("WORKTREE: CRLF");
console.log("INDEX: LF");
console.log("BINARY: unchanged");
