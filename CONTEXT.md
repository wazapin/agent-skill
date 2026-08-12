# Wazapin CLI — Agent Context

## Critical Rules for AI Agents

- **ALWAYS** use `--output json` when invoking programmatically (auto-detected when piped)
- **ALWAYS** use `--fields` on list commands to minimize token consumption
- **ALWAYS** use `--dry-run` before mutation commands (`messages send`, `config org`)
- **NEVER** pass unvalidated strings as channel IDs — use `wazapin channels list` first
- **PREFER** `--org <slug>` over relying on default org
- **NEVER** publish/delete/send unless the user explicitly asked
- **USE** `wazapin doctor` as the first command to check auth + connectivity
- **USE** `wazapin describe <command>` to discover params before calling a command
- **USE** `wazapin schema` for full command tree (no auth needed)

## Output Contract

- **TTY**: colored tables, interactive prompts (@clack/prompts)
- **Piped/JSON**: `{ ok, data, error?, meta?, next_actions? }` envelope
- **NDJSON**: one record per line, truncation hint on stderr
- **Errors**: `{ ok: false, error: { code, message, fix?, exit_code } }`
- **Exit codes**: 0=ok, 1=error, 2=usage, 3=not_found, 4=permission, 5=conflict

## Auth

- `wazapin login` → OAuth device flow (browser consent with org picker)
- `WAZAPIN_API_KEY=wzp_xxx` → CI mode (no browser)
- Token stored in `~/.wazapin/credentials.json` (perms 0600)
- Multi-org: token grants access to all user's orgs
- `--org <slug>` switches org per command
- `wazapin config org <slug>` sets default org

## Common Workflows

### Send a message
```bash
wazapin doctor                          # check auth
wazapin orgs                            # list orgs
wazapin channels list --org ujang       # find channel
wazapin messages send --dry-run --channel wzp_xxx --to +628123 --text "Hello"
wazapin messages send --channel wzp_xxx --to +628123 --text "Hello"
```

### List all channels across all orgs
```bash
wazapin channels list --all --fields id,name,phone_number,status
```

### Discover CLI capabilities
```bash
wazapin schema                          # full command tree
wazapin describe "messages send"       # params + types + example
wazapin --help-agent                    # token-optimized JSON for agents
wazapin changelog                       # version history
```
