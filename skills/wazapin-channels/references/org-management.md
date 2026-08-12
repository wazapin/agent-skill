# Org Management Reference

## Resolution priority (highest to lowest)
1. `--org <slug>` flag
2. `.wazapin` project config file (per-directory)
3. `~/.wazapin/credentials.json` default org
4. First org alphabetically (fallback)

## Token structure
OAuth token stores ALL granted org_ids (comma-separated in Redis).
Middleware splits by comma and uses:
- First org as default (when no `--org` flag)
- `X-Organization-Id` header to override per-command

## Commands
```bash
wazapin orgs                    # List all orgs
wazapin config org <slug>      # Set default
wazapin config org             # Show current default
wazapin channels list --org X  # Override per command
wazapin channels list --all    # Fan-out all orgs
```

## .wazapin project config
```
# .wazapin file in project root
org=obayito
channel=wzp_wu4ld64c
output=json
```

## Profile switching (planned)
```bash
wazapin profile save client-a    # Save current config as profile
wazapin profile use client-a     # Switch to profile
wazapin profile list             # List profiles
```
