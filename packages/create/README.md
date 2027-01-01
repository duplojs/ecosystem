# @duplojs/create

Create a TypeScript project with the DuploJS ecosystem.

```sh
pnpm dlx @duplojs/create
pnpm dlx @duplojs/create .
pnpm dlx @duplojs/create ./projects/my-app
```

The optional directory argument defaults to `duplojs-project`. Use `.` for the
current directory or provide a relative or absolute path.

The destination must be empty. Use `--force` to write into a non-empty directory.

After generating the project, the CLI runs `pnpm install`, installs all DuploJS
skills and sets up the coding conventions in `AGENTS.md`. PNPM must be available.
Use `--skip-install` to generate the files without running these initialization steps.
Use `--only-install` to run the initialization steps in an existing project without
generating or overwriting its files. The two options cannot be combined.

```sh
pnpm dlx @duplojs/create ./projects/my-app --skip-install
pnpm dlx @duplojs/create ./projects/my-app --only-install
```

The generated project includes `pnpm-workspace.yaml` and declares PNPM in its
`packageManager` field.
