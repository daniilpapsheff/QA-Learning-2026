const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { makeLab } = require("./lab-kit.js");
const lab = makeLab("home");
lab.copyRule(".gitignore");
lab.copyRule(".gitattributes");
lab.write("node_modules/demo/index.js", "// generated\n");
lab.write("test-results/result.txt", "passed\n");
lab.write(".env", "QA_COURSE_MODE=study\n");
lab.write(".env.example", "QA_COURSE_MODE=\n");
lab.write("tests/home.js", "console.log('home');\n");
lab.write("home.txt", "one\r\ntwo\r\n");
assert.equal(process.env.QA_COURSE_MODE, "study");
assert.equal(fs.existsSync(path.join(lab.dir, "tests", "home.js")), true);
assert.equal(
  lab.git(["check-ignore", "-q", "node_modules/demo/index.js"]).code,
  0,
);
assert.equal(
  lab.git(["check-ignore", "-q", "test-results/result.txt"]).code,
  0,
);
assert.equal(lab.git(["check-ignore", "-q", ".env"]).code, 0);
assert.equal(lab.git(["check-ignore", "-q", ".env.example"], [1]).code, 1);
lab.git([
  "add",
  "--",
  ".gitignore",
  ".gitattributes",
  ".env.example",
  "tests/home.js",
  "home.txt",
]);
assert.equal(
  lab.git(["ls-files", "--", "tests/home.js"]).text.trim(),
  "tests/home.js",
);
assert.equal(lab.git(["show", ":home.txt"]).text, "one\ntwo\n");
assert.equal(lab.read("home.txt").toString("utf8"), "one\r\ntwo\r\n");
console.log("HOME: source tracked; generated and local settings ignored");
console.log("HOME-EOL: worktree CRLF; index LF");
console.log("HOME-ENV: study");
