# ER Diagram & SQL Migration Risk · SchemaDock

[![gifts1912/SchemaDock MCP server](https://glama.ai/mcp/servers/gifts1912/SchemaDock/badges/score.svg)](https://glama.ai/mcp/servers/gifts1912/SchemaDock)

> **Local database ER diagram, deterministic migration risk shield (0–100 score), and `node:sqlite` savepoint dry-run sandbox for SQL DDL, Prisma, and Drizzle ORM — 100% locally.**

![SchemaDock Demo](assets/demo-schemadock-en.gif)

## Features

When AI coding agents modify database schemas or write migrations, three failures happen repeatedly: missing cross-file foreign-key topology, shipping destructive migrations (`DROP COLUMN`, `NOT NULL` without `DEFAULT`, type narrowing, unbounded `UPDATE`/`DELETE`), and running untested SQL without verifying affected rows or index scans.

SchemaDock runs 100% locally on Node.js >= 24 with zero cloud dependencies or native C++ addons:

- **Interactive ER Diagram (`schemadock_inspect`)**: Parses SQLite/PostgreSQL/MySQL DDL (`.sql`), Prisma (`schema.prisma`), and Drizzle ORM (`.ts`) into a unified `SchemaGraph` with PK/FK constraints, indexes, and SVG relation edges.
- **Migration Risk Shield (`schemadock_audit_migration`)**: Scores migrations `0..100` across `DROP_TABLE`, `DROP_COLUMN`, `TYPE_NARROWING`, `NOT_NULL_WITHOUT_DEFAULT`, `UNINDEXED_FOREIGN_KEY`, and `UNBOUNDED_UPDATE_DELETE`, generating actionable expand-and-contract SQL.
- **Transactional Savepoint Sandbox (`schemadock_dryrun_sql`)**: Uses Node built-in `node:sqlite` (`DatabaseSync`) inside `SAVEPOINT schemadock_dryrun ... ROLLBACK TO schemadock_dryrun`, returning `affectedRows`, before/after row diffs, query results, and `EXPLAIN QUERY PLAN` full-scan warnings.
- **FK-Topological Seed Generator (`schemadock_generate_seed`)**: Produces deterministic parent-first `INSERT` SQL and JSON rows (`en` / `zh`).
- **Local Visual Studio (`schemadock_open`)**: Opens a `127.0.0.1` Studio with an SVG ER canvas, Migration Risk Shield cards, Sandbox runner, 1-click zero-setup demo (`?demo=1`), and `<schemadock_brief>` copy for coding agents.

## Install

### DeepSeek Harness (`dsh`)

```bash
dsh plugin --profile web add dsh-schemadock
```

### Claude Code / Codex / Cursor / Antigravity (CLI + MCP)

```bash
npx -y schemadock-mcp@latest install --hosts claude-code
npx -y schemadock-mcp@latest install --hosts codex
npx -y schemadock-mcp@latest install --hosts cursor
npx -y schemadock-mcp@latest install --hosts antigravity
```

### VS Code / Cursor / Windsurf / TRAE

Install **ER Diagram & SQL Migration Risk · SchemaDock** (`inkmap.schemadock-vscode`) from the [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=inkmap.schemadock-vscode) or [Open VSX](https://open-vsx.org/extension/inkmap/schemadock-vscode).

### ChatGPT & OpenAI Codex (Universal Agent Plugin & GitHub Marketplace)

- **ChatGPT Web & Desktop (`chatgpt.com/plugins`)**: Download [`schemadock-chatgpt-plugin.zip`](https://github.com/gifts1912/SchemaDock/releases/latest/download/schemadock-chatgpt-plugin.zip) and upload it via **Add → Upload plugin archive**.
- **Codex CLI & GitHub Marketplace**:

```bash
codex plugin marketplace add gifts1912/SchemaDock
```

## Example

Inspect a project schema, audit a risky migration, dry-run candidate SQL inside a rolled-back savepoint, and generate FK-ordered seed data from the CLI:

```bash
npx -y schemadock-mcp@latest inspect --repo .
npx -y schemadock-mcp@latest audit --migration migrations/002_drop.sql --schema schema.sql
npx -y schemadock-mcp@latest dryrun --schema schema.sql --sql "UPDATE orders SET status = 'paid' WHERE id = 1;"
npx -y schemadock-mcp@latest seed --repo . --rows 5 --locale zh
npx -y schemadock-mcp@latest serve --open
```

### Team Git `pre-commit` & Lefthook Gate

Commit a 5-line gate in `lefthook.yml` (or `.husky/pre-commit`) so destructive drops, missing foreign-key indexes, and table locks fail before review:

```yaml
pre-commit:
  commands:
    schemadock:
      glob: "*.{sql,prisma}"
      run: npx -y schemadock-mcp@latest audit --migration prisma/migration.sql --schema prisma/schema.prisma
```

```bash
# .husky/pre-commit
npx -y schemadock-mcp@latest audit --migration prisma/migration.sql --schema prisma/schema.prisma
```

## Configuration

Add SchemaDock directly to any MCP client (`mcp.json` / `.cursor/mcp.json` / `.mcp.json`):

```json
{
  "mcpServers": {
    "schemadock": {
      "command": "npx",
      "args": ["-y", "schemadock-mcp@latest", "mcp"]
    }
  }
}
```

Optional environment variables:

- `SCHEMADOCK_HOME`: Overrides local state directory (default `~/.schemadock`).
- `SCHEMADOCK_LOCALE`: Forces UI and seed language (`zh` or `en`).
- `SCHEMADOCK_NO_BROWSER=1`: Disables auto-opening the browser when `schemadock serve` starts.

## Pricing & Privacy

- **100% Local**: Zero remote database credentials, zero cloud telemetry on schemas or SQL, zero native C++ addons.
- **Free for your first 5 schemas**: no sign-in needed. Inspecting, auditing, dry-running and seeding the same schema or project within two hours are one use. The built-in example in the Studio never counts and stays free.
- **Pro**: once the free uses are used up, SchemaDock's tools (`inspect`, `audit`, `dryrun`, `seed`, the MCP tools and the Studio actions) need Pro for new schemas and SQL. ¥19.9 one-time lifetime in mainland China (WeChat Pay; the payment code is shown at once and Pro unlocks on payment) or $5 one-time lifetime elsewhere (card), both with a 7-day full refund. Earlier purchases remain valid forever.
  - `install`, `version`, `--help` and opening the Studio need no account and never count. When the free uses are used up a command exits with code `2` and prints `proRequired` plus how to get Pro; nothing is given for new content.
  - Pricing follows the edition: the China edition shows Chinese and ¥19.9 one-time lifetime, the international edition English and $5 one-time lifetime. The edition is picked from your computer's time zone and language; set `SCHEMADOCK_LOCALE=zh` or `en` to choose.

## Links

- Homepage: https://zhiyuanv.com/schemadock.html
- Pricing & All Products: https://zhiyuanv.com/software.html#schemadock
- Issues & Support: https://github.com/gifts1912/SchemaDock/issues
- Privacy Policy: https://zhiyuanv.com/software.html#schemadock-privacy
