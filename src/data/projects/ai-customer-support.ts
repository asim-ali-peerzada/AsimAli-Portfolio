export const aiCustomerSupport = {
  title: 'AI Assistant Platform',
  badge: 'Personal R&D · Python',
  description:
    'Personal R&D AI automation system pairing Laravel and FastAPI with workspace-scoped Pinecone RAG, STT/TTS voice pipelines, signed WhatsApp Cloud API webhooks, and human-agent handoff.',
  niche: 'AI Automation · Workspace-Scoped RAG · Voice STT/TTS · WhatsApp Cloud API',
  image: '/images/ai-chatbot/ai-cover.webp',
  tags: ['Workspace-Scoped RAG', 'Voice STT/TTS', 'WhatsApp Webhooks', 'Human Handoff'],
  coreCapabilities: [
    'Workspace-Scoped RAG',
    'Voice STT/TTS',
    'WhatsApp Webhooks',
    'Human Handoff',
  ],
  slug: 'ai-assistant-platform',
  // Set the real year(s) before publishing, e.g. "2025" or "2025 - 2026".
  // Left blank on purpose: an unverified date on a public CV is worse than none.
  // Repo commit history is a starting point, not the answer - confirm with the user.
  year: '',
  overview:
    'A personal R&D AI customer-engagement and workflow automation platform exploring Python and applied AI architecture. It pairs a Laravel API and React operational dashboard with a FastAPI intelligence service, combining workspace-scoped Pinecone RAG, document ingestion/deletion sync, Deepgram/Whisper-to-ElevenLabs/OpenAI voice pipelines, signed Meta WhatsApp Cloud API webhooks, and human-handoff controls.',
  problem:
    'Connecting large language models to business knowledge bases breaks down quickly when retrieval is not scoped to a single workspace, deleted files linger in vector indexes, and automated replies lack clear handoff thresholds to human operators.',
  solution:
    'Separated core workspace management, Spatie RBAC, 2FA, and per-business usage metering in Laravel from retrieval and voice compute in a dedicated Python/FastAPI service. Documents sync into workspace-scoped Pinecone namespaces on upload and purge on deletion; inbound WhatsApp webhooks verify X-Hub-Signature-256 headers; and keyword plus confidence thresholds route complex threads to human takeover and back.',
  // Short display values for the case-study header. The long-form `role`
  // paragraph stays for the "What I built" section.
  roleTitle: 'Backend & AI Engineer',
  platform: 'FastAPI Automation & RAG Service',
  role: 'Independent R&D Engineer. Designed and built the Laravel business API, the Python/FastAPI retrieval and voice service, and the React dashboard, focusing on workspace-scoped Pinecone indexing, signed WhatsApp webhook ingestion, human-handoff state transitions, and daily usage/cost/latency metering.',
  highlights: [
    'Laravel + FastAPI Service Separation: Routed workspace administration, Spatie RBAC, 2FA, channel connection flows, and conversation inbox state through Laravel while delegating RAG queries and voice synthesis to FastAPI.',
    'Workspace-Scoped Pinecone RAG: Engineered document ingestion, chunking, embedding, and deletion sync so retrieval stays isolated per business workspace and removed files never surface stale context.',
    'Voice STT/TTS Pipeline: Chained Deepgram/Whisper speech-to-text, RAG-grounded LLM generation, and ElevenLabs/OpenAI request/response audio synthesis.',
    'Signed WhatsApp Cloud API Webhooks: Verified inbound Meta WhatsApp webhook payloads via X-Hub-Signature-256 and routed messages into the unified conversation inbox.',
    'Human-Agent Handoff & Metering: Added keyword and confidence-threshold handoff triggers (takeover, return-to-AI, resolve) alongside per-business daily usage, cost, and latency metering against plan limits.',
  ],
  // Ordered as the pipeline works: what it knows, where the knowledge comes
  // from, how it reaches people, what it actually says, then workspace access.
  screenshots: [
    '/images/ai-v2/screenshot-rocks (77).webp', // public landing
    '/images/ai-v2/screenshot-rocks (78).webp', // overview
    '/images/ai-v2/screenshot-rocks (80).webp', // the brain
    '/images/ai-v2/screenshot-rocks (82).webp', // documents
    '/images/ai-v2/screenshot-rocks (79).webp', // integrations
    '/images/ai-v2/screenshot-rocks (81).webp', // inbox
    '/images/ai-v2/screenshot-rocks (83).webp', // settings
  ],
};
