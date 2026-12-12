---
description: Read when the task is calling HTTP and GraphQL APIs.
---

# Calling HTTP and GraphQL APIs

Call REST, OpenAPI or GraphQL services with typed requests, retries and decoded responses.

- `effect/http`: HttpClient, HttpClientRequest, HttpClientResponse, FetchHttpClient. An HTTP client with middleware, retries, tracing and Schema decoding of responses. Use for every outgoing HTTP call instead of fetch or axios.
- `effect/http-api`: HttpApiClient. A client derived from an HttpApi definition, with no code generation. Use when the server is also written with HttpApi.
- `effect/graphql`: GraphQLClient, GraphQLProtocol, GraphQL, GraphQLGroup, GraphQLResolver, GraphQLMiddleware. A GraphQL client whose operations are typed by Schema and grouped with middleware, over HTTP, graphql-sse or graphql-ws, with batched lookups through RequestResolver. Use to call a GraphQL API.
- `@effect/openapi-generator`: Generates Schema types, HttpClient clients and HttpApi modules from an OpenAPI document. Use for a third-party REST API that publishes OpenAPI.
- `@effect/graphql-generator`: Generates GraphQL operations and Schema types from GraphQL documents. Use with GraphQLClient when the operations live in .graphql files.
- `effect-wsdl`: Generates typed SOAP clients from WSDL 1.1, builds clients at runtime, serves SOAP, and bridges a WSDL to an HttpApi, with its own XML parser. Choose it to call or serve SOAP services; HttpClient and the OpenAPI and GraphQL generators do not read WSDL.
- `@jambudipa/spider`: A web crawler with typed results, domain events, resumable crawls, and configurable retry and user-agent strategies, parsing pages with cheerio. Choose it to crawl whole sites; HttpClient fetches single requests and leaves the queue, politeness and resumption to you.
