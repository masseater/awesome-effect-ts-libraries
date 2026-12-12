---
description: Read when the task is modeling programs, errors and dependencies.
---

# Modeling programs, errors and dependencies

Write programs whose errors, dependencies and configuration are typed.

A package marked pre-release has a pre-release as its latest version on npm. One marked behind effect depends on an `effect` range that leaves out the latest stable Effect 4 release, so installing it holds `effect` back.

- `effect`: Effect, Layer, Context, Result, Option, Exit, Cause, Data, Match, Config, ConfigProvider, Redacted, Brand, Types, Newtype, Equal, Hash, Request, RequestResolver, UndefinedOr. Programs as values with typed errors, services provided by layers, results and options, tagged data, pattern matching, branded and utility types, structural equality, batched requests, and configuration read from the environment with secrets kept redacted. Use as the base of every program. Do not add a result type, a dependency injection container, a pattern matching library, a type utility library, a data loader or an environment loader next to it.
- `effect`: Scope, ScopedRef, Resource, LayerRef, ManagedRuntime, ExecutionPlan, References, Clock. Scopes that release what was acquired in them, values that are refreshed and replaced with their resources, layers that can be rebuilt, a runtime that calls Effects from promise or callback code, ordered fallback plans with retries per step, and the clock and runtime settings as services. Use Scope for anything that must be closed, ManagedRuntime at the edge of a framework that is not written in Effect, and ExecutionPlan to fall back from one provider to another.
- `@graftland/graft` (behind effect): Mounts and unmounts Layers while a program runs, rebuilding what depends on a service when it changes and tearing it down when it goes, with remote services over effect/rpc. Use for plugins or services that come and go at run time; LayerMap only builds layers by key and never tears down their dependents.
