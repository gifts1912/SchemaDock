# 数据库ER图与SQL迁移风险检查 · SchemaDock (`dsh-schemadock`)

本地数据库 ER 图、迁移风险审计与 SQLite 事务沙箱插件：在 DeepSeek Harness 右侧栏直接解析 SQL DDL、Prisma (`schema.prisma`) 与 Drizzle ORM (`.ts`) 表结构，生成交互式 ER 关系图，执行 0–100 分迁移安全审计（附 Expand-and-Contract 修复建议）并在内置 `node:sqlite` `SAVEPOINT` 事务沙箱中零污染试跑 SQL。

- 100% 本机执行，基于 Node.js 内置 `node:sqlite`，零云端外传与零原生编译依赖
- 6 大高危迁移拦截与 `EXPLAIN QUERY PLAN` 全表扫描预警
- 前 5 次免费，无需登录；用完后 Pro 为国内 ¥19.9 终身买断，海外 $5 终身买断（7 天无理由全额退款）

官网：https://zhiyuanv.com/schemadock.html
