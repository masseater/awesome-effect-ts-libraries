---
description: Read when the task is writing command-line tools.
---

# Writing command-line tools

Parse arguments, prompt, run subprocesses and draw terminal output.

- `effect/cli`: Command, Argument, Flag, Prompt, Completions, TerminalCapabilities, CliOutput, GlobalFlag, CommandSpec. Commands, arguments, flags, prompts, help, shell completions, detection of color and TTY support, and measuring the terminal width of text. Use for every CLI instead of commander or yargs.
- `effect/process`: ChildProcess, CommandLine. Spawns subprocesses with streamed output and parses command lines. Use instead of execa or child_process.
- `effect`: Terminal, Stdio, Glob, IgnoreFile, FileSystem, Path, PathFilter, Console. Terminal input and output, file system, glob patterns, path filters and ignore files. Use for file and terminal work in a CLI.
- `effect/persistence`: UserDirectories. The platform's directories for an application's configuration, data, cache and state. Use instead of env-paths or xdg-basedir.
- `@effect/ui-opentui`: Renders Effect UI in the terminal through OpenTUI. Use for an interactive terminal UI.
- `effect-boxes`: Flex, container and grid layout for terminal text. Use for static terminal layouts and reports.
- `effective-progress`: Nested progress bars for CLIs. Use to show progress of long tasks.
- `@sshkeda/task`: A task runner for Bun: build, server and CI tasks that run in parallel, wait for the tasks they need and stop together. Use instead of shell scripts for builds and CI on Bun.
- `@effected/github-actions`: The GitHub Actions runtime as Effect services: env, inputs, outputs, state, logging, cache, artifacts, OIDC and the token bridge. Choose it to write a JavaScript GitHub Action in Effect without @actions/core and the other @actions packages.
