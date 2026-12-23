
export const zametrix = {
  title: 'Zametrix Real Estate Intelligence',
  badge: 'Production · SaaS',
  description:
    'Real estate analytics SaaS aggregating multi-snapshot field surveys into weighted location scores, side-by-side property comparisons, four-role moderation, and PDF dossiers.',
  niche:
    'Full-stack property intelligence platform for real estate market analysis and investor decision support.',
  image: '/images/zametrix/zm-cover.webp',
  tags: ['Multi-Snapshot Scoring', '4-Role Moderation', 'OTP Partner Onboarding', 'PDF Dossiers'],
  coreCapabilities: [
    'Multi-Snapshot Scoring',
    '4-Role Moderation',
    'OTP Partner Onboarding',
    'PDF Dossiers',
  ],
  slug: 'zametrix',
  // Set the real year(s) before publishing, e.g. "2025" or "2025 - 2026".
  // Left blank on purpose: an unverified date on a public CV is worse than none.
  // Repo commit history is a starting point, not the answer - confirm with the user.
  year: "",
  overview:
    "A real estate intelligence platform that converts verified field-survey data into market indicators, location scores and side-by-side investment comparisons.",
  problem:
    "Property data was fragmented and inconsistent. Investors lacked a reliable basis for comparing locations, field reporting was manual, and administrators had limited means of verifying submissions.",
  solution:
    "Built a moderated data pipeline in which agent and partner submissions require administrator verification. Approved data supports the public comparison portal, trend analysis and an integrated lead-management module.",
  // Short display values for the case-study header. The long-form `role`
  // paragraph stays for the "What I built" section.
  roleTitle: "Backend & Full-Stack Engineer",
  platform: "Real Estate Intelligence SaaS",
  role: 'Full-Stack Architect & Developer. Designed and integrated the backend REST APIs in Laravel, architected the role-based access control and administrative moderation workflows, and built the frontend user experience using React and TypeScript. Responsible for the end-to-end implementation of the property intelligence reporting systems, partner onboarding modules, and analytics-driven dashboards.',
  highlights: [
    'Multi-Role Data Workflows: Engineered a complex role-based architecture (Admin, Partner, Agent, Public) using Spatie, ensuring strict access control over data submission, moderation, and territory management.',
    'Intelligence Reporting & Moderation: Developed a structured reporting pipeline where field agents submit market updates that are queued for admin review, ensuring only verified intelligence reaches the public portal.',
    'Market Pulse & Comparison Engine: Integrated analytics-driven features that allow users to generate investment snapshots, analyze community pulses, and visually compare infrastructure and pricing across different societies and phases.',
    'Integrated CRM & Lead Routing: Built a dedicated lead management module to handle investment queries, track lead statuses, manage assignment workflows, and maintain a detailed history of client interactions.',
    'Modern Full-Stack Experience: Delivered a highly responsive, PWA-supported frontend using React, TypeScript, and TanStack Query, backed by a scalable Laravel REST API utilizing repository/service patterns and Redis caching for optimal performance.',
  ],
  screenshots: [
    '/images/zametrix/report-top.webp',
    '/images/zam-v2/screenshot-rocks (85).webp',
    '/images/zam-v2/screenshot-rocks (84).webp',
  ],
};