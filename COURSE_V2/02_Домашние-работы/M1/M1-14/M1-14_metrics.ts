import assert from "node:assert/strict";
type TestRun = {
  total: number;
  passed: number;
  failed: number;
  failedButPassedOnRetry: number; // flaky
};
type Defects = {
  foundBeforeRelease: number;
  leakedToProd: number;
};
type Requirements = {
  total: number;
  coveredByAtLeastOneTest: number;
};
const run: TestRun = {
  total: 300,
  passed: 278,
  failed: 22,
  failedButPassedOnRetry: 17,
};
const defects: Defects = { foundBeforeRelease: 53, leakedToProd: 13 };
const reqs: Requirements = { total: 40, coveredByAtLeastOneTest: 32 };
const passRate = run.passed / run.total;
const flakyRate =
  run.failed === 0 ? 0 : run.failedButPassedOnRetry / run.failed;
const leakage =
  defects.leakedToProd / (defects.foundBeforeRelease + defects.leakedToProd);
const dre =
  defects.foundBeforeRelease /
  (defects.foundBeforeRelease + defects.leakedToProd);
const coverage = reqs.coveredByAtLeastOneTest / reqs.total;
// Округление до трёх знаков — иначе assert на float ловит 0.9333333333333333
const round3 = (n: number): number => Math.round(n * 1000) / 1000;
assert.equal(round3(passRate), 0.927, "pass rate 300/278 ≈ 0.927");
assert.equal(round3(flakyRate), 0.773, "17 из 22 падений — flaky");
assert.equal(round3(leakage), 0.197, "leakage 13/66 ≈ 0.197");
assert.equal(round3(dre), 0.803, "DRE 53/66 ≈ 0.803");
assert.equal(round3(coverage), 0.8, "coverage 32/40 = 0.8");
console.log(
  `pass=${(passRate * 100).toFixed(1)}% flaky=${(flakyRate * 100).toFixed(1)}%
leakage=${(leakage * 100).toFixed(1)}% DRE=${(dre * 100).toFixed(1)}%
coverage=${(coverage * 100).toFixed(1)}%`,
);
