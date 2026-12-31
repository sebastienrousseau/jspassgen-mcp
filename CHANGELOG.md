<!-- SPDX-License-Identifier: Apache-2.0 OR MIT -->

# Changelog

All notable changes to this project are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions
advance in `0.0.1` steps in lockstep with the jspassgen suite.

## [0.0.28] - 2026-12-31

### Added

- `--help` and `--version` (`-h`, `-V`): the program prints the answer
  and ends with status 0. Before, it ignored them and waited for a client.
  Other arguments are still ignored.
- A manual page, `man jspassgen-mcp`, which npm installs with the package.
  A test compares its options with `--help`, and its version with
  `package.json`; `make man` installs the package into an empty folder
  and fails if the page is missing or has a formatting warning.

### Changed

- `@modelcontextprotocol/sdk` moves to 1.32.3; fast-check moves to 5.0.1
  and prettier to 3.10.3 (development tools), and codeql-action to 4.39.7.

### Security

- The minimatch override floor rises to 11.0.31, which fixes
  GHSA-p9q2-3w37-w9wr, GHSA-49wm-jrhm-7jr8, GHSA-2mvf-44v5-7m6v,
  GHSA-69rp-mmxg-f33g and GHSA-x3pc-7mcg-p4r2 in the development tools.

## [0.0.27] - 2026-12-13

### Changed

- Requires `@sebastienrousseau/jspassgen` 0.0.26, pinned exactly.

### Fixed

- Align `README.md` ecosystem publication claims and `@sebastienrousseau/jspassgen` dependency documentation with live npm registry state, and advance package metadata (`package.json`, `CITATION.cff`, `SECURITY.md`, and `SUPPORT.md`) to `0.0.27`.

## [0.0.26] - 2026-12-10

The jspassgen suite's fifth lockstep version. The server and its tool
are unchanged.

### Added

- The README's Security section links the project's [OpenSSF Best
  Practices entry](https://www.bestpractices.dev/projects/17851), which
  reached the passing level on 2026-12-09.

### Changed

- Dependabot waits 7 days after a release before it proposes an update
  (`cooldown` `default-days: 7` on every ecosystem in
  `.github/dependabot.yml`), the minimum release age applied to every
  dependency. Security updates are not delayed.
- The development toolchain in `mise.toml` is pinned to Node.js 24.23.0
  instead of "24". Its bundled npm 11.21.3 honours `min-release-age`,
  the 7-day age gate on installs; "24" resolved locally to Node.js
  24.14.0, whose npm 11.9.0 ignores it. CI still tests Node.js 22
  and 24.
- The README demo and logo are served from cloudcdn.pro instead of
  raw.githubusercontent.com, because every image of the project is
  served from cloudcdn.pro: the demo from
  `https://cloudcdn.pro/jspassgen-mcp/v1/images/demo-0.0.26.gif` and the
  logo from `https://cloudcdn.pro/jspassgen/v1/logos/jspassgen.svg`.
  The demo's file name carries the version it was published at, because
  cloudcdn.pro caches images for a year as immutable and a published
  file never changes; `scripts/readme-check.sh` requires that form.
  `.github/demo.gif` stays the source `make demo` renders, and the
  release model in `DEVELOPMENT.md` adds the step that publishes each
  new render under a new name.

### Security

- The release workflow's check job no longer uses the npm cache: its
  `actions/setup-node` step sets `package-manager-cache: false`, as the
  publish job already did, so a tag-triggered release cannot restore an
  npm cache another run wrote. zizmor 1.33.1 reported it as
  `cache-poisoning` (high); it now reports no findings.

## [0.0.25] - 2026-12-08

The jspassgen suite's fourth lockstep version. The server and its tool
are unchanged; they now run on `@sebastienrousseau/jspassgen` 0.0.25.

### Added

- `glama.json` at the root, in the shape shared by the portfolio's MCP
  servers, so the Glama listing reads the maintainer, licence, runtime
  and install command from the repository, and a Glama score badge as
  the last badge in the README.

### Changed

- Requires `@sebastienrousseau/jspassgen` 0.0.25, pinned exactly, the
  suite's fourth lockstep release.
- Development dependencies: `eslint` 10.16.0, `eslint-plugin-sonarjs`
  4.2.3, `fast-check` 4.11.0 and `globals` 17.15.0. Workflow actions:
  `actions/setup-node` 7.2.0, `github/codeql-action` 4.39.5 and
  `ossf/scorecard-action` 2.6.0. The sonarjs update brings in one new
  development package, aria-query 5.3.2, approved by the maintainer
  and recorded in `docs/DEPENDENCIES.md`.

### Fixed

- The release notes' checksums list `SHA256SUMS` itself, so every
  asset attached to a release has its SHA-256 in the notes. The 0.0.23
  and 0.0.24 notes omitted it; the 0.0.24 notes were corrected.

### Security

- npm overrides raise `minimatch` to ^11.0.10 and `glob` to ^14.0.6
  and add `cross-spawn` ^7.1.2, the floors jspassgen 0.0.25 sets. The
  lockfile moves off minimatch 11.0.9 (GHSA-3924-r96c-gp9w) and
  cross-spawn 7.0.6 (GHSA-ghv9-86vm-4v8m, GHSA-m6qr-m48x-3xhh,
  GHSA-w3gc-668g-rf8f, Windows only) to 11.0.10 and 7.1.2, and no
  glob release affected by GHSA-qxr8-q827-836c (up to 14.0.5) can
  resolve. `npm audit` reports no vulnerability.

## [0.0.24] - 2026-11-21

### Added

- Releases carry their SLSA build provenance. The release workflow
  attests every release file with `actions/attest-build-provenance`,
  signed through Sigstore and stored as a GitHub attestation, and
  attaches the bundle, listed in the release checksums, as
  `jspassgen-mcp-<version>.intoto.jsonl`. Check a download with
  `gh attestation verify <file> --repo sebastienrousseau/jspassgen-mcp`.
  This answers the OpenSSF Scorecard Signed-Releases check.

### Changed

- Requires `@sebastienrousseau/jspassgen` 0.0.24, pinned exactly, the
  suite's third lockstep release.

## [0.0.23] - 2026-11-20

The jspassgen suite's second lockstep version. The server and its tool
are unchanged; they now run on `@sebastienrousseau/jspassgen` 0.0.23.

### Added

- Property-based tests with fast-check 4.10.2
  (`test/tools.property.test.js`) that call `generate_password` through
  an MCP client with generated input: every length from 1 to 1024 gives
  a base64 password of that length with 6 bits of entropy per
  character, every other length value is refused with no password, and
  the structured result always describes the password it carries. They
  run in `make check` and answer the OpenSSF Scorecard Fuzzing check.
- `.github/CODEOWNERS` names the maintainer as owner of every file, so
  the `main` ruleset can require a code-owner review.

### Changed

- `@sebastienrousseau/jspassgen` is pinned to 0.0.23, the suite's
  second lockstep release, in place of 0.0.22.

## [0.0.22] - 2026-11-18

The first version of this repository, at the first jspassgen suite
release.

### Added

- A stdio MCP server (`bin/jspassgen-mcp.js`) on
  `@modelcontextprotocol/sdk` 1.32.2, with one tool, `generate_password`:
  a base64-alphabet password of 1 to 1024 characters from
  `@sebastienrousseau/jspassgen` 0.0.22, with jspassgen's entropy
  estimate. The length bounds are read from jspassgen.
- Tests over an in-memory transport and over real stdio, at 100%
  coverage; the stdio test fails on any output outside the protocol.
- `examples/generate-password.mjs`, an MCP client over stdio, and the
  README demo rendered from it.
- The suite's repository standard: AGENTS.md, CITATION.cff, the
  community and security policies, DCO, REUSE, KEYS.asc, the Makefile
  gate, and the CI, CodeQL, DCO, docs-lint and Scorecard workflows with
  every action pinned by commit SHA.
