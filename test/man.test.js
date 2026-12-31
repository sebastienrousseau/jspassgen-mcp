// SPDX-License-Identifier: Apache-2.0 OR MIT
//
// The manual pages are written by hand, so these tests hold them to what
// the programs print: an option or a command that only one of the two
// has is a failure, and so is a page made for another version.

import assert from "node:assert/strict";
import {
  entriesOfHelp,
  entriesOfPage,
  manifest,
  readPage,
  runBin,
} from "./support/man-page.js";

const sorted = (values) => [...values].sort();

/** The text of `--help`, which must be all the program prints. */
async function helpOf(name, ...command) {
  const { code, stdout, stderr } = await runBin(name, [...command, "--help"]);
  assert.equal(code, 0);
  assert.equal(stderr, "");
  return entriesOfHelp(stdout);
}

for (const name of Object.keys(manifest.bin)) {
  describe(`${name}(1)`, () => {
    const page = readPage(name);
    const parts = entriesOfPage(page);

    it("is in the package", () => {
      assert.ok(manifest.man.includes(`man/${name}.1`));
      assert.ok(manifest.files.includes("man/"));
    });

    it("names the version of the package", () => {
      const heading = /^\.TH .*$/m.exec(page)[0];
      const product = manifest.name.split("/").at(-1);
      assert.ok(heading.includes(`"${product} ${manifest.version}"`), heading);
    });

    it("has the options and commands of --help, and no others", async () => {
      const { options, commands } = await helpOf(name);
      assert.ok(options.has("--help"));
      assert.deepEqual(sorted(parts.get("OPTIONS")), sorted(options));
      const described = [...parts.keys()].filter((part) => part !== "OPTIONS");
      assert.deepEqual(sorted(described), sorted(commands));
    });

    it("has the options of each command, and no others", async () => {
      for (const [command, described] of parts) {
        if (command !== "OPTIONS" && command !== "help") {
          const { options } = await helpOf(name, command);
          assert.deepEqual(sorted(described), sorted(options), command);
        }
      }
    });
  });
}
