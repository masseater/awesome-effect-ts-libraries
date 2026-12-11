---
description: Read when the task is writing command-line tools.
---

# Writing command-line tools

Parse arguments, prompt, run subprocesses and draw terminal output.

- `effect/cli`: Command, Argument, Flag, Prompt, Completions, TerminalCapabilities. Commands, arguments, flags, prompts, help, shell completions and detection of color and TTY support. Use for every CLI instead of commander or yargs.
- `effect/process`: ChildProcess, CommandLine. Spawns subprocesses with streamed output and parses command lines. Use instead of execa or child_process.
- `effect`: Terminal, Stdio, Glob, IgnoreFile, FileSystem, Path, PathFilter. Terminal input and output, file system, glob patterns, path filters and ignore files. Use for file and terminal work in a CLI.
- `effect/persistence`: UserDirectories. The platform's directories for an application's configuration, data, cache and state. Use instead of env-paths or xdg-basedir.
- `@effect/ui-opentui`: Renders Effect UI in the terminal through OpenTUI. Use for an interactive terminal UI.
- `effect-boxes`: Flex, container and grid layout for terminal text. Use for static terminal layouts and reports.
- `effective-progress`: Nested progress bars for CLIs. Use to show progress of long tasks.
