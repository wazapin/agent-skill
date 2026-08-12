---
name: wazapin-cli
version: 0.1.0
description: Official Wazapin CLI for WhatsApp messaging, channels, and templates. Agent-ready with structured JSON output, multi-org support, and MCP integration.
---

# Wazapin CLI Skill

## When to use
- Send WhatsApp messages from terminal or AI agent
- List/manage WhatsApp channels across multiple organizations
- Check API health and auth status
- Upload media for messaging
- Listen for webhook events locally

## Quick Start
```bash
wazapin init          # first-run setup: login → pick org → test
wazapin doctor        # health check (works without auth)
wazapin channels list  # list channels (default org)
```

## Key Patterns

### Always use --output json for agents
```bash
wazapin channels list --output json
wazapin channels list --output stream-json  # NDJSON events
wazapin channels list --output ndjson       # one record per line
```

### Multi-org support
```bash
wazapin orgs                           # list all orgs
wazapin config org ujang               # set default
wazapin channels list --org obayito    # override per command
wazapin channels list --all           # fan-out all orgs
```

### Safe messaging
```bash
wazapin messages send --dry-run --channel wzp_xxx --to +62... --text "halo"
# Preview first, then:
wazapin messages send --channel wzp_xxx --to +62... --text "halo"
```

### Token-efficient output
```bash
wazapin channels list --fields id,name,status  # only 3 fields
wazapin -q channels list --output json          # quiet: no warnings
```

### Discovery
```bash
wazapin schema                          # full command tree
wazapin help-agent                      # token-optimized JSON
wazapin describe "messages send"       # params + types + example
wazapin changelog                       # version history
```

### Raw API access
```bash
wazapin request get /v1/channels
wazapin request post /v1/messages --body '{"channel_id":"wzp_xxx","to":"+62...","type":"text","content":{"text":"halo"}}'
```

## Rules for Agents
- ALWAYS use `--output json` when piping or scripting
- ALWAYS use `--fields` on list commands to save tokens
- ALWAYS use `--dry-run` before `messages send`
- NEVER send messages unless the user explicitly asked
- PREFER `--org <slug>` over relying on default
- Use `wazapin doctor` as the first command to check connectivity

## Output Envelope
```json
{
  "ok": true,
  "data": [...],
  "meta": { "count": 11, "total": 11, "truncated": false },
  "next_actions": ["wazapin channels get wzp_abc"]
}
```

## Error Envelope
```json
{
  "ok": false,
  "error": {
    "code": "not_found",
    "message": "Channel not found",
    "fix": "Run 'wazapin channels list'",
    "exit_code": 3
  }
}
```

## Exit Codes
0=ok, 1=error, 2=usage, 3=not_found, 4=permission, 5=conflict
