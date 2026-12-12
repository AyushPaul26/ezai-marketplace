# TODO

Overview of open work. Scope and acceptance criteria live in each issue.

## Fixes

- [ ] [CI: catalogue freshness check fails on any day after the last regeneration (#33)](https://github.com/neuraaak/ezai-marketplace/issues/33).
  `updatedAt` makes the CI diff date-dependent and can block the release gate.
- [ ] [ezai info: source path always n/a, unknown plugin exits 0, read-only commands untested (#34)](https://github.com/neuraaak/ezai-marketplace/issues/34).
- [ ] [scripts/install.bat diverges from ezai install (#38)](https://github.com/neuraaak/ezai-marketplace/issues/38).
  Link location, destination guard and copy errors.

## Security and supply chain

- [ ] [Add Dependabot and update outdated dependencies (#36)](https://github.com/neuraaak/ezai-marketplace/issues/36).
  `commander` 12 → 15, 1 critical and 23 high dev-tree advisories; keep
  TypeScript on 6.x until 7.1 ships the compiler API.
- [ ] [Harden EZAI_CATALOGUE_URL: require HTTPS and validate entries (#37)](https://github.com/neuraaak/ezai-marketplace/issues/37).
- [ ] [Remove machine-specific graphify hooks from the committed husky set (#35)](https://github.com/neuraaak/ezai-marketplace/issues/35).
  Personal Windows path in the hooks; non-executable files make every commit
  print a husky error on Linux and macOS.

## Standards

- [ ] [Runtime and tooling standards: CI matrix and strict TS for scripts/tests (#40)](https://github.com/neuraaak/ezai-marketplace/issues/40).
  Test Node 26 and Windows, not only the 24.22.1 floor on Ubuntu; type-check
  `scripts/` strict with `erasableSyntaxOnly`; set `isolatedModules`.

## Documentation

- [ ] [Fix documentation drift in AGENTS.md and README (#39)](https://github.com/neuraaak/ezai-marketplace/issues/39).
  Herald magic numbers, lint-staged scope, install.bat links, exact pnpm
  floor; link the new `CONTRIBUTING.md` from the README and the developer guide.

## Proposals

Unprioritized; evaluate their scope before implementation.

- [ ] [Evaluate a dedicated structured outputs expert skill (#29)](https://github.com/neuraaak/ezai-marketplace/issues/29).
  Cover schema constraints, Pydantic/Zod, provider APIs, validation, retries,
  refusals, and partial streaming if a separate skill is justified.
- [ ] [Evaluate schema-validated outputs for skill evaluations (#30)](https://github.com/neuraaak/ezai-marketplace/issues/30).
  Compare JSON field assertions with free-form regex checks. An evaluation
  runner is a prerequisite and does not exist yet.
