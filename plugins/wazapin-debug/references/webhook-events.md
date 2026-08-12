# Webhook Events Reference

## Event types
| Event | Description |
|-------|-------------|
| `message.received` | New incoming message |
| `message.delivered` | Message delivered to recipient |
| `message.read` | Message read by recipient |
| `message.sent` | Message sent to provider |
| `message.failed` | Message failed to send |
| `conversation.created` | New conversation started |
| `channel.connected` | Channel connected |
| `channel.disconnected` | Channel disconnected |

## Local listener
```bash
wazapin webhooks listen --port 9099
```

Event format (NDJSON):
```json
{"method":"POST","path":"/webhook","timestamp":"2026-08-11T12:00:00Z","body":{"event":"message.received","data":{"id":"msg_xxx","from":"+628123","text":"Hello"}}}
```

## Forward to dev server
```bash
wazapin webhooks listen --port 9099 --forward-to http://localhost:3000/webhooks
```

## Debug webhook delivery
1. `wazapin webhooks list` — verify webhook exists
2. `wazapin webhooks listen` — catch live events locally
3. `wazapin messages send` — trigger a message to fire webhook
4. Check `wazapin doctor` for API connectivity
