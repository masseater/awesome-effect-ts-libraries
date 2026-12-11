---
description: Read when the task is building user interfaces and client state.
---

# Building user interfaces and client state

Build a frontend, hold reactive client state or bind Effect to React, Solid, Vue or Svelte.

- `effect/ui`: Component, View, Router, Query, Validation. Effect UI, a frontend library whose components, routing and data loading are Effects, rendered to HTML by effect/ui/html. Use for a new frontend written entirely in Effect.
- `effect/reactivity`: Atom, AtomRegistry, AsyncResult, AtomHttpApi, AtomRpc. Atoms: reactive state that can run Effects and call HttpApi or Rpc. Use for client state in any framework; bind it with an atom package below.
- `@effect/atom-react` (effect `^4.2.1`): React hooks for effect/reactivity atoms. Use in React.
- `@effect/atom-solid` (effect `^4.2.1`): SolidJS bindings for atoms. Use in Solid.
- `@effect/atom-vue` (effect `^4.2.1`): Vue bindings for atoms. Use in Vue.
- `effect-atom-svelte` (effect `~4.1.0 || ~4.2.0`): Svelte 5 bindings for atoms, with async atoms awaitable in markup. Use in Svelte.
- `@effect/ui-native` (effect `^4.2.1`): Renders Effect UI on React Native's Fabric without React. Use for a mobile app in Effect UI.
- `@effect/ui-devtools` (effect `^4.2.1`): An inspector, overlay and MCP server for Effect UI's message log. Use while developing an Effect UI app.
- `foldkit` (effect `~4.1.0`): A frontend framework in the Elm Architecture whose commands are Effects. Use when an Elm-style model and update loop is wanted instead of Effect UI.
- `@lucas-barake/effect-form` (effect `^4.0.0`): Forms validated with Schema, with React bindings. Use for forms in React.
- `effect-machine` (effect `>=4.0.0 <5`): Schema-first state machines with transitions checked at compile time. Use for flows with explicit states, such as checkouts and wizards.
