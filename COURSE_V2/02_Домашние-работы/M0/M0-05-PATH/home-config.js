const assert = require("node:assert/strict");
assert.equal(process.env.QA_COURSE_MODE, "homework");
assert.equal(process.env.QA_COURSE_BASE_URL, "https://example.test");
assert.equal(process.env.QA_COURSE_RETRIES, "2");
assert.equal(typeof process.env.QA_COURSE_RETRIES, "string");
assert.equal(Number(process.env.QA_COURSE_RETRIES), 2);
console.log("HOME-CONFIG: mode=homework; retries=2");
