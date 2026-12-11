---
description: Read when the task is authentication, authorization and cryptography.
---

# Authentication, authorization and cryptography

Sign and verify tokens, hash passwords, check permissions and sign users in.

- `effect/jose`: Jwt, Jws, Jwe, Jwk, Jwks. JWT, JWS, JWE and JWK on WebCrypto. Use instead of jose or jsonwebtoken.
- `effect/crypto`: Password, Digest, SecureRandom, Signature, Aead, Mac, Kdf, Cipher, KeyAgreement. Password hashing, digests, random values and identifiers such as UUID and ULID, key derivation, key agreement, signatures and encryption. Use instead of bcrypt, uuid, ulid or node:crypto.
- `effect/http-api`: HttpApiSecurity, HttpApiMiddleware. Bearer, API key, basic and cookie security for HttpApi endpoints. Use to protect HttpApi endpoints.
- `gatehouse-effect`: RBAC, ABAC and ReBAC authorization policies. Use for authorization rules.
- `@qadi/core`: An authorization engine with explainable decisions and field-level permissions. Use when decisions must be explained or limited to fields.
- `@yielded/auth`: Authentication, sessions and identity workflows. Use to build sign-in and sessions.
- `effect-logto`: A Logto client for the Management, Account and Experience APIs. Use with Logto.
