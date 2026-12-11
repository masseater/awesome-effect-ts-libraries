# Syncing data between devices

Keep an append-only log of events in sync between clients and a server, encrypted or not.

- **`effect/eventlog`** [`EventLog`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/eventlog/EventLog.ts), [`EventGroup`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/eventlog/EventGroup.ts), [`EventJournal`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/eventlog/EventJournal.ts), [`EventLogRemote`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/eventlog/EventLogRemote.ts), [`EventLogServer`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/eventlog/EventLogServer.ts), [`SqlEventJournal`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/eventlog/SqlEventJournal.ts) - An event log replicated between clients and a server, with optional end-to-end encryption. Use for local-first apps.
