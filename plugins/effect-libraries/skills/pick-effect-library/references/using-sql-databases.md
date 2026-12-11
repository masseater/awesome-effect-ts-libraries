---
description: Read when the task is using SQL databases.
---

# Using SQL databases

Query and migrate a SQL database with typed rows, transactions and batched requests.

- `effect/sql`: SqlClient, SqlSchema, SqlResolver, SqlModel, Migrator, MigratorFileSystem. The SQL client interface, tagged-template statements, Schema-typed queries, request batching and migrations. Use as the only SQL layer; pick one of the drivers below for the database.
- `@effect/sql-pg`: PostgreSQL driver for SqlClient that speaks the protocol itself, without pg. Use for PostgreSQL.
- `@effect/sql-pglite`: PGlite driver, PostgreSQL in WebAssembly. Use for PostgreSQL in the browser or in tests without a server.
- `@effect/sql-sqlite-node`: SQLite driver for SqlClient on Node.js's built-in node:sqlite. Use for SQLite on Node.js.
- `@effect/sql-sqlite-bun`: SQLite driver for bun:sqlite. Use for SQLite on Bun.
- `@effect/sql-sqlite-wasm`: SQLite in WebAssembly for the browser. Use for SQLite in the browser.
- `@effect/sql-sqlite-react-native`: SQLite driver for React Native. Use for SQLite in a React Native app.
- `@effect/sql-sqlite-do`: SQLite storage of Cloudflare Durable Objects. Use inside a Durable Object.
- `@effect/sql-d1`: Cloudflare D1 driver. Use for D1.
- `@effect/sql-libsql`: libSQL and Turso driver. Use for libSQL or Turso.
- `@effect/sql-mysql2`: MySQL driver on mysql2. Use for MySQL or MariaDB.
- `@effect/sql-mssql`: Microsoft SQL Server driver. Use for SQL Server.
- `@effect/sql-clickhouse`: ClickHouse driver. Use for ClickHouse.
- `effect-qb`: A typed query builder that renders per dialect and runs through SqlClient. Use when queries are built dynamically and tagged templates get hard to type.
