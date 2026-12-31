// SPDX-License-Identifier: Apache-2.0 OR MIT
//
// --help and --version answer and end, although standard input stays
// open, as it does in a terminal.

import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { manifest } from "./support/man-page.js";

const [[name, path]] = Object.entries(manifest.bin);
const file = fileURLToPath(new URL(`../${path}`, import.meta.url));

/** Runs the program without closing its input; a timeout kills it. */
function ask(...args) {
  return new Promise((resolve) => {
    const child = spawn(process.execPath, [file, ...args], { timeout: 5000 });
    const output = { stdout: "", stderr: "" };
    child.stdout.on("data", (chunk) => (output.stdout += chunk));
    child.stderr.on("data", (chunk) => (output.stderr += chunk));
    child.on("close", (code) => resolve({ code, ...output }));
  });
}

describe(`${name} options`, () => {
  for (const option of ["-V", "--version"]) {
    it(`prints the package version with ${option}`, async () => {
      assert.deepEqual(await ask(option), {
        code: 0,
        stdout: `${manifest.version}\n`,
        stderr: "",
      });
    });
  }

  for (const option of ["-h", "--help"]) {
    it(`prints the usage with ${option}, after other arguments too`, async () => {
      const { code, stdout, stderr } = await ask("--stdio", option);
      assert.equal(code, 0);
      assert.equal(stderr, "");
      assert.ok(stdout.startsWith(`Usage: ${name} [options]\n`));
    });
  }
});
