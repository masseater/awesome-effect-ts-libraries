---
description: Read when the task is authentication, authorization and cryptography.
---

# Authentication, authorization and cryptography

Sign and verify tokens, hash passwords, check permissions and sign users in.

A package marked pre-release has a pre-release as its latest version on npm. One marked behind effect depends on an `effect` range that leaves out the latest stable Effect 4 release, so installing it holds `effect` back.

- `effect/jose`: Jwt, Jws, Jwe, Jwk, Jwks. JWT, JWS, JWE and JWK on WebCrypto. Use instead of jose or jsonwebtoken. It also covers what @yielded/jose offers, remote key sets and claims decoded by a Schema, so that package is not listed.
- `effect/crypto`: Password, Digest, SecureRandom, Signature, Aead, Mac, Kdf, Cipher, KeyAgreement, KeyWrap, WebCrypto, KeyFormat. Password hashing, digests, random values and identifiers such as UUID and ULID, key derivation, key agreement, key wrapping, signatures and encryption, on WebCrypto or a polyfill. Use instead of bcrypt, uuid, ulid or node:crypto. It also covers what @yielded/crypto offers, including Argon2id and XChaCha20-Poly1305, so that package is not listed.
- `effect/http-api`: HttpApiSecurity, HttpApiMiddleware. Bearer, API key, basic and cookie security for HttpApi endpoints. Use to protect HttpApi endpoints.
- `gatehouse-effect`: RBAC, ABAC and ReBAC authorization policies. Use for authorization rules.
- `@qadi/core`: An authorization engine with explainable decisions and field-level permissions. Use when decisions must be explained or limited to fields.
- `@yielded/auth` (pre-release): Authentication, sessions and identity workflows, with adapters for Cloudflare Workers, SQL and Drizzle storage, Electron and React Native in sibling packages. Use to build sign-in and sessions on Effect instead of better-auth.
- `@yielded/oauth` (pre-release): OAuth 2 and signed OpenID Connect flows written in Effect. Use to sign users in with an OAuth or OpenID Connect provider, which effect/jose alone leaves to you.
- `@yielded/auth-simplewebauthn` (pre-release): Passkey registration and sign-in on SimpleWebAuthn for @yielded/auth. Use to add passkeys to @yielded/auth.
- `effect-logto`: A Logto client for the Management, Account and Experience APIs. Use with Logto.
- `effect-oidc` (behind effect): OpenID Connect provider primitives: discovery and token endpoints, PKCE, token issuing, a code-flow client and HttpApi bearer middleware. Use to run your own OpenID Connect provider; @yielded/oauth signs users in with another provider.
- `@nmnmcc/ability` (behind effect): Authorization policies over Schema-typed principals and resources, with conditions that are plain data. Use when conditions must be stored as JSON or turned into database queries.
- `@monarcode/session-kit`: A client session layer: saves, restores and refreshes the tokens a sign-in returns, syncs tabs and guards routes, with an Effect service. Use in a React or Effect UI client whose own backend signs users in.
- `@effected/webhooks`: Verifies inbound webhook signatures for Standard Webhooks (Svix, Clerk, Resend), GitHub, Stripe and Sanity, plus generic HMAC and shared-secret headers, with no node: imports. Choose it to check a webhook sender's signature in one call; with effect/crypto alone you write each sender's scheme from Mac.
- `effectful-better-auth`: Better Auth as an Effect service: a Layer factory that knows its plugins, and auth.api calls returning Effects with tagged errors. Choose it to keep Better Auth while calling it from Effect; @yielded/auth replaces it instead.
- `better-auth-effect`: A Better Auth database adapter that runs on the app's Effect SqlClient and its transactions, for PostgreSQL, MySQL and SQLite. Use when Better Auth handles sign-in and the app already talks to its database through effect/sql.
