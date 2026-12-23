export const ccms = {
  title: 'CCMS: Enterprise Sales & CRM',
  badge: 'Production · Enterprise',
  description:
    "Enterprise sales CRM for a seven-level organization, with territory-based access control, approval-driven pipelines, cascading revenue targets and quote-to-PDF workflows.",
  niche: 'Enterprise Sales & Client CRM',
  image:
    "/images/ccms/v2/dashboard.webp",
  thumb: '/images/thumbs/ccms.webp',
  // Capability tags — what this system does. Tech stack lives in `tools` below.
  // Keep 4-5 and short enough to render on a single line.
  tags: ['Territory RBAC', 'Approvals', 'Cascade Targets', 'Quote to PDF'],
  coreCapabilities: [
    'Territory RBAC',
    'Approvals',
    'Cascade Targets',
    'Quote to PDF',
  ],
  // (4 tags, single line — see Projects.tsx)
  slug: 'ccms',
  // Set the real year(s) before publishing, e.g. "2025" or "2025 - 2026".
  // Left blank on purpose: an unverified date on a public CV is worse than none.
  // Repo commit history is a starting point, not the answer - confirm with the user.
  year: "",
  overview:
    "An enterprise CRM for a multi-level sales organization, unifying client accounts, pipeline, revenue targets and quotations. Authorization and data visibility are derived from the reporting hierarchy.",
  problem:
    "Client records were maintained in spreadsheets with no territory-level isolation. Leads were routed manually, and revenue targets could be allocated more than once across the reporting chain without detection.",
  solution:
    "Architected a Laravel and React platform around a recursive reporting hierarchy that drives access control, approval routing and target distribution. Organizational changes are reflected in permissions automatically.",
  // Short display values for the case-study header. The long-form `role`
  // paragraph stays for the "What I built" section.
  roleTitle: "Backend Engineer",
  platform: "Enterprise B2B Sales & CRM Platform",
  role:    'Lead Backend Architect. Designed the Laravel relational schema and service layer (territory propagation, target allocation, hierarchy, notifications), built the policy-gated authorization and query-scope isolation, integrated AuthCenter SSO with HMAC-signed bidirectional user sync, and engineered the Dompdf quote pipeline and bulk-import path for 20K+ rows.',
  highlights: [
    'Territory Access Control with Cascade Revocation: Granular company/state/city grants that aggregate up the reporting hierarchy and revoke from every subordinate inside one transaction when removed — preventing data leakage at any level.',
    'Hierarchy-First Authorization: A cycle-safe, depth-capped recursive reporting tree powering query scopes, policies, and per-role pipeline visibility, so reorganizations take effect instantly and safely.',
    'Pipeline Approval Workflow: Deal tracking through pending → submitted → approved/rejected, gated by a policy that resolves the creator\u2019s current direct manager at runtime.',
    'Target & Budget Allocation Engine: Revenue targets cascade from global buckets down the org chain with double-spend prevention, downline protection, and bottom-up cascade deletes.',
    'Quote → PDF → Email Lifecycle: Two-stage approvals, race-free sequential quote numbers under a cache lock, Dompdf PDF generation, and ZIP-batched emailing.',
  ],
  // Ordered as a walkthrough, not by capture filename: the pipeline the
  // business runs on first, then the target and hierarchy engine underneath it,
  // then territory and accounts, then the people-facing queues, then access.
  screenshots: [
    '/images/ccms/v2/dashboard.webp',
    '/images/ccms/v2/reporting-hierarchy.webp',
    '/images/ccms/v2/target-hierarchy.webp',
    '/images/ccms/v2/team-targets.webp',
    '/images/ccms/v2/sales-performance.webp',
    '/images/ccms/v2/pipeline.webp',
    '/images/ccms/v2/approved-sales.webp',
    '/images/ccms/v2/quotes.webp',
    '/images/ccms/v2/territory-rules.webp',
    '/images/ccms/v2/client-org-chart.webp',
    '/images/ccms/v2/contacts.webp',
    '/images/ccms/v2/contact-history.webp',
    '/images/ccms/v2/rep-dashboard.webp',
    '/images/ccms/v2/follow-ups.webp',
    '/images/ccms/v2/action-items.webp',
    '/images/ccms/v2/communication-log.webp',
  ],
};
