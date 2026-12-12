---
description: Read when the task is serving HTTP and RPC.
---

# Serving HTTP and RPC

Serve an API with typed endpoints, middleware, OpenAPI documentation or RPC.

A package marked pre-release has a pre-release as its latest version on npm. One marked behind effect depends on an `effect` range that leaves out the latest stable Effect 4 release, so installing it holds `effect` back.

- `effect/http-api`: HttpApi, HttpApiGroup, HttpApiEndpoint, HttpApiBuilder, HttpApiMiddleware, HttpApiSecurity, HttpApiScalar, OpenApi, HttpApiSwagger, HttpApiError, HttpApiSchema. Declares an API once and derives the server, the client and OpenAPI documentation served with Scalar or Swagger UI from it. Use for a public or REST-shaped API. Prefer it over hand-written routes.
- `effect/http`: HttpRouter, FindMyWay, HttpServer, HttpMiddleware, HttpServerResponse, HttpStaticServer, HttpStatus, Multipart, Cookies, UrlParams, Url, Mime, Etag, ProblemDetails, Template, HttpServerRequest, HttpEffect. A router and server for handlers that do not fit an HttpApi, such as webhooks, static files and streaming, with middleware for CORS, compression and rate limits, multipart uploads, cookies, query strings, MIME types, ETags RFC 9457 problem details, and response text built from template literals that interpolate Effects and streams. Use for low-level routes next to an HttpApi, and instead of the request parsing and response helpers an Express app collects.
- `effect/rpc`: Rpc, RpcGroup, RpcServer, RpcClient, RpcSerialization, OpenRpc, RpcMiddleware. Typed procedure calls over HTTP, WebSocket, workers or sockets, with streaming responses and OpenRPC documents. Use between services or a frontend and backend that are both written with Effect.
- `effect-orpc`: Runs oRPC procedures as Effects. Use only when an existing oRPC API has to stay; new APIs use HttpApi or Rpc.
- `@thomasfosterau/effect-jsonapi`: JSON:API v1.1 on HttpApi: documents, payloads, query parameters, endpoints, errors and a typed client derived from one resource definition. Use when an API must follow the JSON:API specification.
- `@orpc/effect` (pre-release): oRPC's own Effect integration: procedures and middleware written as Effects, clients whose calls return Effects and JSON Schema from Effect schemas. Use only when an existing oRPC API has to stay and the oRPC team's integration is preferred to effect-orpc; new APIs use HttpApi or Rpc.
- `effect-liquid`: A Liquid template engine: parses templates into a located AST, renders them buffered or streaming, and checks their variables against Schemas. Choose it when templates arrive as Liquid text, such as user-edited or Shopify-style templates; Template builds text from template literals in code.
