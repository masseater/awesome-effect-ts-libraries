---
description: Read when the task is modeling programs, errors and dependencies.
---

# Modeling programs, errors and dependencies

Write programs whose errors, dependencies and configuration are typed.

- `effect`: Effect, Layer, Context, Result, Option, Exit, Cause, Data, Match, Config, ConfigProvider, Redacted, Brand, Types, Newtype, Equal, Hash, Request, RequestResolver. Programs as values with typed errors, services provided by layers, results and options, tagged data, pattern matching, branded and utility types, structural equality, batched requests, and configuration read from the environment with secrets kept redacted. Use as the base of every program. Do not add a result type, a dependency injection container, a pattern matching library, a type utility library, a data loader or an environment loader next to it.
