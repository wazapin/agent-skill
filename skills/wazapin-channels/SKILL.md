---
name: wazapin-channels
description: "Manage WhatsApp channels and organizations via Wazapin CLI. Covers listing channels across orgs, getting channel details, connecting new numbers, switching organizations, and managing default org config. Use when the user asks about their WhatsApp numbers, channels, or organizations."
license: MIT
compatibility: Requires wazapin CLI on PATH. Run `wazapin doctor` first.
metadata:
  author: wazapin
  version: "0.1.0"
---

# Wazapin Channels

Manage WhatsApp channels, organizations, and multi-tenant configuration.

## Prerequisites
```bash
wazapin doctor --output json   # Health check (no auth needed)
wazapin login                   # If not authenticated
wazapin orgs --output json      # List all orgs
```

## Critical Rules
- ALWAYS use `--output json` when piping or scripting
- ALWAYS use `--fields` on list commands to save tokens
- PREFER `--org <slug>` to scope to a specific organization
- Use `--all` to fan-out across ALL orgs (client-side, no backend needed)
- Check `wazapin status` if you get auth errors — token may be expired

## 1. List channels

### Default org
```bash
wazapin channels list --output json
```

### Specific org
```bash
wazapin channels list --org obayito --output json
```

### ALL orgs (fan-out)
```bash
wazapin channels list --all --fields id,name,phone_number,status --output json
```

Response:
```json
{"ok":true,"data":[{"id":"wzp_abc","name":"My Channel","phone_number":"+628123","status":"connected"}],"meta":{"count":11}}
```

Status meanings:
- `connected` — channel is live, can send/receive
- `disconnected` — channel needs setup
- `error` — channel has an error, check health_state
- `connecting` — channel is being set up

## 2. Get channel details

```bash
wazapin channels get <channel_id> --org <slug> --output json
```

Response includes: id, name, platform (official/unofficial), phone_number, status, health_state, metadata (waba_id, quality_rating, etc.)

## 3. List organizations

```bash
wazapin orgs --output json
```

Response:
```json
{"ok":true,"data":[{"id":"019f...","name":"My Company","slug":"my-company","is_default":true}]}
```

- `is_default: true` — this is the current default org
- Use slug in `--org <slug>` flag

## 4. Set default org

```bash
wazapin config org <slug>
```

This persists to `~/.wazapin/credentials.json`. All commands without `--org` will use this.

## 5. Project-level config

Create `.wazapin` file in your project directory:
```
org=obayito
```

Commands in that directory auto-scope to "obayito". `--org` flag overrides project config.

Resolution priority:
1. `--org <slug>` flag (highest)
2. `.wazapin` project config
3. `~/.wazapin/credentials.json` default org
4. First org alphabetically (fallback)

## 6. Channel health

```bash
wazapin channels get <id> --org <slug> --output json
```

Check `health_state`:
- `healthy` — all good
- `setup_required` — needs WhatsApp Business setup
- `auth_required` — session expired, rescan QR
- `error` — check `last_error` field

## 7. Find channels for messaging

```bash
# Find connected channels in default org
wazapin channels list --fields id,name,phone_number,status --output json | python3 -c "import sys,json; [print(c['id'],c['phone_number']) for c in json.load(sys.stdin)['data'] if c['status']=='connected']"

# Find across ALL orgs
wazapin channels list --all --fields id,name,phone_number,status --output json
```

## 8. Multi-org workflow

```bash
# See all orgs
wazapin orgs

# Set default for daily work
wazapin config org ujang

# Quick check another org
wazapin channels list --org obayito

# See everything
wazapin channels list --all
```

## Error handling

| Error | What to do |
|-------|-----------|
| `"code":"unauthorized"` | Run `wazapin login` to re-authenticate |
| `"code":"forbidden"` "no active organization" | Run `wazapin config org <slug>` |
| `"code":"not_found"` | Verify channel ID with `wazapin channels list` |
| `"⚠ No default org set"` | Run `wazapin config org <slug>` or use `--org` |

## Related skills
- `wazapin-messaging` — send messages, templates, media
- `wazapin-debug` — health checks, delivery status, webhook inspection
