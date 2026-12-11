---
description: Read when the task is streams, concurrency and scheduling.
---

# Streams, concurrency and scheduling

Process streams, run work concurrently, retry, schedule and coordinate fibers.

- `effect`: Stream, Sink, Channel, Queue, PubSub, Schedule, Cron, FiberSet, FiberMap, Deferred, Latch. Streams, queues, publish and subscribe, retries and schedules, cron expressions and fiber collections. Use instead of RxJS, p-limit, p-retry or node-cron.
- `effect/workers`: Worker, WorkerRunner, SharedMemory. Runs Effects in web workers and worker threads. Use to move CPU-bound work off the main thread.
- `effect/socket`: Socket, SocketServer. WebSocket and TCP sockets as Effects and streams. Use for raw socket connections.
- `effect/net`: Host, NetAddress, IpNetwork, IpInterface, Dns, AddressResolver. IP addresses, CIDR ranges, host names and DNS lookups as values and services. Use instead of ipaddr.js, ip-address or node:dns.
