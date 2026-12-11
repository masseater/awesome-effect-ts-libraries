---
description: Read when the task is authentication, authorization and cryptography.
---

# Authentication, authorization and cryptography

Sign and verify tokens, hash passwords, check permissions and sign users in.

A package marked pre-release has a pre-release as its latest version on npm. One marked behind effect depends on an `effect` range that leaves out the latest stable Effect 4 release, so installing it holds `effect` back.

- `effect/jose`: Jwt, Jws, Jwe, Jwk, Jwks. JWT, JWS, JWE and JWK on WebCrypto. Use instead of jose or jsonwebtoken. It also covers what @yielded/jose offers, remote key sets and claims decoded by a Schema, so that package is not listed.
- `effect/crypto`: Password, Digest, SecureRandom, Signature, Aead, Mac, Kdf, Cipher, KeyAgreement, KeyWrap, WebCrypto. Password hashing, digests, random values and identifiers such as UUID and ULID, key derivation, key agreement, key wrapping, signatures and encryption, on WebCrypto or a polyfill. Use instead of bcrypt, uuid, ulid or node:crypto. It also covers what @yielded/crypto offers, including Argon2id and XChaCha20-Poly1305, so that package is not listed.
- `effect/http-api`: HttpApiSecurity, HttpApiMiddleware. Bearer, API key, basic and cookie security for HttpApi endpoints. Use to protect HttpApi endpoints.
- `gatehouse-effect`: RBAC, ABAC and ReBAC authorization policies. Use for authorization rules.
- `@qadi/core`: An authorization engine with explainable decisions and field-level permissions. Use when decisions must be explained or limited to fields.
- `@yielded/auth` (pre-release): Authentication, sessions and identity workflows, with adapters for Cloudflare Workers, SQL and Drizzle storage, Electron and React Native in sibling packages. Use to build sign-in and sessions on Effect instead of better-auth.
- `@yielded/oauth` (pre-release): OAuth 2 and signed OpenID Connect flows written in Effect. Use to sign users in with an OAuth or OpenID Connect provider, which effect/jose alone leaves to you.
- `@yielded/auth-simplewebauthn` (pre-release): Passkey registration and sign-in on SimpleWebAuthn for @yielded/auth. Use to add passkeys to @yielded/auth.
- `effect-logto`: A Logto client for the Management, Account and Experience APIs. Use with Logto.
