# Changelog

## Unreleased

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
