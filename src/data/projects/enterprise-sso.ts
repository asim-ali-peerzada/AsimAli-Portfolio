// Screenshots are ordered as a walkthrough of the product, not by capture
// date: what a user sees first, then the admin control plane, then the access
// approval workflow, then the application registry, then the per-user
// provisioning settings that sit underneath all of it.

export const enterpriseSso = {
  title: 'Enterprise Unified SSO',
  badge: 'Production · Enterprise',
  description:
    'Custom OAuth 2.0 and PKCE identity provider with RS256 JWTs, TOTP 2FA, database token blacklisting, approval-gated domain access, and HMAC user sync.',
  niche:
    'Centralized identity platform enabling secure cross-application access, role provisioning, JWT authentication, and TOTP-based multi-factor security.',
  image: '/images/sso/sso-cover.webp',
  thumb: '/images/thumbs/enterprise-single-sign-on.webp',
  tags: ['OAuth 2.0 + PKCE', 'RS256 JWT', 'TOTP 2FA', 'HMAC User Sync'],
  coreCapabilities: [
    'OAuth 2.0 + PKCE',
    'RS256 JWT',
    'TOTP 2FA',
    'HMAC User Sync',
  ],
  slug: 'enterprise-single-sign-on',
  // Set the real year(s) before publishing, e.g. "2025" or "2025 - 2026".
  // Left blank on purpose: an unverified date on a public CV is worse than none.
  // Repo commit history is a starting point, not the answer - confirm with the user.
  year: "",
  overview:
    "A centralized identity and access management platform for enterprise applications. It provides single sign-on, multi-factor authentication, approval-based provisioning and unified administration.",
  problem:
    "User access was managed separately in each internal application. Onboarding and offboarding were inconsistent, security policies varied between systems, and administrators had no consolidated view of access rights.",
  solution:
    "Architected an OAuth 2.0 identity provider that authenticates users across all connected applications. Access requests follow an approval workflow, and authorization changes propagate through HMAC-signed synchronization.",
  // Short display values for the case-study header. The long-form `role`
  // paragraph stays for the "What I built" section.
  roleTitle: "Backend Engineer",
  platform: "Centralized IAM & OAuth 2.0 Platform",
  role: 'Full-Stack Developer & Security Architect. Architected the core REST API infrastructure in Laravel and built the React frontend. Responsible for designing the JWT authentication flows, developing the external API synchronization logic, and implementing the queued background jobs for bulk data processing and automated email notifications.',
  highlights: [
    'Centralized Cross-Domain Sync: Engineered robust external system integrations that automatically synchronize user statuses, activations, and permissions across multiple connected enterprise applications.',
    'Enterprise Security Protocols: Implemented strict JWT-based session handling fortified with Google Authenticator 2FA, reCAPTCHA, failed-login lockouts, and token blacklisting for absolute system security.',
    'Approval-Based Access Pipelines: Developed automated request workflows enabling users to request domain-specific access, which admins can securely review, approve, or reject via the central dashboard.',
    'Bulk Infrastructure Data Processing: Built a high-performance background processing engine using Laravel Queues to handle bulk Excel uploads, allowing admins to seamlessly import, filter, and monitor site access data.',
    'Admin Governance & Analytics: Delivered a comprehensive React-based control panel utilizing Recharts and Material UI to provide real-time analytics, user activity tracking, and cross-domain access monitoring.',
  ],
  screenshots: [
    '/images/sso/v2/app-launcher.webp',
    '/images/sso/v2/user-access.webp',
    '/images/sso/v2/access-requests.webp',
    '/images/sso/v2/dashboard.webp',
    '/images/sso/v2/applications.webp',
    '/images/sso/v2/site-access.webp',
  ],
};
