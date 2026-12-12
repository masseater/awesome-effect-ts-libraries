---
description: Read when the task is calling language models and building agents.
---

# Calling language models and building agents

Call language models, give them tools, stream responses, build agents and MCP servers or clients.

A package marked pre-release has a pre-release as its latest version on npm. One marked behind effect depends on an `effect` range that leaves out the latest stable Effect 4 release, so installing it holds `effect` back.

- `effect/ai`: LanguageModel, Chat, Tool, Toolkit, Prompt, EmbeddingModel, DecisionModel, Skill, Decision, Tokenizer, TranscriptionModel, Telemetry, Model, Response, WorkloadIdentity. A provider-independent interface for text generation, structured output, tool calls, embeddings, classification decisions, token counting, speech-to-text and agent skills, with OpenTelemetry GenAI attributes on its spans. Use for every model call; choose a provider package below.
- `effect/ai`: McpServer, McpClient. Model Context Protocol servers and clients whose tools and resources are Schema-typed. Use to expose or consume MCP tools.
- `effect/ai`: AgUi, AgUiServer. Serves an agent over the Agent User Interaction (AG-UI) protocol: a run's prompt in, its streamed text and tool calls out as server-sent events. Use to stream an agent into a chat interface, whether the interface is written with effect/ui or with an AG-UI client.
- `@effect/ai-anthropic`: Anthropic provider for effect/ai. Use for Claude models.
- `@effect/ai-openai`: OpenAI provider for effect/ai. Use for OpenAI models.
- `@effect/ai-openai-compat`: Provider for any API compatible with OpenAI. Use for local or third-party servers that speak the OpenAI API.
- `@effect/ai-openrouter`: OpenRouter provider for effect/ai. Use to reach many models through OpenRouter.
- `@effect/ai-amazon-bedrock`: Amazon Bedrock provider for effect/ai. Use for models on Bedrock.
- `@effect/ai-cloudflare`: Cloudflare Workers AI provider for DecisionModel. Use for decisions made by Workers AI models.
- `@effect/ai-typesafe`: TypeSafe provider for DecisionModel. Use for decisions made by TypeSafe models.
- `ai-effect`: The Vercel AI SDK wrapped in Effects and Streams with typed errors. Use only when a project already depends on the Vercel AI SDK.
- `@gjermundgaraba/effect-actions`: Defines an action once with Schema and serves it over HTTP, MCP, an AI toolkit and a CLI. Use when the same operation must be reachable by people, programs and agents.
- `@yielded/agent` (pre-release): An agent harness on effect/ai with durable threads, subagents, sandboxes and limits on turns, tool calls and time. Use when an agent must run many turns, survive restarts or spawn subagents, which Chat and Toolkit alone leave to you.
- `@yielded/sandbox`: Durable workspaces for agents with repositories, tools and checkpoints, run on Cloudflare. Use with @yielded/agent when an agent needs a workspace that outlives one run.
- `@yielded/automation`: Workflows that investigate events, reuse earlier decisions and take actions only once they are authorized. Use to let an agent act on incoming events under approval rules.
- `@jpowersdev/effect-agent`: Drives the Claude Code and Codex CLIs with resumable sessions and one event stream. Use to run coding agents from an Effect program.
- `effect-claudecode`: Claude Code plugins written with Effect: hooks, skills, settings and MCP servers. Use to write a Claude Code plugin in Effect.
- `@tanstack/ai-effect`: TanStack AI activities as Effects and Streams, with tools that run Effects and typed errors. Use only when a project already depends on TanStack AI.
- `effect-durable-agent` (behind effect): An event-sourced, durable state and execution layer for agents, hosted on Cloudflare Durable Objects or celld. Use to host an agent on Durable Objects or celld; @yielded/agent keeps durable threads in its own storage.
