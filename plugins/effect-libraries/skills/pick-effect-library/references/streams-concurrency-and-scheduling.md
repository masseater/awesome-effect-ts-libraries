---
description: Read when the task is streams, concurrency and scheduling.
---

# Streams, concurrency and scheduling

Process streams, run work concurrently, retry, schedule and coordinate fibers.

- `effect`: Stream, Sink, Channel, Queue, PubSub, Schedule, Cron, FiberSet, FiberMap, Deferred, Latch. Streams, queues, publish and subscribe, retries and schedules, cron expressions and fiber collections. Use instead of RxJS, p-limit, p-retry or node-cron.
- `effect`: Fiber, FiberHandle, Ref, SynchronizedRef, SubscriptionRef. Fibers that can be joined, awaited or interrupted, a handle that keeps at most one running fiber, and references for state shared between fibers, updated one at a time or published as a stream of changes. Use instead of AbortController and shared mutable variables.
- `effect`: TxRef, TxQueue, TxHashMap, TxHashSet, TxChunk, TxSemaphore, TxPubSub, TxDeferred, TxPriorityQueue, TxSubscriptionRef. Software transactional memory: references and collections whose reads and writes inside Effect.tx commit together or retry. Use when several in-memory values must change together or a fiber must wait until a condition over them holds.
- `effect/workers`: Worker, WorkerRunner, SharedMemory. Runs Effects in web workers and worker threads. Use to move CPU-bound work off the main thread.
- `effect/socket`: Socket, SocketServer, DatagramSocket. WebSocket and TCP sockets as Effects and streams. Use for raw socket connections.
- `effect/net`: Host, NetAddress, IpNetwork, IpInterface, Dns, AddressResolver. IP addresses, CIDR ranges, host names and DNS lookups as values and services. Use instead of ipaddr.js, ip-address or node:dns.
- `effect-webtransport`: WebTransport sessions, streams and datagrams as scoped services, with Socket and Rpc adapters and a WebSocket fallback. Use to talk over WebTransport, which effect/socket does not cover.
