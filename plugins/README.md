# Wazapin Agent Plugin

Installable plugin for Claude Code, Cursor, and Codex. Provides WhatsApp messaging, channel management, and debugging via Wazapin CLI.

## Install

### Claude Code
```bash
claude plugin install github:wazapin/wazapin
```

### Cursor
```bash
cursor plugin install github:wazapin/wazapin
```

### Codex
```bash
codex plugin install github:wazapin/wazapin
```

## What's included

| Component | Description |
|-----------|-------------|
| **Skills** (3) | `wazapin-messaging`, `wazapin-channels`, `wazapin-debug` |
| **Safety rules** | Enforced constraints: dry-run before send, no auto-send, validate IDs |
| **MCP config** | Auto-discovers `api.wazapin.id/mcp` |
| **Preflight script** | Validates auth + channel + recipient before sending |
| **Dry-run summary** | Human-readable message preview from JSON |
| **Output redaction** | Strips tokens/secrets from piped output |

## Requirements

- `wazapin` CLI on PATH (`wazapin doctor` must pass)
- Authenticated via `wazapin login` or `WAZAPIN_API_KEY`

## Structure
```
plugins/
├── .claude-plugin/plugin.json
├── .cursor-plugin/plugin.json
├── .codex-plugin/plugin.json
├── .mcp.json
├── mcp.json
├── rules/wazapin-safety.mdc
├── scripts/
│   ├── wazapin-preflight.mjs
│   ├── wazapin-dry-run-summary.mjs
│   └── wazapin-redact-output.mjs
├── wazapin-messaging/    (SKILL.md + references)
├── wazapin-channels/     (SKILL.md + references)
└── wazapin-debug/        (SKILL.md + references)
```

## Usage

After install, the agent can:
- Send WhatsApp messages (with mandatory dry-run safety)
- List channels across multiple organizations
- Debug delivery issues and webhook events
- Use `wazapin` CLI commands directly via shell
- Connect to `api.wazapin.id/mcp` via MCP protocol

## Safety

The `wazapin-safety.mdc` rules enforce:
- **NEVER** send without explicit user consent
- **ALWAYS** dry-run before mutations
- **NEVER** log/print access tokens
- **ALWAYS** validate IDs before using
