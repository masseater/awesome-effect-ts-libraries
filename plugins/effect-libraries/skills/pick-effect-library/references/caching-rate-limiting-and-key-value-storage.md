---
description: Read when the task is caching, rate limiting and key-value storage.
---

# Caching, rate limiting and key-value storage

Cache results, persist queues, limit request rates, break circuits or store keys and values.

- `effect`: Cache, ScopedCache, RcMap, Pool, Semaphore. In-memory caches, reference-counted resources, pools and semaphores. Use for caching and limiting concurrency inside one process.
- `effect/persistence`: KeyValueStore, PersistedCache, PersistedQueue, RateLimiter, CircuitBreaker, Redis. Key-value stores, caches and queues that survive restarts, a distributed rate limiter, a circuit breaker and a Redis backend. Use when the state must outlive the process or be shared between processes.
