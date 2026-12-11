---
description: Read when the task is building chat bots.
---

# Building chat bots

Build a bot for Discord, Slack, Microsoft Teams, Telegram or WhatsApp.

- `effect/chat`: Chat, ChatHandler, ChatThread, ChatMessage, ChatMarkdown. A chat bot written once for every platform adapter. Use for a bot; add the adapter for each platform.
- `@effect/chat-discord` (effect `^4.2.1`): Discord adapter for effect/chat. Use for Discord through effect/chat.
- `@effect/chat-slack` (effect `^4.2.1`): Slack adapter for effect/chat. Use for Slack.
- `@effect/chat-teams` (effect `^4.2.1`): Microsoft Teams adapter for effect/chat. Use for Teams.
- `@effect/chat-telegram` (effect `^4.2.1`): Telegram Bot API adapter for effect/chat. Use for Telegram.
- `@effect/chat-whatsapp` (effect `^4.2.1`): WhatsApp Cloud API adapter for effect/chat. Use for WhatsApp.
- `dfx` (effect `^4.0.0`): A full Discord library with the gateway, REST and interactions. Use when a Discord bot needs gateway events or API calls that effect/chat does not cover.
