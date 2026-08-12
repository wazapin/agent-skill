# Templates Guide

## List templates
```bash
wazapin templates list --org <slug> --fields name,language,status,category --output json
```

## Template categories
- **MARKETING** — promotional messages (requires opt-in)
- **UTILITY** — transactional messages (order updates, alerts)
- **AUTHENTICATION** — OTP/login messages

## Template statuses
- **APPROVED** — ready to use
- **PENDING** — under review by Meta
- **REJECTED** — review failed, check reason

## Send template
```bash
wazapin messages send --org <slug> --channel <id> --to "<phone>" --template <name> --language en_US --output json
```

## Language codes
Common codes: `en_US`, `en_GB`, `id_ID`, `es_ES`, `pt_BR`, `fr_FR`, `de_DE`

## Template parameters
Templates with variables use `{{1}}`, `{{2}}` placeholders.
Pass values in the send payload:
```json
{"type":"template","content":{"name":"order_update","language":{"code":"en_US"},"components":[{"type":"body","parameters":[{"type":"text","text":"Order #1234"}]}]}}
```
