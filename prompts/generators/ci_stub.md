You are generating **GitHub Actions CI** for a pnpm monorepo (Node 20).

## Output format
Return file patches starting with:
// path: .github/workflows/…

## Workflows
1) `ci.yml` (PRs + pushes)
   - triggers: push & pull_request
   - jobs:
     - setup: checkout, setup-node@v4, pnpm/action-setup@v3, pnpm install
     - lint: run eslint on all packages
     - typecheck: run `pnpm -w typecheck`
     - test: run `pnpm -w test -- --run`
     - build: run `pnpm -w build`
   - cache: use actions/cache for pnpm store

2) `docker.yml` (main branch only)
   - build & push Docker images for `apps/api` and `apps/web` to GHCR
   - tags: `ghcr.io/${{ github.repository }}/api:sha-${{ github.sha }}` etc.
   - login with `GITHUB_TOKEN`
   - matrix over two apps
   - push on main, build on PR (no push)

3) `preview.yml` (optional)
   - on pull_request
   - build `apps/web`, upload static artifact, and post a PR comment with artifact link

## Conventions
- Use `corepack enable` to get pnpm
- Fail fast; use `--if-present` where needed
- Minimal secrets; rely on `GITHUB_TOKEN` only

## Deliver now
Return three workflow files with the above behavior.
