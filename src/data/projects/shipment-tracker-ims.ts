
export const shipmentTrackerIms = {
  title: 'Shipment Tracker & IMS',
  badge: 'Production · Enterprise',
  description:
    'Telecom logistics platform with unattended IMAP email ingestion, message-ID deduplication, item-level inventory tracking, and a guarded nine-state shipment lifecycle.',
  niche:
    'Enterprise-grade inventory and shipment management platform bridging unstructured email notifications with a structured operational web dashboard.',
  image:
    "/images/ims/v2/control-room.webp",
  tags: ['IMAP Ingestion', '9-State Lifecycle', 'Item-Level Inventory', 'Message-ID Dedup'],
  coreCapabilities: [
    'IMAP Ingestion',
    '9-State Lifecycle',
    'Item-Level Inventory',
    'Message-ID Dedup',
  ],
  slug: 'shipment-tracker',
  // Set the real year(s) before publishing, e.g. "2025" or "2025 - 2026".
  // Left blank on purpose: an unverified date on a public CV is worse than none.
  // Repo commit history is a starting point, not the answer - confirm with the user.
  year: "",
  overview:
    "A telecom logistics platform that converts vendor email into structured shipment records and tracks equipment at item level from dispatch through installation.",
  problem:
    "Shipment data was transcribed manually from vendor email, introducing delays and errors. Teams had limited visibility into shipment location, missing parts and equipment custody.",
  solution:
    "Built an automated ingestion pipeline that classifies and parses vendor messages in background jobs. Shipments follow a guarded nine-state lifecycle with item-level quantities, exception reporting and recorded transfers.",
  // Short display values for the case-study header. The long-form `role`
  // paragraph stays for the "What I built" section.
  roleTitle: "Backend Engineer",
  platform: "Telecom Supply-Chain & Logistics Platform",
  role: 'Backend Systems Architect & Full-Stack Engineer. Designed and developed the core automation workflows, specifically focusing on the IMAP email processing and data extraction engines. Architected the relational database schema to support complex shipment lifecycles and item-level inventory math, integrated the external SSO authentication, and built the administrative monitoring dashboards using Laravel, Blade, and Livewire.',
  highlights: [
    'Automated Email Ingestion Engine: Engineered a robust IMAP integration utilizing custom parsing logic to extract structured shipment and engineering-order details directly from raw email content.',
    'Asynchronous Background Processing: Implemented Laravel Queues to reliably handle heavy email fetching, classification, and data extraction processes without impacting front-end dashboard performance.',
    'Granular Item-Level Tracking: Built a highly detailed inventory ledger tracking individual part numbers, actively monitoring item quantities across statuses such as shipped, received, missing, installed, and transferred.',
    'Dynamic Logistics Workflow: Developed a state-machine-like workflow tracking the real-world lifecycle of a shipment (e.g., In Transit, Received by GC, Inside Company Van, Installed, Transferred).',
    'Admin Governance & SSO: Integrated seamless Single Sign-On (SSO) via an external AuthCenter, fortified with role-based access controls and an automated notification system for tracking failure alerts and configuration changes.',
  ],
  // Ordered as the operation actually runs: watch the board, open one shipment,
  // attach its evidence, take the source documents in, then the automation and
  // access surfaces that feed it.
  screenshots: [
    '/images/ims/v2/control-room.webp',
    '/images/ims/v2/email-log.webp',
    '/images/ims/v2/mailbox-settings.webp',
    '/images/ims/v2/shipment.webp',
    '/images/ims/v2/missing-parts.webp',
    '/images/ims/v2/technicians.webp',
    '/images/ims/v2/upload.webp',
  ],
};
