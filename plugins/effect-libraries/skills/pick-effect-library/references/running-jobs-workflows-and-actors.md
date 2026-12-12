---
description: Read when the task is running jobs, workflows and actors.
---

# Running jobs, workflows and actors

Run background jobs, durable workflows that survive restarts, cron jobs or sharded actors, and talk to message brokers.

- `effect/workflow`: Workflow, Activity, DurableClock, DurableDeferred, DurableQueue, WorkflowEngine, WorkflowProxy, WorkflowProxyServer. Durable workflows whose steps are replayed after a crash. Use for long-running processes that must resume where they stopped.
- `effect/cluster`: Entity, Sharding, ClusterCron, Singleton, ClusterWorkflowEngine, SqlMessageStorage, Snowflake, SingleRunner, HttpRunner, SocketRunner, EntityProxy, EntityProxyServer, EntityResource, MessageRetention. Sharded entities (actors), singletons and cron across a cluster, with messages stored in SQL. Use when work is spread over several machines.
- `effect-mq`: Background jobs with Schema definitions, a worker runtime and a PostgreSQL store. Use for a job queue on PostgreSQL without running a cluster.
- `@wmaurer/effect-sql-pg-boss`: Sends and works pg-boss jobs inside @effect/sql-pg transactions. Use when pg-boss is already the job queue.
- `effect-inngest`: Inngest functions whose steps are Effects. Use when Inngest runs the workflows.
- `effect-hatchet`: Hatchet bindings with an in-memory implementation for tests. Use when Hatchet runs the workflows.
- `@t0ster/restate-effect`: Restate services whose handlers are Effects with typed errors across calls. Use when Restate runs the workflows.
- `effect-workflow-lambda`: A WorkflowEngine on AWS Lambda and SQS. Use to run effect/workflow on AWS Lambda.
- `effect-encore`: Declarative actors and durable workflows on top of effect/cluster. Use when effect/cluster entities feel too low level.
- `effect-cqrs`: CQRS and event sourcing with aggregates, commands and SQL event stores. Use for event-sourced aggregates.
- `@effect-kafka/core`: Kafka services, message types and typed errors that a client adapter implements: @effect-kafka/native, or the adapters for KafkaJS and Confluent's client. Use with @effect-kafka/native to publish to or consume from Kafka.
- `@effect-kafka/native`: A Kafka client written in Effect over Node.js TCP and TLS, with SASL, compression and transactions. Use with @effect-kafka/core instead of KafkaJS or librdkafka.
- `effect-nats`: A NATS client written in Effect. Use to publish to or subscribe from NATS.
- `@rivetkit/effect`: Rivet Actors, their actions, state, events and workflows, written as Effects. Use to run stateful actors on Rivet; effect/cluster shards entities on your own cluster.
- `@printhive/mqtt`: An MQTT 3.1.1 client for Node.js and Bun with QoS 0, 1 and 2, retained messages, wills, TLS, reconnects on a Schedule and subscriptions as scoped, bounded streams. Choose it to publish to and subscribe from an MQTT broker; it speaks the protocol itself on node:net and node:tls, with no mqtt package underneath.
