#!/usr/bin/env bash
# SPDX-License-Identifier: Apache-2.0 OR MIT
#
# Fails unless README.md follows the suite's README template: a
# centred plain-text h1, the template's 17 second-level headings (plus an optional "Development version" after Contents) in its
# order (with "The jspassgen ecosystem" and "When not to use
# jspassgen"), no unresolved {{UPPER_SNAKE_CASE}} variable outside code,
# and the demo block between the badge row and the Contents. The demo
# is an absolute URL, which registries need, on cloudcdn.pro, which
# serves every image, with the version it was published at in its name:
# https://cloudcdn.pro/<h1 name>/v1/images/demo-<x.y.z>.gif. cloudcdn.pro
# caches it for a year as immutable, so a published file never changes.
# .github/demo.gif is its source: `make demo` renders it and the release
# publishes it under a new name. A missing .github/demo.gif is reported,
# not failed, until `make demo` has rendered it (it needs vhs).
#
# Usage: scripts/readme-check.sh [README.md]
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
readme="${1:-README.md}"
[ -f "$readme" ] || { echo "readme-check: $readme not found" >&2; exit 1; }

title=$(sed -n 's|^<h1 align="center">\([^<]*\)</h1>$|\1|p' "$readme" | head -1)
[ -n "$title" ] || { echo "readme-check: no <h1 align=\"center\">name</h1>" >&2; exit 1; }

expected=$(cat <<LIST
Contents
Install
Requirements
Quick Start
The jspassgen ecosystem
Capabilities at a glance
Ecosystem comparison
Benchmarks
Features
Configuration
Examples
When not to use $title
Development
Security
Documentation
Stability guarantees
License
LIST
)

outside_code=$(awk '/^[[:space:]]*(```|~~~)/ { fence = !fence; next } !fence' "$readme")
# "Development version" (noyalib's form) may follow Contents while the
# manifest version is unreleased; it goes when that version ships.
actual=$(sed -n 's/^## //p' <<< "$outside_code" |
  awk 'NR == 2 && $0 == "Development version" { next } { print }')
if [ "$actual" != "$expected" ]; then
  echo "readme-check: second-level headings differ from the template:" >&2
  diff <(echo "$expected") <(echo "$actual") >&2 || true
  exit 1
fi

# Inline code is content too: drop it before looking for variables.
bt=$(printf '\140')
tokens=$(printf '%s\n' "$outside_code" | sed "s/${bt}[^${bt}]*${bt}//g" |
  grep -oE '\{\{ *[A-Z][A-Z0-9_]* *\}\}' || true)
[ -z "$tokens" ] || { echo "readme-check: unresolved template variables: $tokens" >&2; exit 1; }

demo='^  <img src="https://cloudcdn\.pro/'"$title"'/v1/images/demo-[0-9]+\.[0-9]+\.[0-9]+\.gif" alt="[^"][^"]*" width="100%" />$'
demo_line=$(grep -nE "$demo" "$readme" | head -1 | cut -d: -f1 || true)
last_badge=$(grep -n '<img src="https://img.shields.io/' "$readme" | tail -1 | cut -d: -f1 || true)
contents=$(grep -n '^## Contents$' "$readme" | head -1 | cut -d: -f1 || true)
if [ -z "$demo_line" ] || [ -z "$last_badge" ] || [ -z "$contents" ] ||
  [ "$demo_line" -lt "$last_badge" ] || [ "$demo_line" -gt "$contents" ]; then
  echo "readme-check: no demo block between the badge row and Contents" >&2
  exit 1
fi
[ -f .github/demo.gif ] || echo "readme-check: warning: .github/demo.gif is missing; run make demo" >&2

echo "readme-check: $readme follows the template ($title)"
