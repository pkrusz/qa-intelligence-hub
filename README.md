# QA Intelligence Hub

QA Intelligence Hub is an open-source portfolio project for AI-assisted software quality assurance. The initial setup provides a TypeScript toolchain, a smoke test, and continuous integration.

## Planned AI agents

1. Requirements Quality Agent
2. AI Bug Report Assistant
3. QA Test Coverage Agent
4. API Testing Agent
5. Regression Impact Analysis Agent
6. Release Readiness Agent
7. Autonomous Exploratory Testing Agent

## Planned integrations

Jira, TestRail, GitHub, OpenAI, Postman, Newman, and Playwright are planned platform integrations. GitHub Actions currently runs the project's development checks.

## Technology stack

- Node.js with npm and native ES modules
- Strict TypeScript with the NodeNext module configuration
- ESLint with typescript-eslint and Prettier
- Vitest with Vite
- GitHub Actions for continuous integration

## Local setup

The declared Node.js range is `^22.17.0` (22.17.0 through later 22.x releases). Local verification used Node.js 22.17.0 with npm 10.9.2, and CI targets Node.js 22.17.0.

```bash
npm ci
npm run dev
```

The development command prints the project name and restarts when an imported source file changes. Press Ctrl+C to stop it.

On Node.js 22.17.0, `npm run dev` is expected to print an experimental TypeScript stripping warning. The development runtime removes supported TypeScript syntax without checking types. Run `npm run typecheck` separately to check types.

No environment variables or credentials are required. `.env.example` documents the current environment requirements.

| Command                | Purpose                                                |
| ---------------------- | ------------------------------------------------------ |
| `npm run dev`          | Run the TypeScript entry point with Node.js watch mode |
| `npm run build`        | Compile source files into `dist/`                      |
| `npm start`            | Run the compiled entry point after building            |
| `npm run typecheck`    | Check types without emitting files                     |
| `npm test`             | Run tests once                                         |
| `npm run test:watch`   | Run Vitest in watch mode                               |
| `npm run lint`         | Check code with ESLint                                 |
| `npm run format`       | Apply Prettier formatting                              |
| `npm run format:check` | Check formatting without modifying files               |

## Project layout

- `src/` contains the Node.js entry point and application modules.
- `tests/` contains automated tests.
- `.github/workflows/` contains CI configuration.

As features are added, `src/` can grow into `agents/`, `integrations/`, `config/`, `schemas/`, and `utils/`. Top-level `evaluations/`, `fixtures/`, and `docs/` can be introduced when they have content.

## License

MIT. See [LICENSE](LICENSE).
