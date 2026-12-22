# @duplojs/agents-kit

AgentKit helps coding agents work with the DuploJS ecosystem. It provides installable skills, project instructions, and documentation that guide agents toward DuploJS concepts, APIs, and conventions.

## Installation

```sh
pnpm add -D @duplojs/agents-kit
```

## Set up a project

Run these commands from your project directory to add DuploJS instructions and install all available skills:

```sh
pnpm exec duplojs-agents-kit setup
pnpm exec duplojs-agents-kit skills install
```

`setup` creates or updates the DuploJS conventions block in `AGENTS.md`, preserving the rest of the file. Use `setup --type claude` for `CLAUDE.md` instead.

Skills cover fundamentals, domain modeling, Type-Driven Design implementation, server operations, HTTP clients and servers, commands, and tests. List the available names, install one skill, or select an agent's skill directory:

```sh
pnpm exec duplojs-agents-kit skills --list
pnpm exec duplojs-agents-kit skills install type-driven-implementation
pnpm exec duplojs-agents-kit skills install http-server
pnpm exec duplojs-agents-kit skills install --type codex
```

Skills are linked by default; add `--copy` to copy them instead. Installation replaces the destination for each selected skill. To update already installed DuploJS skills while preserving their installation mode, run:

```sh
pnpm exec duplojs-agents-kit skills update
```

## Documentation

- [Concepts](docs/concepts.llms.md) explain DuploJS mechanisms, their guarantees, and how to compose them through typed examples.
- [API reference](docs/API.llms.md) presents the packages and directs agents to their documented APIs.

Both are included in the published package and provide links to more detailed resources.
