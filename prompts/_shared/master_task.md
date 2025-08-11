## Context
- See shared docs: product_brief.md, constraints.md, rubrics.md, glossary.md.
- Target: RetellAI-style SaaS MVP with multi-tenancy, billing, flow engine, analytics, docs.
- Stack: Node (TypeScript), Postgres, Redis, WebRTC/SIP, Stripe, AWS. Frontend: Angular or React.

## Deliverables (this sprint)
1) Plan: goals, tasks, acceptance criteria, risks/mitigations.
2) Artifacts: runnable code files with explicit paths, migrations, seeds, minimal tests.
3) Infra: Terraform or docker-compose updates; CI workflow updates.
4) Diagrams: system + sequences (Mermaid).
5) Docs: brief README for setup/run; ADR if a major decision arose.

## Output Rules
- Use small code blocks, each prefixed with the file path.
- Keep secrets in `.env.example`; never hardcode keys.
- Add brief comments to tricky code.
- End with **Next Actions** (my commands to run locally).