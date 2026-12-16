const assert = require("node:assert/strict");
const { makeLab } = require("./lab-kit.js");
const lab = makeLab("bridge-env");
lab.copyRule(".gitignore");
assert.equal(process.env.QA_COURSE_MODE, "study");
lab.write(".env", "QA_COURSE_MODE=study\n");
lab.write(".env.example", "QA_COURSE_MODE=\n");
assert.equal(lab.git(["check-ignore", "-q", ".env"]).code, 0);
assert.equal(lab.git(["check-ignore", "-q", ".env.example"], [1]).code, 1);
assert.equal(lab.read(".env.example").toString("utf8"), "QA_COURSE_MODE=\n");
lab.git(["add", "--", ".env.example"]);
assert.equal(
  lab.git(["ls-files", "--", ".env.example"]).text.trim(),
  ".env.example",
);
console.log("BRIDGE-M0-05: Node inherited study");
console.log("BRIDGE-ENV: local value ignored; empty template tracked");
