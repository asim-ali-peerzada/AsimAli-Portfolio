export const jobPortal = {
  title: 'Recruitment & Onboarding Portal',
  badge: 'Internal · Enterprise',
  description:
    "Enterprise recruitment platform covering job publishing, a six-stage applicant pipeline, document onboarding, hiring analytics and SSO integration.",
  niche: 'Recruitment & HR · Document Onboarding · SSO Identity Sync',
  image:
    "/images/job-portal/v2/analytics.webp",
  tags: ['HMAC SSO Sync', '6-State Pipeline', 'Document Onboarding', 'Cached Geo Analytics'],
  // Full list shown as "Core capabilities" on the case-study header. `tags`
  // above is the short set used on the home-page project card.
  coreCapabilities: [
    'HMAC SSO Sync',
    '6-State Pipeline',
    'Document Onboarding',
    'Cached Geo Analytics',
  ],
  slug: 'job-portal',
  // Set the real year(s) before publishing, e.g. "2025" or "2025 - 2026".
  // Left blank on purpose: an unverified date on a public CV is worse than none.
  // Repo commit history is a starting point, not the answer - confirm with the user.
  year: "",
  overview:
    "An enterprise recruitment and onboarding platform covering job publishing, applicant tracking, compliance documentation and hiring analytics, integrated with centralized single sign-on.",
  problem:
    "Applications, résumés and compliance documents were distributed across a job board, email and file storage. Recruiters lacked a single record of candidate status and employment readiness.",
  solution:
    "Consolidated recruitment into a unified candidate record spanning application stage, assigned documents and policy acknowledgements. Scheduled jobs close expired positions, and analytics report applicant demand and conversion.",
  // Short display values for the case-study header. The long-form `role`
  // paragraph stays for the "What I built" section.
  roleTitle: "Full-Stack Developer",
  platform: "Recruitment & Onboarding Platform",
  role:
    'Full-Stack Developer across the recruitment domain modules, the document-and-onboarding pipeline, the AuthCenter integration and the analytics behind the admin dashboard — from the job-posting lifecycle through application review to onboarding completion, including the signed user-sync APIs and the tracking layer that turns visits into operating numbers.',
  highlights: [
    'AuthCenter SSO with HMAC-Signed Sync: External identity-provider sign-in plus Google social login, with a signed back-channel where AuthCenter POSTs user lifecycle events to an HMAC-verified endpoint and status changes return through a queued job.',
    'Document, Certification & Policy Pipeline: Single and batch document uploads assigned per user and per job, approval and rejection states, certification expiry tracking, and policy acknowledgments audited with IP and user-agent.',
    'Onboarding Progress Engine: A computed onboarding percentage — assignments, uploads and acknowledgments weighted into one number — driving both the hire-facing progress bar and the administrator dashboard.',
    'Applicant Pipeline with Queued Notifications: Six-state application workflow with resume handling, skill tagging, duplicate and expired-job blocking, and queued admin/candidate email notifications.',
    'Analytics with Cached Geolocation: Session-deduplicated visit tracking and cached IP geolocation powering conversion rates, geographic applicant mapping and monthly job-activity charts.',
    'Job Lifecycle & Cover-Photo Compression: Draft-to-publish posting workflow with duplication and starring, scheduled expiry close-out, and GD-based cover-photo compression targeting a fixed file-size budget.',
  ],
  // Ordered as a walkthrough of the lifecycle: the candidate's path from search
  // to onboarding first, then the recruiter console, then the analytics built
  // on top of the tracked activity.
  screenshots: [
    '/images/job-portal/v2/analytics.webp',
    '/images/job-portal/v2/candidates.webp',
    '/images/job-portal/v2/manage-jobs.webp',
    '/images/job-portal/v2/dashboard.webp',
    '/images/job-portal/v2/jobs.webp',
  ],
};
