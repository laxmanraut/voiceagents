Generate `.env.example` for the monorepo with grouped sections and comments.

## Output format
A single file patch:
// path: .env.example
<contents>

## Sections & keys
# App
NODE_ENV=development
LOG_LEVEL=info

# API
API_PORT=4000
API_HOST=0.0.0.0
CORS_ORIGIN=http://localhost:5173

# Database (Postgres)
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/voice_saas

# Redis
REDIS_URL=redis://localhost:6379

# Auth
JWT_SECRET=replace_me_with_long_random_string
SESSION_SECRET=replace_me_with_long_random_string

# Billing (Stripe)
STRIPE_PUBLIC_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=

# AI Providers
OPENAI_API_KEY=
ASR_PROVIDER=whisper
TTS_PROVIDER=aws-polly

# Telephony
SIP_PROVIDER=
SIP_USERNAME=
SIP_PASSWORD=

# Storage
S3_BUCKET_ASSETS=
S3_BUCKET_MEDIA=
AWS_REGION=ap-south-1

# Analytics/Observability
OTEL_EXPORTER_OTLP_ENDPOINT=
OTEL_SERVICE_NAME=voice-saas-api
