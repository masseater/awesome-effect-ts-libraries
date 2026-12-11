# Calling HTTP and GraphQL APIs

Call REST, OpenAPI or GraphQL services with typed requests, retries and decoded responses.

- **`effect/http`** [`HttpClient`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/http/HttpClient.ts), [`HttpClientRequest`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/http/HttpClientRequest.ts), [`HttpClientResponse`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/http/HttpClientResponse.ts), [`FetchHttpClient`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/http/FetchHttpClient.ts) - An HTTP client with middleware, retries, tracing and Schema decoding of responses. Use for every outgoing HTTP call instead of fetch or axios.
- **`effect/http-api`** [`HttpApiClient`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/http-api/HttpApiClient.ts) - A client derived from an HttpApi definition, with no code generation. Use when the server is also written with HttpApi.
- [`@effect/openapi-generator`](https://www.npmjs.com/package/@effect/openapi-generator) - Generates Schema types, HttpClient clients and HttpApi modules from an OpenAPI document. Use for a third-party REST API that publishes OpenAPI. Depends on effect `^4.2.1`.
- **`effect/graphql`** [`GraphQLClient`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/graphql/GraphQLClient.ts) - A GraphQL client whose operations are typed by Schema. Use to call a GraphQL API.
- [`@effect/graphql-generator`](https://www.npmjs.com/package/@effect/graphql-generator) - Generates GraphQL operations and Schema types from GraphQL documents. Use with GraphQLClient when the operations live in .graphql files. Depends on effect `^4.2.1`.
