# Syncing data between devices

Keep an append-only log of events in sync between clients and a server, encrypted or not.

A package marked pre-release has a pre-release as its latest version on npm. One marked behind effect depends on an `effect` range that leaves out the latest stable Effect 4 release, so installing it holds `effect` back.

- **`effect/eventlog`** [`EventLog`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/eventlog/EventLog.ts), [`EventGroup`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/eventlog/EventGroup.ts), [`EventJournal`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/eventlog/EventJournal.ts), [`EventLogRemote`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/eventlog/EventLogRemote.ts), [`EventLogServer`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/eventlog/EventLogServer.ts), [`SqlEventJournal`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/eventlog/SqlEventJournal.ts) - An event log replicated between clients and a server, with optional end-to-end encryption. Use for local-first apps.
- [`@yielded/sync`](https://www.npmjs.com/package/@yielded/sync) (pre-release) - Shared state with typed actions and live updates, with server and client runtimes, browser persistence and Cloudflare hosting in sibling packages. Use when clients share live state that a server owns, instead of replicating an event log with effect/eventlog.
