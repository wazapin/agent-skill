---
name: wazapin-messaging
description: "Send and manage WhatsApp messages, templates, and media via Wazapin CLI. Covers text, template, media messages, bulk sending, dry-run preview, message status, and template management. Use when the user asks to send a WhatsApp message, check message status, manage templates, or upload media."
license: MIT
compatibility: Requires wazapin CLI on PATH. Run `wazapin doctor` first.
metadata:
  author: wazapin
  version: "0.1.0"
---

# Wazapin Messaging

Send WhatsApp messages, list messages, manage templates, upload media.

## Prerequisites
```bash
wazapin doctor --output json   # Check auth + API connectivity
wazapin orgs --output json      # List orgs, note the default
wazapin channels list --org <slug> --output json  # Find channel_id
```

## Critical Rules
- ALWAYS use `--dry-run` before `wazapin messages send`
- NEVER send messages unless the user explicitly asked
- ALWAYS use `--output json` when piping or scripting
- ALWAYS use `--fields id,name,status` on list commands to save tokens
- PREFER `--org <slug>` over relying on default org
- If `--dry-run` returns `{"ok":true,"data":{"dry_run":true}}`, show preview to user before confirming

## 1. Send a text message

### Step 1: Dry-run preview (MANDATORY)
```bash
wazapin messages send --dry-run --org <slug> --channel <id> --to "<phone>" --text "<message>" --output json
```

Example response:
```json
{"ok":true,"data":{"dry_run":true,"preview":{"channel_id":"wzp_abc","to":"+628123456789","type":"text","content":{"text":"Hello"}}}}
```

### Step 2: Show user the preview
Tell the user: "Akan dikirim: [preview] ke [phone] via channel [channel_id]. Kirim?"
Wait for user confirmation before proceeding.

### Step 3: Send (only after user confirms)
```bash
wazapin messages send --org <slug> --channel <id> --to "<phone>" --text "<message>" --output json
```

Response:
```json
{"ok":true,"data":{"id":"019fee...","status":"queued","conversation_id":"019f...","to_phone":"+628123@c.us","sender_phone":"628519...","type":"text"},"meta":{"changed":true},"next_actions":["wazapin messages list --channel <id>"]}
```

- `meta.changed: true` — message was sent (not a no-op)
- `data.status: "queued"` — message is being processed
- `next_actions` — suggest next command to check status

## 2. Send a template message

### Step 1: Find templates
```bash
wazapin templates list --org <slug> --fields name,language,status --output json
```

### Step 2: Dry-run
```bash
wazapin messages send --dry-run --org <slug> --channel <id> --to "<phone>" --template <name> --language <code> --output json
```

### Step 3: Send
```bash
wazapin messages send --org <slug> --channel <id> --to "<phone>" --template <name> --language <code> --output json
```

## 3. Send a media message

### Step 1: Upload media
```bash
wazapin media upload ./image.jpg --org <slug> --output json
```

### Step 2: Send with media
```bash
wazapin messages send --dry-run --org <slug> --channel <id> --to "<phone>" --media ./image.jpg --text "Caption" --output json
```

## 4. List messages

```bash
wazapin messages list --channel <id> --limit 20 --output json
wazapin messages list --channel <id> --limit 50 --fields id,status,type,created_at --output json
```

If `meta.truncated: true` in response, use `--offset` or `--limit` to get more.

## 5. Bulk send (CSV)

### Step 1: Prepare CSV
```csv
phone,text
+628123456789,Hello from bulk
+628987654321,Hello from bulk
```

### Step 2: Dry-run
```bash
wazapin messages send --dry-run --org <slug> --channel <id> --bulk recipients.csv --output json
```

### Step 3: Send
```bash
wazapin messages send --org <slug> --channel <id> --bulk recipients.csv --output json
```

## 6. Error handling

| Error | What to do |
|-------|-----------|
| `"code":"not_found"` | Run `wazapin channels list` to verify channel ID |
| `"code":"permission"` | Use `--org <slug>` to switch to correct org |
| `"code":"usage"` | Check flags: --channel, --to, --text required |
| `"meta.changed":false` | Message was already sent (idempotent) |
| `"truncated":true` | Use `--limit` or `--offset` for more results |

## 7. Multi-org

```bash
# List all channels across all orgs
wazapin channels list --all --fields id,name,phone_number,status --output json

# Send to a channel in a specific org
wazapin messages send --org obayito --channel wzp_xxx --to "+628123" --text "Hello"
```

## Related skills
- `wazapin-channels` — channel management, org switching
- `wazapin-debug` — health checks, delivery status, webhook inspection
