---
description: Read when the task is serving HTTP, RPC and GraphQL.
---

# Serving HTTP, RPC and GraphQL

Serve an API with typed endpoints, middleware, OpenAPI documentation, RPC or GraphQL.

- `effect/http-api`: HttpApi, HttpApiGroup, HttpApiEndpoint, HttpApiBuilder, HttpApiMiddleware, HttpApiSecurity, HttpApiScalar, OpenApi, HttpApiSwagger. Declares an API once and derives the server, the client and OpenAPI documentation served with Scalar or Swagger UI from it. Use for a public or REST-shaped API. Prefer it over hand-written routes.
- `effect/http`: HttpRouter, HttpServer, HttpMiddleware, HttpServerResponse, HttpStaticServer, HttpStatus, Multipart, Cookies, UrlParams, Url, Mime, Etag, ProblemDetails, Template. A router and server for handlers that do not fit an HttpApi, such as webhooks, static files and streaming, with middleware for CORS, compression and rate limits, multipart uploads, cookies, query strings, MIME types, ETags RFC 9457 problem details, and response text built from template literals that interpolate Effects and streams. Use for low-level routes next to an HttpApi, and instead of the request parsing and response helpers an Express app collects.
- `effect/rpc`: Rpc, RpcGroup, RpcServer, RpcClient, RpcSerialization, OpenRpc. Typed procedure calls over HTTP, WebSocket, workers or sockets, with streaming responses and OpenRPC documents. Use between services or a frontend and backend that are both written with Effect.
- `effect/graphql`: GraphQL, GraphQLGroup, GraphQLResolver, GraphQLMiddleware. A code-first GraphQL server built from Schema. Use when clients need GraphQL.
- `effect-orpc`: Runs oRPC procedures as Effects. Use only when an existing oRPC API has to stay; new APIs use HttpApi or Rpc.
