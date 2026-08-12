#!/usr/bin/env node
// wazapin-redact-output.mjs — Strip secrets from CLI output
// Pipe: wazapin channels list | node wazapin-redact-output.mjs

import { createInterface } from "node:readline";
import { stdin, stdout } from "node:process";

const TOKEN_PATTERN = /(wazapin_|wzp_)[a-f0-9]{20,}/gi;
const SECRET_PATTERN = /("(?:secret|password|api_key|token|auth)"\s*:\s*")[^"]{10,}("/gi);

const rl = createInterface({ input: stdin });
rl.on("line", (line) => {
  let redacted = line.replace(TOKEN_PATTERN, "$1***REDACTED***");
  redacted = redacted.replace(SECRET_PATTERN, "$1***REDACTED***$2");
  stdout.write(redacted + "\n");
});
