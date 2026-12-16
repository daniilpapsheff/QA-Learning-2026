const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
function makeLab(name) {
  const dir = path.join(__dirname, ".m008-lab", name);
  assert.equal(
    fs.existsSync(dir),
    false,
    "Lab already exists: use a new copy of the lesson folder",
  );
  fs.mkdirSync(dir, { recursive: true });
  const emptyConfig = path.join(dir, "empty-git-config");
  fs.writeFileSync(emptyConfig, "");
  const env = {
    ...process.env,
    GIT_CONFIG_NOSYSTEM: "1",
    GIT_CONFIG_GLOBAL: emptyConfig,
    GIT_ATTR_NOSYSTEM: "1",
  };
  delete env.GIT_DIR;
  delete env.GIT_WORK_TREE;
  delete env.GIT_INDEX_FILE;
  delete env.GIT_CONFIG_COUNT;
  function git(args, allowed = [0]) {
    const result = spawnSync("git", args, { cwd: dir, env });
    if (result.error) throw result.error;
    assert.ok(allowed.includes(result.status), result.stderr.toString("utf8"));
    return {
      code: result.status,
      bytes: result.stdout,
      text: result.stdout.toString("utf8"),
    };
  }
  function write(name, content) {
    const target = path.join(dir, name);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, content);
  }
  function read(name) {
    return fs.readFileSync(path.join(dir, name));
  }
  function copyRule(name) {
    write(name, fs.readFileSync(path.join(__dirname, name)));
  }
  git(["init", "-q"]);
  git(["config", "--local", "core.autocrlf", "false"]);
  git(["config", "--local", "core.safecrlf", "false"]);
  return { dir, git, write, read, copyRule };
}
module.exports = { makeLab };
