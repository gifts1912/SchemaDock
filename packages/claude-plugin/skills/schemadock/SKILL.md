---
name: schemadock
description: Design and review database schemas, ER diagrams, migration safety checks (0-100 risk scoring + expand-and-contract plans), transactional SQLite savepoint dry-runs, and FK-topological synthetic seed data.
---

# ER Diagram & SQL Migration Risk · SchemaDock

SchemaDock guides AI coding agents to inspect database schemas systematically, catch destructive migrations before they hit production, and verify candidate SQL/DML safely inside rolled-back savepoints.

## 1. Schema Inspection & ER Topology

- Parse SQL DDL (`.sql`), Prisma (`schema.prisma`), and Drizzle ORM (`.ts`) models into tables, normalized column types, primary keys, foreign-key references, and indexes.
- Render clear ER relationships (`N:1`, `1:1`) and highlight missing foreign-key indexes before writing queries.

## 2. Migration Risk Checks

First find out which database the migration runs on: the same statement can be instant in one and lock the table in another. Then check it against these patterns and propose a staged change instead of a one-shot one:

1. `DROP_TABLE`, `DROP_SCHEMA`: Rename to `<table>_deprecated`, archive a snapshot, drop in a later release.
2. `DROP_COLUMN`: Stop app reads/writes first and remove the column in a later deploy.
3. `RENAME_TABLE`, `RENAME_COLUMN`: Running app versions still use the old name. Add the new one, write both, switch reads, then drop the old one.
4. `TYPE_NARROWING`: Add a shadow column (`<col>_v2`), dual-write, backfill, validate, and swap.
5. `NOT_NULL_WITHOUT_DEFAULT`: Add a nullable column first, backfill in batches, validate `CHECK (col IS NOT NULL)`, then enforce `NOT NULL`.
6. `UNBOUNDED_UPDATE_DELETE`: Require an explicit indexed `WHERE` predicate and dry-run it first.
7. `TABLE_REWRITE`: A volatile default or an incompatible type change rewrites every row under a lock.
8. `CONSTRAINT_LOCKS_TABLE` (PostgreSQL): Add foreign keys and checks as `NOT VALID`, then `VALIDATE CONSTRAINT` separately.
9. `INDEX_WITHOUT_CONCURRENTLY`, `CONCURRENTLY_IN_TRANSACTION` (PostgreSQL): Build indexes on existing tables with `CONCURRENTLY`, outside a transaction.
10. `UNINDEXED_FOREIGN_KEY` (PostgreSQL, SQLite): Add `CREATE INDEX idx_<table>_<col> ON <table> (<col>)`; MySQL creates it by itself.

## 3. Transactional Dry-Run & Seed Discipline

- Wrap candidate DML/DDL tests in `SAVEPOINT schemadock_dryrun ... ROLLBACK TO schemadock_dryrun`.
- Inspect `EXPLAIN QUERY PLAN` output for `SCAN` full-table warnings vs `SEARCH USING INDEX`.
- Seed parent tables before child tables following foreign-key topological order.

## Documentation & Local Studio

Full documentation, interactive ER Diagram Studio, and local savepoint sandbox guides: https://zhiyuanv.com/schemadock.html and https://github.com/gifts1912/SchemaDock.
