# 数据库ER图与SQL迁移风险检查 · SchemaDock (`dsh-schemadock`)

在 DeepSeek Harness 右侧栏把 SQL、Prisma、Drizzle 表结构画成数据库ER图，上线前检查 SQL 迁移风险，在本机 SQL 沙箱里试跑再回滚，并生成测试数据。

- **数据库ER图**：直接读 `pg_dump` 导出文件、整个迁移目录、`schema.prisma` 和 Drizzle 代码。点一张表看它的外键关系，可搜表名列名，可复制成 Mermaid 或存成 SVG
- **SQL迁移风险检查**：0–100 分，14 类风险，按 PostgreSQL、MySQL、SQLite 各自的规则判断（删列、改名、锁表、重写整张表、外键缺索引、没有 `WHERE` 的 `UPDATE` 等），每处都给更安全的 SQL
- **SQL沙箱**：在内存 SQLite 库里真的执行，列出改动的行、外键级联和查询计划，然后全部回滚
- **测试数据**：按外键顺序生成 `INSERT`，满足枚举、`CHECK`、长度和唯一约束

- 100% 本机执行，基于 Node.js 内置 `node:sqlite`，零云端外传与零原生编译依赖
- 免费、无需登录：看表结构、ER 图、迁移风险审计不限次，SQL 试跑和造数据合计 3 份不同内容；更多需要 Pro：国内 ¥19.9 终身买断，海外 $5 终身买断（7 天无理由全额退款）

官网：https://zhiyuanv.com/schemadock.html

点右侧栏的“+”，再点 **SchemaDock** 卡片，不用先打开文件就能进来。
