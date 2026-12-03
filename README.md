# Prosody

[![CI](https://github.com/RKeelan/Prosody/actions/workflows/ci.yml/badge.svg)](https://github.com/RKeelan/Prosody/actions/workflows/ci.yml)

A single-poem study session: syntax before interpretation, granular before broad. [Prosody](https://prosody.pages.dev) walks a learner through nine activities on one poem—from silent reading and scansion to pronoun resolution, diction, devices, allusions, and a final argument—revealing reference answers only after each answer is committed. Activities 7 to 9 (broad devices, allusions, and the argument) are placeholders.

A personal tool, not a product. Mobile is a first-class target: every interaction is built on
tapping tokens, never on browser text selection. See [Vision.md](Vision.md) for the full design.

## Stack

React + TypeScript, Tailwind CSS v4, and shadcn/ui, with Bun as the package manager, dev
server, bundler, type checker, script runner, and test runner. Each poem is a JSON data pack
validated against a shared Zod schema. Deployed to Cloudflare Pages.

## Commands

- `bun install` — install dependencies
- `bun run dev` — start Bun's dev server, with hot reload
- `bun run check` — Biome lint and format check
- `bun run typecheck` — type-check `src/` and `scripts/`
- `bun run format` — Biome auto-fix (format and safe lints)
- `bun test` — run tests (fails under 75% coverage)
- `bun run build` — type-check and build for production
- `bun run preview` — preview the production build locally
- `bun run validate` — validate pack JSON files against the schema and consistency checks

## Deployment

Cloudflare Pages builds from this repo: every push to `main` publishes production, and every pull request gets its own preview URL. [AGENTS.md](AGENTS.md) lists the project settings.

## License

[MIT](LICENSE)
