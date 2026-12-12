---
description: Read when the task is building user interfaces and client state.
---

# Building user interfaces and client state

Build a frontend, hold reactive client state or bind Effect to React, Solid, Vue or Svelte.

A package marked pre-release has a pre-release as its latest version on npm. One marked behind effect depends on an `effect` range that leaves out the latest stable Effect 4 release, so installing it holds `effect` back.

- `effect/ui`: Component, View, Router, Query, Validation, Route, Head, Feature, Virtualizer, QueryPersistence, UiAtom, UiHttpApi, UiRpc, Subscription, Command, Mount, RouterStack. Effect UI, a frontend library whose components, routing, document head, data loading with an offline cache and virtual lists are Effects, rendered to HTML by effect/ui/html. Use for a new frontend written entirely in Effect.
- `effect/ui/html`: Html, HtmlServer, HtmlServerVite, BrowserRouter, Canvas, Markdown, MarkdownParser, MarkdownVite, HtmlKeyboard, HtmlHydrate, HtmlHead, HtmlFiles, HtmlServerHttp, HtmlSubscription, HtmlMount, HtmlScheduler, BrowserHost. Renders Effect UI to the DOM and to HTML on the server, routes in the browser, binds keyboard shortcuts, draws canvases from data, and parses CommonMark with GFM into views without dependencies. Use as the host of an Effect UI app, and for Markdown instead of markdown-it, marked or remark when raw HTML is not needed.
- `effect/ui/kit`: Accordion, AlertDialog, Autocomplete, Avatar, Button, Calendar, Checkbox, CheckboxGroup, Collapsible, Combobox, ContextMenu, DateField, DatePicker, Dialog, DirectionProvider, Dismissal, Drawer, Field, Fieldset, FileDrop, Form, Input, ListNavigation, Menu, Menubar, Meter, NavigationLinks, NavigationMenu, NumberField, OTPField, Popover, Positioning, PreviewCard, Progress, RadioGroup, RangeCalendar, ScrollArea, Select, Separator, Slider, Sortable, SortableGroup, SortableList, Swipe, Switch, Tabs, TimeField, Toast, Toaster, Toggle, ToggleGroup, Toolbar, Tooltip, Typeahead, VirtualGrid, VirtualKeyboard, VirtualList. Unstyled, accessible components for Effect UI: dialogs, menus, selects, comboboxes, popovers, tooltips, tabs, toasts, date and time fields, calendars, sliders, sortable lists, virtual lists and grids. Use with effect/ui instead of Radix, Headless UI, React Aria, a virtual list or a drag and drop library, and style it with your own CSS.
- `effect/reactivity`: Atom, AtomRegistry, AsyncResult, AtomHttpApi, AtomRpc, AtomRef, Hydration, Reactivity. Atoms: reactive state that can run Effects and call HttpApi or Rpc. Use for client state in any framework; bind it with an atom package below.
- `@effect/atom-react`: React hooks for effect/reactivity atoms. Use in React.
- `@effect/atom-solid`: SolidJS bindings for atoms. Use in Solid.
- `@effect/atom-vue`: Vue bindings for atoms. Use in Vue.
- `@effect/ui-native`: Renders Effect UI on React Native's Fabric without React. Use for a mobile app in Effect UI.
- `@effect/ui-devtools`: An inspector, overlay and MCP server for Effect UI's message log. Use while developing an Effect UI app.
- `effect-atom-svelte`: Svelte 5 bindings for atoms, with async atoms awaitable in markup. Use in Svelte.
- `foldkit` (behind effect): A frontend framework in the Elm Architecture whose commands are Effects. Use when an Elm-style model and update loop is wanted instead of Effect UI.
- `@lucas-barake/effect-form`: Forms validated with Schema, with React bindings. Use for forms in React.
- `effect-machine`: Schema-first state machines with transitions checked at compile time. Use for flows with explicit states, such as checkouts and wizards.
- `effect-tca` (behind effect): Feature reducers with scoped effects, child composition, Effect Atom bindings and a TestStore that asserts every action and state change. Use when features are written as reducers and tests must assert each action they receive.
- `@satisfies-labs/effect-kinetic` (behind effect): Motion (motion.dev) animations for Effect UI elements, driven by the Model through mounts. Use for enter, exit, gesture and scroll animations in Effect UI, which has no animation primitives.
- `effect-swiftui`: Renders Effect UI components as native SwiftUI controls on macOS and iOS. Use for a native Apple app; @effect/ui-native renders on React Native instead.
- `ilha`: A small isomorphic UI library: JSX function components with atoms, rendered to HTML on the server and hydrated in the browser without a virtual DOM. Use for JSX components with signal-style atoms hydrated into server-rendered pages, where Effect UI is not wanted.
- `effect-view`: React function components written as Effects, with scopes that follow the React lifecycle. Use in a React app whose components should yield services and Effects; @effect/atom-react only binds atoms.
- `conform-to-effect`: Conform form helpers for Effect Schema: value coercion, error formatting and constraints. Use when forms are built with Conform; effect/ui/Validation and @lucas-barake/effect-form replace it otherwise.
- `effect-motion`: Frame-exact motion graphics written as Effect scenes, rendered to SVG, played in React or exported to video. Use for animations and videos generated from code.
- `@xstate/effect` (pre-release): XState machines whose invoked logic, services, clocks and tracing come from Effect. Use when the state machines are written with XState; effect-machine replaces XState otherwise.
- `@thomasfosterau/effect-forms`: Framework-neutral form state and validation on Schema, with nested errors, posted-value retention and native input constraints. Use for forms outside React and Effect UI, such as Svelte with effect-forms-svelte or server-rendered forms.
- `@monarcode/effetch-query`: TanStack Query-style cached queries and mutations over Effect HTTP endpoints, with stale times, invalidation and infinite queries, and React hooks on @effect/atom-react. Use in a React app for query caching with freshness and invalidation rules without TanStack Query.
