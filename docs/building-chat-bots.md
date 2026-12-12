# Building chat bots

Build a bot for Discord, Slack, Microsoft Teams, Telegram or WhatsApp.

- **`effect/chat`** [`Chat`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/chat/Chat.ts), [`ChatHandler`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/chat/ChatHandler.ts), [`ChatThread`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/chat/ChatThread.ts), [`ChatMessage`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/chat/ChatMessage.ts), [`ChatMarkdown`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/chat/ChatMarkdown.ts), [`ChatInteraction`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/chat/ChatInteraction.ts) - A chat bot written once for every platform adapter. Use for a bot; add the adapter for each platform.
- [`@effect/chat-discord`](https://www.npmjs.com/package/@effect/chat-discord) - Discord adapter for effect/chat. Use for Discord through effect/chat.
- [`@effect/chat-slack`](https://www.npmjs.com/package/@effect/chat-slack) - Slack adapter for effect/chat. Use for Slack.
- [`@effect/chat-teams`](https://www.npmjs.com/package/@effect/chat-teams) - Microsoft Teams adapter for effect/chat. Use for Teams.
- [`@effect/chat-telegram`](https://www.npmjs.com/package/@effect/chat-telegram) - Telegram Bot API adapter for effect/chat. Use for Telegram.
- [`@effect/chat-whatsapp`](https://www.npmjs.com/package/@effect/chat-whatsapp) - WhatsApp Cloud API adapter for effect/chat. Use for WhatsApp.
- [`dfx`](https://www.npmjs.com/package/dfx) - A full Discord library with the gateway, REST and interactions. Use when a Discord bot needs gateway events or API calls that effect/chat does not cover.
- [`@neontechspace/fluxerly`](https://www.npmjs.com/package/@neontechspace/fluxerly) - A bot SDK for Fluxer whose effect entry point gives the REST API, the gateway, command routing and sharding as scoped Effects and Streams, with a test client. Use for a Fluxer bot, which effect/chat has no adapter for. Import from @neontechspace/fluxerly/effect.
