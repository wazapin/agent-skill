// wazapin-preflight.mjs — Run before any message send
// Checks: auth valid, channel exists, org correct, recipient format

#!/usr/bin/env node

import { execSync } from "node:child_process";

const channel = process.argv.find(a => a.startsWith("--channel="))?.split("=")[1]
  || process.argv[process.argv.indexOf("--channel") + 1];
const org = process.argv.find(a => a.startsWith("--org="))?.split("=")[1]
  || process.argv[process.argv.indexOf("--org") + 1];
const to = process.argv.find(a => a.startsWith("--to="))?.split("=")[1]
  || process.argv[process.argv.indexOf("--to") + 1];

const errors = [];
const warnings = [];

// 1. Auth check
try {
  const doctor = JSON.parse(execSync("wazapin doctor --output json", { encoding: "utf-8" }));
  if (doctor.data?.auth?.status === "expired" || doctor.data?.auth?.status === "missing") {
    errors.push("Auth expired/missing. Run: wazapin login");
  }
  if (doctor.data?.auth?.status === "valid" && doctor.data?.auth?.expires_in_minutes < 5) {
    warnings.push(`Token expires in ${doctor.data.auth.expires_in_minutes}m`);
  }
  if (!doctor.data?.auth?.default_org && !org) {
    warnings.push("No default org set. Use --org <slug>");
  }
} catch (e) {
  errors.push(`Doctor check failed: ${e.message}`);
}

// 2. Channel check
if (channel) {
  try {
    const cmd = `wazapin channels list ${org ? `--org ${org}` : ""} --fields id,name,status --output json`;
    const resp = JSON.parse(execSync(cmd, { encoding: "utf-8" }));
    const ch = resp.data?.find(c => c.id === channel);
    if (!ch) {
      errors.push(`Channel ${channel} not found. Run: wazapin channels list`);
    } else if (ch.status !== "connected") {
      errors.push(`Channel ${channel} status: ${ch.status}. Must be "connected" to send.`);
    }
  } catch (e) {
    warnings.push(`Could not verify channel: ${e.message}`);
  }
}

// 3. Recipient format
if (to) {
  if (!/^\+?\d{8,}$/.test(to.replace(/\s|-/g, ""))) {
    errors.push(`Recipient "${to}" doesn't look like a phone number. Use E.164 format: +628123456789`);
  }
}

// Output
if (errors.length > 0) {
  console.error(JSON.stringify({ ok: false, errors }));
  process.exit(1);
}
console.log(JSON.stringify({ ok: true, warnings }));
