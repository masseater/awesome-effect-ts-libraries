---
description: Read when the task is writing command-line tools.
---

# Writing command-line tools

Parse arguments, prompt, run subprocesses and draw terminal output.

- `effect/cli`: Command, Argument, Flag, Prompt, Completions. Commands, arguments, flags, prompts, help and shell completions. Use for every CLI instead of commander or yargs.
- `effect/process`: ChildProcess, CommandLine. Spawns subprocesses with streamed output and parses command lines. Use instead of execa or child_process.
- `effect`: Terminal, Stdio, Glob, IgnoreFile, FileSystem, Path. Terminal input and output, file system, glob and ignore files. Use for file and terminal work in a CLI.
- `@effect/ui-opentui` (effect `^4.2.1`): Renders Effect UI in the terminal through OpenTUI. Use for an interactive terminal UI.
- `effect-boxes` (effect `>=4.0.0`): Flex, container and grid layout for terminal text. Use for static terminal layouts and reports.
- `effective-progress` (effect `^4.0.0-rc.112`): Nested progress bars for CLIs. Use to show progress of long tasks.
