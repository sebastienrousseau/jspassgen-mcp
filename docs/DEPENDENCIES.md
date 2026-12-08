<!-- SPDX-License-Identifier: Apache-2.0 OR MIT -->

# Dependency decisions

`~/Code/AGENTS.md` §11: a new third-party package, direct or transitive,
needs the maintainer's explicit approval of that named package, recorded
here with the reason.

| Date       | Package                                                                                    | Brought in by                                                                                    | Publisher                                                                     | Licence    | Decision                                      |
| ---------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------- | ---------- | --------------------------------------------- |
| 2026-12-06 | `aria-query` 5.3.2 (development only, no dependencies of its own, no published advisories) | `eslint-plugin-sonarjs` 4.2.3, which adds it as a runtime dependency for its accessibility rules | A11yance (npm maintainers ljharb, jessebeach, sundress, evcohen, marcysutton) | Apache-2.0 | Approved by Sebastien Rousseau on 2026-12-06. |
