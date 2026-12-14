/**
 * semantic-release configuration (EE471 Week 11 - Task 1).
 *
 * Commit messages follow the Conventional Commits standard:
 *   fix: ...              -> patch release (1.0.0 -> 1.0.1)
 *   feat: ...             -> minor release (1.0.0 -> 1.1.0)
 *   BREAKING CHANGE: ...  -> major release (1.0.0 -> 2.0.0)
 *   chore: / docs: / ci:  -> no release
 */

// The Conventional Commits standard marks a breaking change with "feat!:" in the
// header or with a "BREAKING CHANGE:" footer. The assignment writes it as the
// header ("BREAKING CHANGE: Readme file changed major."), so this pattern accepts
// both "type!:" and a "BREAKING CHANGE:" header as a breaking change.
const parserOpts = {
  breakingHeaderPattern: /^(BREAKING CHANGE|\w*)(?:\((.*)\))?(?:!|(?<=^BREAKING CHANGE(?:\(.*\))?)): (.*)$/,
};

// Changelog sections. The breaking change itself is listed under
// "BREAKING CHANGES", so its "BREAKING CHANGE" type is hidden here.
const presetConfig = {
  types: [
    { type: "feat", section: "Features" },
    { type: "fix", section: "Bug Fixes" },
    { type: "perf", section: "Performance Improvements" },
    { type: "revert", section: "Reverts" },
    { type: "breaking change", hidden: true },
    { type: "docs", hidden: true },
    { type: "style", hidden: true },
    { type: "chore", hidden: true },
    { type: "refactor", hidden: true },
    { type: "test", hidden: true },
    { type: "build", hidden: true },
    { type: "ci", hidden: true },
  ],
};

module.exports = {
  // Releases are only made from the main branch.
  branches: ["main"],
  repositoryUrl: "git@github.com:Yigit043/EE471-Week11-CICD.git",
  plugins: [
    // 1) Read the commit messages and decide the next version.
    ["@semantic-release/commit-analyzer", { preset: "conventionalcommits", parserOpts }],
    // 2) Write the release notes from the same commits.
    ["@semantic-release/release-notes-generator", { preset: "conventionalcommits", parserOpts, presetConfig }],
    // 3) Add the release notes to the top of CHANGELOG.md.
    ["@semantic-release/changelog", { changelogFile: "CHANGELOG.md", changelogTitle: "# Changelog" }],
    // 4) Run our Python script, which writes the new version into the VERSION file.
    ["@semantic-release/exec", { prepareCmd: "python publish/bump_version.py ${nextRelease.version}" }],
    // 5) Commit CHANGELOG.md and VERSION back to main ([skip ci] prevents an endless loop).
    [
      "@semantic-release/git",
      {
        assets: ["CHANGELOG.md", "VERSION"],
        message: "chore(release): ${nextRelease.version} [skip ci]\n\n${nextRelease.notes}",
      },
    ],
    // 6) Create a GitHub release and a tag such as v1.0.0.
    "@semantic-release/github",
  ],
};
