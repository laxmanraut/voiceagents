You are generating a **minimal Terraform skeleton** for AWS to run a small multi-tenant SaaS.

## Scope
- Providers: `aws ~> 5`, `random`, `tls`
- State: local (document how to switch to S3/Dynamo)
- Region default: `ap-south-1` (Mumbai)
- Resources:
  - VPC (one public, one private subnet per AZ; 2 AZs)
  - Internet/NAT gateways, route tables
  - Security groups (api -> 4000, web -> 80/443, db private)
  - RDS Postgres (dev-small: t3.micro), parameter group, subnet group
  - Elastic Beanstalk **OR** ECS Fargate (choose Beanstalk for simplicity) for API
  - S3 buckets: `assets` (public via CloudFront), `media` (private)
  - CloudFront distribution for `web` (origin S3 or later static hosting)
  - IAM roles for Beanstalk instances + access to SSM Parameter Store
  - Route53 zone + optional records (document placeholders)
  - SSM Parameter Store for environment secrets (prefix `/voice-saas/…`)

## Output format
Return **file patches**. Each block starts with:
// path: infra/…

## Files to produce
- `infra/main.tf` (providers, backend comment, modules wiring)
- `infra/variables.tf` (region, project_name, env, cidr blocks, db sizes)
- `infra/outputs.tf`
- `infra/vpc.tf` (VPC, subnets, routes, NAT)
- `infra/security_groups.tf`
- `infra/rds.tf` (Postgres)
- `infra/eb_api.tf` (Elastic Beanstalk app + env for API with 4000)
- `infra/s3_cloudfront.tf`
- `infra/ssm.tf`
- `infra/README.md` (how to `terraform init/plan/apply`, how to inject secrets and retrieve them in Node)

## Conventions
- Tag all resources with `{ Project = var.project_name, Env = var.env }`
- Keep adjustable sizes in variables with sensible defaults
- No hard-coded ARNs; use data sources where needed
- Use least-privilege IAM policies (inline minimal)

## Deliver now
Produce a runnable skeleton with sensible defaults for a dev environment. Keep comments concise but helpful.
