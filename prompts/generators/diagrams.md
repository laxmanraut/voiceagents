Produce **Mermaid diagrams** for the project.

## Output format
Return file patches:
// path: docs/diagrams/system_overview.mmd
// path: docs/diagrams/rt_audio_loop.mmd
// path: docs/diagrams/inbound_call_seq.mmd
// path: docs/diagrams/browser_webrtc_seq.mmd

## Diagrams to output

1) System Overview (C4-ish container)
- Web, API, Workers/Queues, Postgres, Redis, Stripe, Telephony Provider, S3, CloudFront, Observability

2) Real-time Audio Loop (component)
- Telephony/WebRTC ↔ ASR ↔ Policy/LLM ↔ TTS (duplex)

3) Inbound Call Sequence (sequenceDiagram)
- PSTN → SIP GW → API/Session → ASR → Policy → TTS → PSTN

4) Browser WebRTC Sequence (sequenceDiagram)
- Browser → Web → API (token) → SFU/Gateway → ASR/Policy/TTS → Browser

Keep them clear and compile-ready.
