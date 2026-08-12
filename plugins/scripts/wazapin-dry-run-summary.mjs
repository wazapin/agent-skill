#!/usr/bin/env node
// wazapin-dry-run-summary.mjs — Human-readable summary of a dry-run
// Input: wazapin messages send --dry-run ... --output json | node wazapin-dry-run-summary.mjs

import { createInterface } from "node:readline";
import { stdin, stdout } from "node:process";

let input = "";

const rl = createInterface({ input: stdin });
rl.on("line", (line) => { input += line; });
rl.on("close", () => {
  try {
    const resp = JSON.parse(input);
    if (!resp.ok) {
      stdout.write(`Error: ${resp.error?.message ?? "Unknown"}\n`);
      if (resp.error?.fix) stdout.write(`Fix: ${resp.error.fix}\n`);
      process.exit(resp.error?.exit_code ?? 1);
    }

    const preview = resp.data?.preview ?? resp.data;
    if (!preview) {
      stdout.write("No preview data found.\n");
      process.exit(0);
    }

    stdout.write("─── Message Preview ───\n");
    stdout.write(`To:      ${preview.to ?? "—"}\n`);
    stdout.write(`Channel: ${preview.channel_id ?? "—"}\n`);
    stdout.write(`Type:    ${preview.type ?? "—"}\n`);

    if (preview.content?.text) {
      stdout.write(`Text:    "${preview.content.text}"\n`);
    }
    if (preview.content?.name) {
      stdout.write(`Template: ${preview.content.name}\n`);
      stdout.write(`Language: ${preview.content.language?.code ?? "—"}\n`);
    }

    stdout.write("───────────────────────\n");
    stdout.write("Run without --dry-run to send.\n");
  } catch (e) {
    stdout.write(`Parse error: ${e.message}\n`);
    process.exit(1);
  }
});
