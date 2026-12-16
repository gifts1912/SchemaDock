---
name: schemadock
description: Design and review database schemas, ER diagrams, migration safety checks (0-100 risk scoring + expand-and-contract plans), transactional SQLite savepoint dry-runs, and FK-topological synthetic seed data.
---

# ER Diagram & SQL Migration Risk · SchemaDock

SchemaDock guides AI coding agents to inspect database schemas systematically, catch destructive migrations before they hit production, and verify candidate SQL/DML safely inside rolled-back savepoints.

## 1. Schema Inspection & ER Topology

- Parse SQL DDL (`.sql`), Prisma (`schema.prisma`), and Drizzle ORM (`.ts`) models into tables, normalized column types, primary keys, foreign-key references, and indexes.
- Render clear ER relationships (`N:1`, `1:1`) and highlight missing foreign-key indexes before writing queries.

## 2. Migration Risk Shield (6 Core Rules)

Always check DDL/DML migrations against these six high-risk patterns and propose expand-and-contract steps instead of destructive one-shot changes:

1. `DROP_TABLE`: Rename to `<table>_deprecated` and archive snapshot before dropping in a delayed release.
2. `DROP_COLUMN`: Stop app reads/writes first, drop `NOT NULL`, and remove the column in a subsequent deploy.
3. `TYPE_NARROWING`: Add a shadow column (`<col>_v2`), dual-write, backfill, validate, and swap.
4. `NOT_NULL_WITHOUT_DEFAULT`: Add nullable column first, backfill in batches, validate `CHECK (col IS NOT NULL)`, then enforce `NOT NULL`.
5. `UNINDEXED_FOREIGN_KEY`: Add `CREATE INDEX idx_<table>_<col> ON <table> (<col>)` to avoid full table scans on JOINs and deletes.
6. `UNBOUNDED_UPDATE_DELETE`: Require an explicit indexed `WHERE` predicate and dry-run inside a rolled-back savepoint first.

## 3. Transactional Dry-Run & Seed Discipline

- Wrap candidate DML/DDL tests in `SAVEPOINT schemadock_dryrun ... ROLLBACK TO schemadock_dryrun`.
- Inspect `EXPLAIN QUERY PLAN` output for `SCAN` full-table warnings vs `SEARCH USING INDEX`.
- Seed parent tables before child tables following foreign-key topological order.

## Documentation & Local Studio

Full documentation, interactive ER Diagram Studio, and local savepoint sandbox guides: https://zhiyuanv.com/schemadock.html and https://github.com/gifts1912/SchemaDock.
