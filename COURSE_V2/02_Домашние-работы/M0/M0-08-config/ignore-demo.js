const assert = require("node:assert/strict");
const { makeLab } = require("./lab-kit.js");
const lab = makeLab("ignore");
lab.copyRule(".gitignore");
lab.write("node_modules/demo/index.js", "// generated\n");
lab.write(".env", "QA_COURSE_MODE=study\n");
lab.write(".env.example", "QA_COURSE_MODE=\n");
lab.write("debug.log", "generated\n");
lab.write("keep.log", "safe learning example\n");
lab.write("src/check.js", "console.log('study');\n");
lab.write("package-lock.json", "{}\n");
assert.equal(
  lab.git(["check-ignore", "-q", "node_modules/demo/index.js"]).code,
  0,
);
assert.equal(lab.git(["check-ignore", "-q", ".env"]).code, 0);
assert.equal(lab.git(["check-ignore", "-q", "debug.log"]).code, 0);
assert.equal(lab.git(["check-ignore", "-q", ".env.example"], [1]).code, 1);
assert.equal(lab.git(["check-ignore", "-q", "keep.log"], [1]).code, 1);
lab.git([
  "add",
  "--",
  ".gitignore",
  ".env.example",
  "keep.log",
  "src/check.js",
  "package-lock.json",
]);
assert.equal(lab.git(["ls-files", "--", ".env"]).text, "");
assert.equal(
  lab.git(["ls-files", "--", "src/check.js"]).text.trim(),
  "src/check.js",
);
assert.equal(
  lab.git(["ls-files", "--", "package-lock.json"]).text.trim(),
  "package-lock.json",
);
console.log("IGNORE: generated files excluded");
console.log("EXCEPTIONS: example and keep.log included");
console.log("SOURCE-AND-LOCK: tracked");
