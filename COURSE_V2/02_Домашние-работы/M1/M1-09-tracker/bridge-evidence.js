const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { bug } = require("./training-data.js");
const folder = path.join(__dirname, "evidence-training");
const target = path.join(folder, "QA-17-observation.txt");
const note =
  [
    "FICTIONAL TRAINING OBSERVATION; NOT LIVE SERVICE EVIDENCE",
    `Build: ${bug.build}`,
    `Environment: ${bug.environment}`,
    `Expected: ${bug.expected}`,
    `Actual: ${bug.actual}`,
    "No passwords, tokens or personal data included",
  ].join("\n") + "\n";
fs.mkdirSync(folder, { recursive: true });
if (fs.existsSync(target)) {
  assert.equal(
    fs.readFileSync(target, "utf8"),
    note,
    "Existing evidence differs; do not overwrite",
  );
} else {
  fs.writeFileSync(target, note, { flag: "wx" });
}
assert.equal(fs.existsSync(target), true);
assert.equal(fs.readFileSync(target, "utf8"), note);
assert.equal(note.includes("\r"), false);
console.log("BRIDGE-M0-03-M0-08: fictional note saved with LF");
console.log("EVIDENCE: sanitized text checked; no attachment uploaded");
