---
description: Read when the task is caching, rate limiting and key-value storage.
---

# Caching, rate limiting and key-value storage

Cache results, persist queues, limit request rates, break circuits or store keys and values.

- `effect`: Cache, ScopedCache, RcMap, Pool, Semaphore, RcRef, LayerMap, PartitionedSemaphore, TxReentrantLock. In-memory caches, reference-counted resources, layers cached by key, pools, semaphores and read-write locks. Use for caching, locking and limiting concurrency inside one process.
- `effect/persistence`: KeyValueStore, PersistedCache, PersistedQueue, RateLimiter, CircuitBreaker, Redis, Persistence, Persistable. Key-value stores, caches and queues that survive restarts, a distributed rate limiter, a circuit breaker and a Redis backend. Use when the state must outlive the process or be shared between processes.
- `@effect-kit/redis`: A Redis client written in Effect that speaks RESP over platform sockets and Upstash over HTTP, with typed commands, Pub/Sub, transactions and streams. Use to call Redis commands directly from Effect without the redis or ioredis package; effect/persistence/Redis only carries the commands the persistence modules send through a client you provide.
