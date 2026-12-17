// All records below are fictional. No connection to Jira or TestRail.
const requirements = [
  { id: "REQ-01", text: "Valid credentials open the profile" },
  {
    id: "REQ-02",
    text: "Wrong password shows an error and creates no session",
  },
  { id: "REQ-03", text: "Empty password is rejected before sending the form" },
];
const cases = [
  {
    id: "C101",
    requirement: "REQ-01",
    title: "Valid login",
    expected: "Profile opens",
  },
  {
    id: "C102",
    requirement: "REQ-02",
    title: "Wrong password",
    expected: "Error; no session",
  },
  {
    id: "C103",
    requirement: "REQ-03",
    title: "Empty password",
    expected: "Validation; no request",
  },
  {
    id: "C104",
    requirement: "REQ-01",
    title: "Valid login after logout",
    expected: "Profile opens again",
  },
];
const run = {
  id: "R15",
  build: "1.3.0",
  environment: "training-staging",
  selected: ["C101", "C102", "C103", "C104"],
};
const results = [
  {
    id: "RES-1",
    caseId: "C101",
    status: "Passed",
    actual: "Profile opened",
    defects: [],
  },
  {
    id: "RES-2",
    caseId: "C102",
    status: "Failed",
    actual: "Profile opened with a wrong password",
    defects: ["QA-17"],
  },
  {
    id: "RES-3",
    caseId: "C103",
    status: "Blocked",
    actual: "Form unavailable;prerequisite missing",
    defects: [],
  },
];
const bug = {
  key: "QA-17",
  title: "Login accepts a wrong password in build 1.3.0",
  requirement: "REQ-02",
  caseId: "C102",
  runId: "R15",
  resultId: "RES-2",
  build: "1.3.0",
  environment: "training-staging",
  severity: "Critical",
  priority: "High",
  status: "Open",
  preconditions: "Training account exists; no active session",
  steps: ["Open login", "Enter account name and a wrong password", "Submit"],
  expected: "Error is shown; no session is created",
  actual: "Profile opens and a session is created",
  evidence:
    "Fictional observation for a local lesson; not a screenshot from a service",
};
module.exports = { requirements, cases, run, results, bug };
