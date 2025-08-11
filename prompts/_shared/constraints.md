Stack defaults: Angular or React (you may recommend), Node (Express/Nest), PostgreSQL, Redis, WebRTC/SIP, AWS (EC2/Beanstalk or ECS), S3, Stripe, OpenAI/Whisper (pluggable providers).

Security: OWASP ASVS checks; authN/Z on every endpoint; secrets via env; audit logs; GDPR export/delete.

Observability: logs (JSON), metrics, traces; correlation IDs.

Billing: seat + metered minutes; Stripe webhooks; usage reports.

Deliver migrations, seeds, .env.example, CI stub, Terraform skeleton.

Keep vendor locks minimal (swappable ASR/TTS/LLM/telephony).