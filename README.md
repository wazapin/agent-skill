# Wazapin Agent Skills

Agent skills and plugins for working with [Wazapin](https://wazapin.com) from AI agents — send WhatsApp messages, manage channels, templates, and webhooks with structured, safe output.

## Prerequisites

Install the [Wazapin CLI](https://www.npmjs.com/package/@wazapin/cli) and log in:

```bash
npm install -g @wazapin/cli
wazapin login
```

The skills drive the CLI (`wazapin doctor`, `wazapin channels list`, `wazapin messages send`, …), which returns structured JSON and supports `--dry-run` for safe mutations.

## Install

### Claude Code

```bash
claude install-skill wazapin/agent-skill
```

### Cursor / Codex / MCP

Point the plugin installer at this repo, or use the manifests directly:

- **Claude Code plugin** — `plugins/.claude-plugin/plugin.json`
- **Cursor plugin** — `plugins/.cursor-plugin/marketplace.json`
- **Codex plugin** — `plugins/.codex-plugin/plugin.json`
- **MCP server** — `plugins/mcp.json` (or run `wazapin mcp-serve`)

## Skills

| Skill | Purpose |
|-------|---------|
| `wazapin-messaging` | Send/list messages, media, templates |
| `wazapin-channels` | List/get channels, multi-org management |
| `wazapin-debug` | Doctor checks, webhook inspection, delivery debugging |

Each skill ships with `SKILL.md` + reference docs under `skills/<name>/references/`.

## License

MIT
