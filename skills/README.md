# Wazapin Agent Skills

Agent skills for [Wazapin CLI](https://github.com/wazapin/wazapin).

## Skills

| Skill | Description |
|-------|-------------|
| `wazapin-messaging` | Send text/template/media messages, list messages, manage templates, bulk sending |
| `wazapin-channels` | List/get channels, manage organizations, multi-org switching |
| `wazapin-debug` | Health checks, delivery debugging, webhook inspection, error diagnosis |

## Usage

```bash
npx skills add wazapin/wazapin-skills
```

Or use the CLI directly:
```bash
wazapin doctor
wazapin channels list
wazapin messages send --dry-run ...
```

## Requirements

- [wazapin CLI](https://github.com/wazapin/wazapin) installed on PATH
- `wazapin doctor` returns healthy
- Authenticated via `wazapin login` or `WAZAPIN_API_KEY`

## Design principles

1. **CLI-first** — all instructions use the `wazapin` CLI, not raw API scripts
2. **Safety first** — `--dry-run` before every mutation, mandatory for sending
3. **Token-efficient** — `--fields` and `--output json` on every command
4. **Multi-org aware** — `--org` flag, `--all` fan-out, `.wazapin` project config
5. **Progressive disclosure** — SKILL.md under 500 lines, references/ loaded on demand
6. **Agent-ready output** — `{ ok, data, error, meta, next_actions }` envelope
7. **Error recovery** — each error code has a fix, each skill has error handling section
