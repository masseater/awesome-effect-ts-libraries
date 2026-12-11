---
description: Read when the task is running jobs, workflows and actors.
---

# Running jobs, workflows and actors

Run background jobs, durable workflows that survive restarts, cron jobs or sharded actors.

- `effect/workflow`: Workflow, Activity, DurableClock, DurableDeferred, DurableQueue, WorkflowEngine. Durable workflows whose steps are replayed after a crash. Use for long-running processes that must resume where they stopped.
- `effect/cluster`: Entity, Sharding, ClusterCron, Singleton, ClusterWorkflowEngine, SqlMessageStorage. Sharded entities (actors), singletons and cron across a cluster, with messages stored in SQL. Use when work is spread over several machines.
- `effect-mq` (effect `^4.0.4`): Background jobs with Schema definitions, a worker runtime and a PostgreSQL store. Use for a job queue on PostgreSQL without running a cluster.
- `@wmaurer/effect-sql-pg-boss` (effect `^4.0.6`): Sends and works pg-boss jobs inside @effect/sql-pg transactions. Use when pg-boss is already the job queue.
- `effect-inngest` (effect `^4.0.0`): Inngest functions whose steps are Effects. Use when Inngest runs the workflows.
- `effect-hatchet` (effect `^4.0.0`): Hatchet bindings with an in-memory implementation for tests. Use when Hatchet runs the workflows.
- `@t0ster/restate-effect` (effect `^4.1.0`): Restate services whose handlers are Effects with typed errors across calls. Use when Restate runs the workflows.
- `effect-workflow-lambda` (effect `^4.0.0`): A WorkflowEngine on AWS Lambda and SQS. Use to run effect/workflow on AWS Lambda.
- `effect-encore` (effect `>=4.1.0 <5`): Declarative actors and durable workflows on top of effect/cluster. Use when effect/cluster entities feel too low level.
- `effect-cqrs` (effect `^4.0.6`): CQRS and event sourcing with aggregates, commands and SQL event stores. Use for event-sourced aggregates.
