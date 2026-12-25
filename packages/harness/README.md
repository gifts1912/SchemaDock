# ER Diagram & SQL Migration Risk · SchemaDock (`dsh-schemadock`)

Draw a database ER diagram from SQL, Prisma or Drizzle schemas, check a SQL migration for risks before you run it, try SQL in a local sandbox that always rolls back, and generate test data, all in the DeepSeek Harness side panel.

- **ER diagram**: reads `pg_dump` files, whole migration folders, `schema.prisma` and Drizzle code. Click a table to see its foreign keys, search tables and columns, copy as Mermaid or save as SVG
- **Migration risk check**: 0–100 score and 14 checks for PostgreSQL, MySQL and SQLite (dropped or renamed columns, table locks, table rewrites, missing foreign-key indexes, `UPDATE` without `WHERE`), each with safer SQL
- **SQL sandbox**: runs your SQL on an in-memory SQLite database, shows changed rows, cascades and the query plan, then rolls back
- **Test data**: `INSERT` statements in foreign-key order that respect enums, `CHECK`, lengths and unique columns

- 100% local execution via Node.js built-in `node:sqlite` (zero cloud calls, zero native C++ addons)
- Free without sign-in: unlimited schema inspection, ER diagrams and migration audits, plus SQL dry-runs and seed data for 3 different pieces of SQL or schemas. More dry-runs and seed data need Pro: ¥19.9 lifetime (7-day full refund) in mainland China or $5 lifetime (7-day full refund) elsewhere

Homepage: https://zhiyuanv.com/schemadock.html

To open it without a file, click “+” in the right sidebar and pick the **SchemaDock** card.
