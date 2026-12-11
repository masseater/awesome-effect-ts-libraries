---
description: Read when the task is authentication, authorization and cryptography.
---

# Authentication, authorization and cryptography

Sign and verify tokens, hash passwords, check permissions and sign users in.

- `effect/jose`: Jwt, Jws, Jwe, Jwk, Jwks. JWT, JWS, JWE and JWK on WebCrypto. Use instead of jose or jsonwebtoken.
- `effect/crypto`: Password, Digest, SecureRandom, Signature, Aead, Mac. Password hashing, digests, random values, signatures and authenticated encryption. Use instead of bcrypt or node:crypto.
- `effect/http-api`: HttpApiSecurity, HttpApiMiddleware. Bearer, API key, basic and cookie security for HttpApi endpoints. Use to protect HttpApi endpoints.
- `gatehouse-effect` (effect `^4.2.0`): RBAC, ABAC and ReBAC authorization policies. Use for authorization rules.
- `@qadi/core` (effect `^4.0.0`): An authorization engine with explainable decisions and field-level permissions. Use when decisions must be explained or limited to fields.
- `@yielded/auth` (effect `^4.0.0-rc.112`): Authentication, sessions and identity workflows. Use to build sign-in and sessions.
- `effect-logto` (effect `^4.0.0`): A Logto client for the Management, Account and Experience APIs. Use with Logto.
