#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0 OR MIT

// Serve the jspassgen tools over stdio. stdout carries the MCP protocol
// and nothing else; this process writes no logs. With --help or --version
// it prints the answer and ends, without starting the server.

import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { answerTo } from "../src/cli.js";
import { createServer } from "../src/server.js";

const answer = answerTo(process.argv.slice(2));

if (answer) {
  process.stdout.write(answer);
} else {
  await createServer().connect(new StdioServerTransport());
}
