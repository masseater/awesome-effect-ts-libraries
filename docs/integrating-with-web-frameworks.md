# Integrating with web frameworks

Run Effect inside React Router, SvelteKit, TanStack Query or Zero.

- [`react-router-effect`](https://www.npmjs.com/package/react-router-effect) - React Router framework-mode loaders and actions written as Effects. Use in a React Router app.
- [`svelte-effect-runtime`](https://www.npmjs.com/package/svelte-effect-runtime) - An Effect runtime for Svelte components and SvelteKit. Use in a Svelte or SvelteKit app.
- [`effect-query`](https://www.npmjs.com/package/effect-query) - TanStack Query adapters for Rpc and HttpApi clients. Use when TanStack Query already manages server state.
- [`effect-zero`](https://www.npmjs.com/package/effect-zero) - Zero mutators written as Effects. Use with Rocicorp Zero.
- [`effect-start`](https://www.npmjs.com/package/effect-start) - A declarative full-stack app framework on Effect. Use to start a full-stack app with routing and server code in one place.
- [`raf-effect-atom`](https://www.npmjs.com/package/raf-effect-atom) - Starts atoms in TanStack Router loaders and streams their results from the server into the browser with typed failures. Use with TanStack Router and @effect/atom-react so routes start loading data before they render.
- [`effect-seam`](https://www.npmjs.com/package/effect-seam) - Writes Next.js App Router pages, layouts, server actions and route handlers as Effect programs, with one runtime, decoded input and failures turned into Next.js responses. Choose it to run Effect inside a Next.js App Router app instead of calling runPromise in every handler.
- [`effect-nestjs`](https://www.npmjs.com/package/effect-nestjs) - Runs Effect programs in NestJS: Layers tied to the module lifecycle, generator handlers, typed error mapping to HTTP exceptions, and cancellation when the request ends. Choose it to keep a NestJS application while writing its handlers and services with Effect.
