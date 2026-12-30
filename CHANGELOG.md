# Changelog

## 0.1.25 — 2026-12-30

改进推荐反馈统计，区分卡片展示位置与实际可见时长，并遵循推荐偏好设置。

Improve recommendation feedback measurement, including which suggestions were visible and for how long. Respect the selected recommendation preference.

## 0.1.23 — 2026-12-30

按当前工作场景推荐相关工具，支持服务端更新推荐内容。菜单卡片实际可见后才记录曝光，独立于任务提示的展示频率。

Improve related tool suggestions with workflow context and remotely managed recommendations. Keep menu impressions separate from task prompts.

## 0.1.22 (2026-12-30)

- Show the product catalog once in the paid account panel. Keep the product website available before purchase and refresh the offer when the purchase dialog opens.

## 0.1.21 (2026-12-28)

- Fixed WeChat Pay QR codes getting cut off in short sidebars. A checkout view is counted only after the code loads and is visible.

## 0.1.20 (2026-12-26)

- Billing & Account UI: Remove legacy 7-day refund copy and in-plugin refund button across web panels, paywall banners, and skill guides.

## 0.1.19 (2026-12-25)

- DeepSeek Harness: the sign-in and sync page is now opened by the plugin's own local program. No visible change.

## 0.1.18 (2026-12-25)

- DeepSeek Harness: the "+" page in the right sidebar now has a card for this plugin that says what it does; a click opens the plugin.
- DeepSeek Harness: when a session moves into a Git worktree, the plugin follows it there.
- DeepSeek Harness: introductions from several Yunfan plugins now share one card that leaves by itself and shows in at most two starts, instead of a strip per plugin.
- Pro purchases made on the website can be synced into the plugin with one click, and members are counted correctly.

## 0.1.17 (2026-12-23)

- Fixed: when an AI agent ran this tool from a conversation, the anonymous usage count was not sent. Nothing is sent from Claude, as before.

## 0.1.16 (2026-12-23)

- Recommendations of our other tools look the same everywhere: one card with an icon, a title and a line of text. A click anywhere on the card opens the product's page.
- If signing in cannot be finished after the code was accepted, the message now says to ask for a new code instead of blaming the mail service.
- NoteHandoff is described as a notes app for everyone, not only developers.

## 0.1.15 (2026-12-22)

- The Pro window is shorter: it no longer links to the page of the plugin you already have.
- New users see one recommendation of NoteHandoff, our free AI notes app, the first time they open the panel. It appears once per computer, and "don't recommend this" turns it off.
- Recommendations of NoteHandoff share one card design.

## 0.1.14 (2026-12-22)

- Signing in to Pro now works where the home folder cannot be written, such as inside a sandboxed agent. The sign-in is kept in a temporary folder or in memory instead, and the panel says that you may need to sign in again later.

## 0.1.13 (2026-12-22)

- Fixed: the link that switches the payment window between WeChat Pay and a bank card did nothing.
- Easier to read: stronger contrast for the example strip and the payment status, and the price note always matches the amount charged.

## 0.1.12 (2026-12-22)

- What is free changed: inspecting schemas, ER diagrams and migration audits are free without a limit. SQL dry-runs and seed data are free for 3 different pieces in total, however often you edit and repeat them; more need Pro.
- The upgrade window says what is free and what the step needs.
- The payment window can switch between WeChat Pay and a bank card.

## 0.1.11 (2026-12-21)

- On a slow or dead network the page no longer waits for the account answer: its buttons work at once, instead of after up to 8 seconds.
- ER diagram: `pg_dump` files keep their primary and foreign keys, a migrations folder is replayed in order so dropped and renamed columns are right, and Drizzle tables spread over several files and Prisma many-to-many relations are drawn. Every column is shown. Click a table to highlight its foreign keys, search tables and columns, zoom, copy as Mermaid or save as SVG.
- Migration check: 14 kinds of risk instead of 7 (new: renames, table rewrites, constraints that lock the table, `CONCURRENTLY` inside a transaction, dropped schemas). The rules differ for PostgreSQL, MySQL and SQLite, and you can choose the database. PostgreSQL syntax is checked with PostgreSQL's own parser, so valid statements are no longer called broken. Each finding shows its line, and in Chinese when the panel is Chinese.
- Dry-run: PostgreSQL and MySQL schemas that used to fail now run. Rows changed by foreign-key cascades are listed, errors say which statement failed and why, and anything translated for SQLite is noted.
- Fixed: the SQL sandbox refused to run when DeepSeek Harness itself ran on Node 22. It now works there, with a stricter filter that blocks any SQL that could reach files on disk.
- Test data respects enums, `CHECK` ranges, lengths, unique columns and composite keys, and is quoted for your database.
- Panel: each button sits next to the box it uses, results scroll into view, buttons show when they are working, and drawing, checking and dry-running the same project count as one free use.
- Command line: `--repo`, `--dialect`, `--locale` for `audit` and `dryrun`; `inspect --format mermaid`.

## 0.1.10 (2026-12-21)

- Recommendations: the panel offers other Yunfan tools at the same three moments as every Yunfan plugin: right after a task finishes, after a result has been on screen for a few seconds, and in the account panel's "More tools" list. One card at a time, dismissable with one click, never while you are typing or while a problem needs your attention.
- The card's slot now docks to the bottom of the window so a counted recommendation was really on screen.

## 0.1.9 (2026-12-21)

- VS Code: the card payment page opens beside the panel instead of over it, so paying no longer hides the panel (with two or more editor groups open it takes a tab as before).
- Narrow panels: the refund confirmation and error messages are no longer cut off.

## 0.1.8 (2026-12-20)

- Buying by card (outside mainland China): the card form starts loading as soon as the Pro window or the account panel appears, comes back into the panel by itself when it was slow to load, and is drawn dark in a dark panel.
- VS Code: the card payment page opens in the editor's own browser tab (VS Code 1.109 or later) instead of sending you to the system browser.
- An account that already has Pro is no longer handed an unpaid order.

## 0.1.7 (2026-12-17)

- Fixed: in VS Code, links in the panel (the website, buying, other tools) did nothing. They now open in your browser after VS Code asks once.

## 0.1.6 (2026-12-17)

- Fixed: the SchemaDock panel did not open in newer DeepSeek Harness versions (0.3.0 and its previews).
- Inside Claude, SchemaDock no longer sends any usage counts.

## 0.1.5 (2026-12-17)

- Update public repository and issue tracker links to `https://github.com/gifts1912`.

- Free for your first 5 schemas, without sign-in. Inspecting, auditing, dry-running and seeding the same schema or project within two hours are one use; the built-in example never counts.
- Buying shows the WeChat Pay code at once, also inside Claude and Antigravity. Pro unlocks on payment; linking an email comes afterwards.

## 0.1.4 (2026-12-15)

- Domestic edition detection now selects Domestic (¥3.9 / month, WeChat Pay) whenever Chinese appears anywhere in the OS preferred language list (macOS `AppleLanguages`, Windows `User Profile\Languages` / `LocaleName`, Linux `LANGUAGE`), even when not the primary language, with `navigator.languages` fallback in client scripts.
- Replaced the paywall and account panel bundle link with NoteRecall cross-promotion (`https://www.zhiyuanv.com/noterecall.html`).

## 0.1.3 (2026-12-14)
- Pro is now a subscription: ¥3.9 / month in mainland China or $19.9 / year elsewhere, with a 7-day free trial for new subscribers (nothing is charged until day 7). The trial without an account is gone, and one-time purchase is no longer sold; earlier one-time purchases remain valid forever.
- Without Pro, commands answer `proRequired` and say how to subscribe (they used to say the trial had ended).

## 0.1.2 (2026-12-12)

- The first paid command says the trial has started. Broken SQL scores as dangerous, and a statement that is not a table scan is not flagged as one.

## 0.1.1 (2026-12-11)

- New store title "ER Diagram & SQL Migration Risk · SchemaDock", with a description and search keywords picked by what people type in each store.
- Refreshed demo GIFs and social preview.
- The dry-run sandbox can no longer write to your real database: attached databases and transaction control are refused.

## 0.1.0 (2026-12-09)

- Initial release of **Database GUI, ER Diagram & SQL Guard · SchemaDock** across VS Code, Open VSX, Cursor, Claude Code, Codex, DeepSeek Harness (`dsh-schemadock`), Google Antigravity, and npm (`schemadock-mcp`).
- Multi-dialect schema parser for SQLite / PostgreSQL / MySQL DDL (`.sql`), Prisma (`schema.prisma`), and Drizzle ORM (`.ts`).
- Deterministic migration risk shield scoring `0..100` across 6 rules (`DROP_TABLE`, `DROP_COLUMN`, `TYPE_NARROWING`, `NOT_NULL_WITHOUT_DEFAULT`, `UNINDEXED_FOREIGN_KEY`, `UNBOUNDED_UPDATE_DELETE`) with expand-and-contract SQL plans.
- In-memory `node:sqlite` savepoint dry-run engine (`SAVEPOINT schemadock_dryrun ... ROLLBACK`) with `affectedRows`, before/after row diffs, and `EXPLAIN QUERY PLAN` scan warnings.
- FK-topological deterministic seed generator (`zh` / `en`) and interactive bilingual Studio UI.
