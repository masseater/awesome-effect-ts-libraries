---
description: Read when the task is building chat bots.
---

# Building chat bots

Build a bot for Discord, Slack, Microsoft Teams, Telegram or WhatsApp.

- `effect/chat`: Chat, ChatHandler, ChatThread, ChatMessage, ChatMarkdown, ChatInteraction. A chat bot written once for every platform adapter. Use for a bot; add the adapter for each platform.
- `@effect/chat-discord`: Discord adapter for effect/chat. Use for Discord through effect/chat.
- `@effect/chat-slack`: Slack adapter for effect/chat. Use for Slack.
- `@effect/chat-teams`: Microsoft Teams adapter for effect/chat. Use for Teams.
- `@effect/chat-telegram`: Telegram Bot API adapter for effect/chat. Use for Telegram.
- `@effect/chat-whatsapp`: WhatsApp Cloud API adapter for effect/chat. Use for WhatsApp.
- `dfx`: A full Discord library with the gateway, REST and interactions. Use when a Discord bot needs gateway events or API calls that effect/chat does not cover.
- `@neontechspace/fluxerly`: A bot SDK for Fluxer whose effect entry point gives the REST API, the gateway, command routing and sharding as scoped Effects and Streams, with a test client. Use for a Fluxer bot, which effect/chat has no adapter for. Import from @neontechspace/fluxerly/effect.
