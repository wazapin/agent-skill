# Message Types Reference

## Text message
```json
{"channel_id":"wzp_xxx","to":"+628123","type":"text","content":{"text":"Hello"}}
```

## Template message
```json
{"channel_id":"wzp_xxx","to":"+628123","type":"template","content":{"name":"order_update","language":{"code":"en_US"}}}
```

## Media message
```json
{"channel_id":"wzp_xxx","to":"+628123","type":"image","content":{"media_id":"media_xxx","caption":"Check this out"}}
```

## Status flow
```
queued → sending → sent → delivered → read
                    ↓
                   failed (error + error_code populated)
```

## Message fields
| Field | Type | Description |
|-------|------|-------------|
| id | string | Message UUID |
| status | string | queued, sending, sent, delivered, read, failed |
| direction | string | inbound, outbound |
| type | string | text, template, image, video, audio, document |
| to_phone | string | Recipient (E.164 @c.us format) |
| sender_phone | string | Sender phone |
| conversation_id | string | Conversation thread ID |
| created_at | ISO 8601 | Creation timestamp |
| sent_at | ISO 8601 | When sent to provider |
| delivered_at | ISO 8601 | When delivered to recipient |
| read_at | ISO 8601 | When read by recipient |
| error | string | Error message if failed |
| retry_count | int | Number of retries attempted |
| max_retries | int | Max retry attempts (default: 3) |

## Exit codes
| Code | Meaning |
|------|---------|
| 0 | Success |
| 1 | Generic error |
| 2 | Usage error (bad flags) |
| 3 | Not found |
| 4 | Permission denied |
| 5 | Conflict |
