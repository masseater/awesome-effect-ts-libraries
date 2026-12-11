# Building user interfaces and client state

Build a frontend, hold reactive client state or bind Effect to React, Solid, Vue or Svelte.

- **`effect/ui`** [`Component`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/ui/Component.ts), [`View`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/ui/View.ts), [`Router`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/ui/Router.ts), [`Query`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/ui/Query.ts), [`Validation`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/ui/Validation.ts) - Effect UI, a frontend library whose components, routing and data loading are Effects, rendered to HTML by effect/ui/html. Use for a new frontend written entirely in Effect.
- **`effect/reactivity`** [`Atom`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/reactivity/Atom.ts), [`AtomRegistry`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/reactivity/AtomRegistry.ts), [`AsyncResult`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/reactivity/AsyncResult.ts), [`AtomHttpApi`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/reactivity/AtomHttpApi.ts), [`AtomRpc`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/reactivity/AtomRpc.ts) - Atoms: reactive state that can run Effects and call HttpApi or Rpc. Use for client state in any framework; bind it with an atom package below.
- [`@effect/atom-react`](https://www.npmjs.com/package/@effect/atom-react) - React hooks for effect/reactivity atoms. Use in React.
- [`@effect/atom-solid`](https://www.npmjs.com/package/@effect/atom-solid) - SolidJS bindings for atoms. Use in Solid.
- [`@effect/atom-vue`](https://www.npmjs.com/package/@effect/atom-vue) - Vue bindings for atoms. Use in Vue.
- [`effect-atom-svelte`](https://www.npmjs.com/package/effect-atom-svelte) - Svelte 5 bindings for atoms, with async atoms awaitable in markup. Use in Svelte.
- [`@effect/ui-native`](https://www.npmjs.com/package/@effect/ui-native) - Renders Effect UI on React Native's Fabric without React. Use for a mobile app in Effect UI.
- [`@effect/ui-devtools`](https://www.npmjs.com/package/@effect/ui-devtools) - An inspector, overlay and MCP server for Effect UI's message log. Use while developing an Effect UI app.
- [`foldkit`](https://www.npmjs.com/package/foldkit) - A frontend framework in the Elm Architecture whose commands are Effects. Use when an Elm-style model and update loop is wanted instead of Effect UI.
- [`@lucas-barake/effect-form`](https://www.npmjs.com/package/@lucas-barake/effect-form) - Forms validated with Schema, with React bindings. Use for forms in React.
- [`effect-machine`](https://www.npmjs.com/package/effect-machine) - Schema-first state machines with transitions checked at compile time. Use for flows with explicit states, such as checkouts and wizards.
