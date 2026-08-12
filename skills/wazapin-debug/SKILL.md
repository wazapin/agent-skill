---
name: wazapin-debug
description: "Debug WhatsApp delivery issues, inspect webhook events, run health checks, and troubleshoot Wazapin CLI/API problems. Covers doctor health check, message delivery status, webhook inspection, local webhook listener, API error diagnosis, and log analysis. Use when the user reports delivery failures, webhook issues, auth errors, or asks to debug WhatsApp messaging."
license: MIT
compatibility: Requires wazapin CLI on PATH. `wazapin doctor` works without auth.
metadata:
  author: wazapin
  version: "0.1.0"
---

# Wazapin Debug

Health checks, delivery debugging, webhook inspection, error diagnosis.

## Critical Rules
- ALWAYS start with `wazapin doctor` before debugging
- NEVER modify data during debugging (use `--dry-run` if mutations needed)
- ALWAYS use `--output json` for structured error analysis
- Check exit codes: 0=ok, 1=error, 2=usage, 3=not_found, 4=permission, 5=conflict

## 1. Health check (works without auth)

```bash
wazapin doctor --output json
```

Response:
```json
{
  "ok": true,
  "data": {
    "auth": {"status":"valid","method":"Bearer","expires_in_minutes":59,"default_org":"ujang"},
    "api": {"status":"reachable","http_status":200,"latency_ms":45},
    "mcp": {"status":"available"},
    "cli": {"version":"0.1.0","node":"v24.18.0"},
    "warnings": []
  }
}
```

If `auth.status: "missing"` — run `wazapin login`
If `auth.status: "expired"` — run `wazapin login`
If `api.status: "unreachable"` — check network or API downtime
If `warnings` array has items — each is a specific issue to fix

## 2. Debug message delivery

### Step 1: Find the message
```bash
wazapin messages list --channel <id> --limit 50 --fields id,status,type,created_at --output json
```

### Step 2: Check message status
```bash
wazapin channels get <id> --org <slug> --output json
```

Status flow:
```
queued → sending → sent → delivered → read
         ↓
         failed (check error field)
```

### Step 3: Check channel health
```bash
wazapin channels get <channel_id> --org <slug> --output json
```

Look for:
- `health_state: "healthy"` — channel is fine
- `health_state: "auth_required"` — WhatsApp session expired, rescan QR
- `health_state: "setup_required"` — channel not fully set up
- `last_error` — error message if channel has issues

### Step 4: Verify org scope
```bash
wazapin orgs --output json
```
Make sure the channel belongs to the org you're using. Use `--org <slug>` to switch.

## 3. Webhook debugging

### List existing webhooks
```bash
wazapin webhooks list --org <slug> --output json
```

### Listen locally for webhook events
```bash
wazapin webhooks listen --port 9099 --output stream-json
```

This starts a local HTTP server. Events appear as NDJSON:
```json
{"type":"log","level":"info","msg":"Listening on http://localhost:9099"}
{"method":"POST","path":"/webhook","timestamp":"2026-08-11T...","body":{"event":"message.received","data":{...}}}
```

### Forward to local dev server
```bash
wazapin webhooks listen --port 9099 --forward-to http://localhost:3000/webhooks
```

### Test webhook delivery
Use `wazapin request post` to simulate events:
```bash
wazapin request post /v1/settings/developer/webhooks/test --body '{"event":"message.received"}' --org <slug> --output json
```

## 4. Auth error diagnosis

### "missing auth token"
```bash
wazapin login --output json
```

### "session expired or invalid"
Token expired in Redis (1-hour TTL). Re-login:
```bash
wazapin login
```

### "no active organization" / "forbidden"
```bash
wazapin orgs --output json           # List available orgs
wazapin config org <slug>            # Set default
wazapin channels list --org <slug>   # Verify access
```

### "invalid organization id"
Token has comma-separated org_ids. The middleware uses the first one. Use `--org <slug>` to switch.

## 5. CLI introspection

### Discover available commands
```bash
wazapin schema --output json         # Full command tree
wazapin help-agent                   # Token-optimized (for agents)
wazapin describe "messages send"    # Params + types + example
```

### Check version
```bash
wazapin --version
wazapin changelog --output json
```

### Raw API access (escape hatch)
```bash
wazapin request get /v1/channels --org <slug> --output json
wazapin request post /v1/messages --body '{"channel_id":"wzp_xxx","to":"+62...","type":"text","content":{"text":"test"}}' --org <slug> --output json
```

## 6. Common error patterns

| Symptom | Likely cause | Fix |
|---------|-------------|-----|
| `{"ok":false,"error":{"code":"unauthorized"}}` | Token expired/missing | `wazapin login` |
| `{"ok":false,"error":{"code":"forbidden","message":"no active organization"}}` | No default org set | `wazapin config org <slug>` |
| `{"ok":false,"error":{"code":"not_found"}}` | Wrong channel/message ID | `wazapin channels list` |
| `{"ok":false,"error":{"code":"usage"}}` | Missing required flags | Check `wazapin describe <cmd>` |
| `{"truncated":true}` | List has more results | Add `--limit 100` or `--offset 20` |
| Message stuck in `queued` | Channel disconnected | `wazapin channels get <id>` check health_state |
| Webhook not firing | Webhook not configured | `wazapin webhooks list` + `wazapin webhooks listen` |

## 7. Diagnostic workflow

```
1. wazapin doctor           → auth ok? API reachable? warnings?
2. wazapin status           → token type, expiry, default org
3. wazapin orgs             → list all orgs
4. wazapin channels list    → find the channel
5. wazapin channels get <id> → check health_state, last_error
6. wazapin messages list    → check message status
7. wazapin webhooks listen  → catch live events
8. wazapin request get/post → raw API for edge cases
```

## Related skills
- `wazapin-messaging` — send messages, templates, media
- `wazapin-channels` — channel management, org switching
