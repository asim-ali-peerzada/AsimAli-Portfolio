/**
 * Contract work under NDA: the client's name, branding and screens stay off
 * the site. Every claim here was checked against the contract repository.
 * Sender-domain checks (SPF/DKIM/DMARC) are deliberately NOT claimed — only a
 * placeholder for them exists in the code.
 */
export const outreachTelemetrySaas = {
  title: 'B2B Email Outreach SaaS',
  badge: 'US Client · NDA',
  description:
    "US-based B2B outreach platform with sequence automation, multi-tenant workspaces, Stripe seat billing and engagement tracking that distinguishes recipients from security scanners.",
  niche:
    "Email outreach automation, seat billing and bot-aware tracking",
  image: '/images/thumbs/outreach-telemetry-saas.webp',
  thumb: '/images/thumbs/outreach-telemetry-saas.webp',
  tags: ['Laravel', 'MongoDB', 'Next.js', 'Email automation', 'Stripe billing'],
  coreCapabilities: [
    'Bot-aware tracking',
    'Sequence automation',
    'Engagement reports',
    'Team workspaces',
    'Stripe seat billing',
    'Spam checker',
  ],
  slug: 'outreach-telemetry-saas',
  year: '',
  overview:
    "A US-based B2B SaaS platform for automated email outreach and reply management. Contract engagement within a wider engineering team, covering the Laravel and MongoDB backend and its Next.js interface.",
  problem:
    "Corporate mail gateways open and click links automatically, which distorted engagement data and triggered incorrect follow-ups. Single-owner accounts also prevented mailbox sharing, access control and per-seat billing.",
  solution:
    "Developed an event-classification pipeline that validates engagement before sequences progress, a fault-tolerant scheduler, and multi-tenant workspaces with role-based access and synchronized seat billing.",
  roleTitle: 'Backend & Full-Stack Engineer (Contract)',
  platform: 'Multi-tenant B2B SaaS',
  highlights: [],
  screenshots: [],
};
