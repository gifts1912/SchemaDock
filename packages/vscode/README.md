# ER Diagram & SQL Migration Risk · SchemaDock

**ER diagram & SQL migration risk: draw a database ER diagram from SQL, Prisma or Drizzle schemas, score migrations 0-100 for dropped columns, table locks and missing FK indexes, dry-run SQL in a SQL sandbox, make seed data. 100% local.**

SchemaDock keeps database inspection, migration auditing, and SQL testing 100% on your machine using Node.js built-in `node:sqlite` — no cloud uploads, no external database credentials, and no native C++ addons.

## Features

- **Interactive ER Diagram**: Parses SQLite/PostgreSQL/MySQL `.sql`, Prisma `schema.prisma`, and Drizzle ORM `.ts` into tables, columns, PK/FK constraints, indexes, and SVG relation edges.
- **Migration Risk Shield (`0..100`)**: Flags `DROP_TABLE`, `DROP_COLUMN`, `TYPE_NARROWING`, `NOT_NULL_WITHOUT_DEFAULT`, `UNINDEXED_FOREIGN_KEY`, and `UNBOUNDED_UPDATE_DELETE` with expand-and-contract SQL plans.
- **Savepoint Dry-Run Sandbox**: Executes candidate SQL/DML inside `SAVEPOINT schemadock_dryrun ... ROLLBACK`, returning `affectedRows`, before/after row diffs, and `EXPLAIN QUERY PLAN` full-scan warnings.
- **FK-Topological Seed Generator**: Deterministic parent-first `INSERT` SQL and JSON rows (`zh` / `en`).

## Commands

- **SchemaDock: Open ER Diagram & SQL Guard Studio** (`schemadock.openStudio`)
- **SchemaDock: Audit Active Migration SQL** (`schemadock.auditActiveFile`)
- **SchemaDock: Rate 5 Stars ⭐** (`schemadock.rateExtension`)

## Privacy & Pricing

- 100% local schema parsing and `node:sqlite` execution; schemas and queries never leave your computer.
- Free without sign-in: unlimited schema inspection, ER diagrams and migration audits, plus SQL dry-runs and seed data for 3 different pieces of SQL or schemas. More dry-runs and seed data need Pro, a one-time purchase: ¥19.9 lifetime in mainland China (WeChat Pay) or $5 lifetime elsewhere (card), both with a 7-day full refund.
- Documentation: https://zhiyuanv.com/schemadock.html · Privacy Policy: https://zhiyuanv.com/software.html#schemadock-privacy
