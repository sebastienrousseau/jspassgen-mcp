// SPDX-License-Identifier: Apache-2.0 OR MIT

import { execFile } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = new URL("../../", import.meta.url);

/** The parsed package.json of this repository. */
export const manifest = JSON.parse(
  readFileSync(new URL("package.json", root), "utf8"),
);

/**
 * Runs a program of this package and resolves its exit code and output.
 *
 * @param {string} name - A key of `bin` in package.json.
 * @param {string[]} args
 * @returns {Promise<{code: number, stdout: string, stderr: string}>}
 */
export function runBin(name, args) {
  const file = fileURLToPath(new URL(manifest.bin[name], root));
  const options = { timeout: 10_000 };
  return new Promise((resolve) => {
    const child = execFile(
      process.execPath,
      [file, ...args],
      options,
      (error, stdout, stderr) => {
        resolve({ code: error ? error.code : 0, stdout, stderr });
      },
    );
    child.stdin.end();
  });
}

/**
 * Reads the source of a manual page.
 *
 * @param {string} name - The program.
 * @returns {string}
 */
export function readPage(name) {
  return readFileSync(new URL(`man/${name}.1`, root), "utf8");
}

/** Every `-x` and `--long` that starts a word of `text`, without repeats. */
function optionsIn(text) {
  return new Set(text.match(/(?<![\w-])--?[A-Za-z][\w-]*/g) ?? []);
}

/**
 * The options and commands that a `--help` text lists. Descriptions do
 * not count: two spaces end the column that names an entry.
 *
 * @param {string} help
 * @returns {{options: Set<string>, commands: Set<string>}}
 */
export function entriesOfHelp(help) {
  const options = new Set();
  const commands = new Set();
  let into;
  for (const line of help.split("\n")) {
    if (/^\S/.test(line)) {
      into = line;
    }
    const entry = /^ {2}(\S.*?)(?: {2}|$)/.exec(line)?.[1] ?? "";
    if (into === "Options:") {
      optionsIn(entry).forEach((option) => options.add(option));
    } else if (into === "Commands:" && entry) {
      commands.add(entry.split(" ")[0]);
    }
  }
  return { options, commands };
}

/**
 * The entries of a manual page: the options (`.TP` tags) of each part.
 * The part of the program itself is called "OPTIONS"; each `.SS` under
 * COMMANDS is a command, with a part of its own.
 *
 * @param {string} source
 * @returns {Map<string, Set<string>>}
 */
export function entriesOfPage(source) {
  const parts = new Map();
  let section = "";
  let part = "";
  const lines = source.replaceAll("\\-", "-").split("\n");
  for (const [index, line] of lines.entries()) {
    const [, macro, name] = /^\.(SH|SS|TP)\s*(.*)$/.exec(line) ?? [];
    if (macro === "SH") {
      section = part = name;
    } else if (macro === "SS") {
      part = name;
    }
    if (section !== "OPTIONS" && (section !== "COMMANDS" || part === section)) {
      continue;
    }
    const options = parts.get(part) ?? new Set();
    parts.set(part, options);
    if (macro === "TP") {
      optionsIn(lines[index + 1]).forEach((option) => options.add(option));
    }
  }
  return parts;
}
