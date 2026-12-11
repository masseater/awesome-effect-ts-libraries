---
description: Read when the task is serving HTTP, RPC and GraphQL.
---

# Serving HTTP, RPC and GraphQL

Serve an API with typed endpoints, middleware, OpenAPI documentation, RPC or GraphQL.

- `effect/http-api`: HttpApi, HttpApiGroup, HttpApiEndpoint, HttpApiBuilder, HttpApiMiddleware, HttpApiSecurity, HttpApiScalar, OpenApi. Declares an API once and derives the server, the client and OpenAPI documentation from it. Use for a public or REST-shaped API. Prefer it over hand-written routes.
- `effect/http`: HttpRouter, HttpServer, HttpMiddleware, HttpServerResponse, HttpStaticServer. A router and server for handlers that do not fit an HttpApi, such as webhooks, static files and streaming. Use for low-level routes next to an HttpApi.
- `effect/rpc`: Rpc, RpcGroup, RpcServer, RpcClient, RpcSerialization. Typed procedure calls over HTTP, WebSocket, workers or sockets, with streaming responses. Use between services or a frontend and backend that are both written with Effect.
- `effect/graphql`: GraphQL, GraphQLGroup, GraphQLResolver, GraphQLMiddleware. A code-first GraphQL server built from Schema. Use when clients need GraphQL.
- `effect-orpc` (effect `>=4.0.0`): Runs oRPC procedures as Effects. Use only when an existing oRPC API has to stay; new APIs use HttpApi or Rpc.
