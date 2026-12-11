---
description: Read when the task is calling language models and building agents.
---

# Calling language models and building agents

Call language models, give them tools, stream responses, build agents and MCP servers or clients.

- `effect/ai`: LanguageModel, Chat, Tool, Toolkit, Prompt, EmbeddingModel, DecisionModel, Skill. A provider-independent interface for text generation, structured output, tool calls, embeddings and agent skills. Use for every model call; choose a provider package below.
- `effect/ai`: McpServer, McpClient. Model Context Protocol servers and clients whose tools and resources are Schema-typed. Use to expose or consume MCP tools.
- `@effect/ai-anthropic` (effect `^4.2.1`): Anthropic provider for effect/ai. Use for Claude models.
- `@effect/ai-openai` (effect `^4.2.1`): OpenAI provider for effect/ai. Use for OpenAI models.
- `@effect/ai-openai-compat` (effect `^4.2.1`): Provider for any API compatible with OpenAI. Use for local or third-party servers that speak the OpenAI API.
- `@effect/ai-openrouter` (effect `^4.2.1`): OpenRouter provider for effect/ai. Use to reach many models through OpenRouter.
- `@effect/ai-amazon-bedrock` (effect `^4.2.1`): Amazon Bedrock provider for effect/ai. Use for models on Bedrock.
- `@effect/ai-cloudflare` (effect `^4.2.1`): Cloudflare Workers AI provider for DecisionModel. Use for decisions made by Workers AI models.
- `@effect/ai-typesafe` (effect `^4.2.1`): TypeSafe provider for DecisionModel. Use for decisions made by TypeSafe models.
- `ai-effect` (effect `^4`): The Vercel AI SDK wrapped in Effects and Streams with typed errors. Use only when a project already depends on the Vercel AI SDK.
- `@gjermundgaraba/effect-actions` (effect `~4.2.0`): Defines an action once with Schema and serves it over HTTP, MCP, an AI toolkit and a CLI. Use when the same operation must be reachable by people, programs and agents.
- `@jpowersdev/effect-agent` (effect `^4.1.0`): Drives the Claude Code and Codex CLIs with resumable sessions and one event stream. Use to run coding agents from an Effect program.
- `effect-claudecode` (effect `^4.0.0-beta.80`): Claude Code plugins written with Effect: hooks, skills, settings and MCP servers. Use to write a Claude Code plugin in Effect.
