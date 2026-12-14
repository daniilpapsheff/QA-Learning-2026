const assert = require("node:assert/strict");
assert.equal(process.env.QA_COURSE_MODE, "study");
assert.equal(process.env.QA_COURSE_BASE_URL, "https://example.test");
assert.equal(process.env.QA_COURSE_RETRIES, "3");
assert.equal(typeof process.env.QA_COURSE_RETRIES, "string");
assert.equal(Number(process.env.QA_COURSE_RETRIES), 3);
console.log("NODE-ENV: mode=study; retries=3; type=string");
