/**
 * Per-project case study copy for the project detail pages.
 *
 * Each entry is the authored narrative for one project. The page layout reads
 * from here first and falls back to the shared fields on the project itself,
 * so a project without an entry still renders in the same structure rather
 * than falling back to a different layout.
 */
export interface GalleryItem {
  src: string;
  caption: string;
  /** Intrinsic size, read from the file at build time so the page never shifts. */
  width: number;
  height: number;
}

export interface ShowcaseGroup {
  label: string;
  /** Indices into `gallery`, in display order. */
  items: number[];
}

export interface EngineeringCaseStudy {
  headlineSplit: [string, string];
  tagline?: string;
  descriptor?: string;
  liveUrl?: string;
  /** Fallbacks — `problem` and `solution` on the project win when present. */
  problem?: string;
  systemSummary?: string;
  roleIntro?: string;
  /**
   * How one request moves through the system, in order. Stands in for the
   * opening screenshot where the client's screens can't be shown.
   */
  flow?: { title: string; steps: { label: string; detail: string }[] };
  /** One line under the opening figure, e.g. why there are no screenshots. */
  note?: string;
  roleBullets: { label: string; text: string }[];
  capabilities: { num: string; title: string; desc: string }[];
  /**
   * Captions parallel to `project.screenshots`, by index. The image paths
   * already live on the project; restating them here only created a second
   * place to keep in sync.
   */
  captions?: string[];
  /** Named screenshot sections, in page order. */
  showcaseGroups?: ShowcaseGroup[];
}

const caseStudiesData: Record<string, EngineeringCaseStudy> = {
  "close-out-package-system": {
    headlineSplit: ["CLOSE-OUT PACKAGE", "MANAGEMENT SYSTEM"],
    tagline:
      "An enterprise field-operations platform for telecom construction. Field technicians capture site evidence on their phones; supervisors review and approve it; the system assembles photos, checklists and site metadata into a signed, branded PDF and releases it to the customer through a governed email outbox. Scope-of-work reports, change orders, customer review rounds and crew tracking sit around that core.",
    descriptor: "Telecom Construction · Document Automation · Access Control",
    problem:
      "A finished cell site has to be turned into a standardised client deliverable, and the evidence for it is scattered across photos, checklists, issue threads and email. Manual assembly meant document inconsistencies, unbounded approval time, and no reliable way to know a package was actually complete before it reached an engineer. Two failure modes dominated. Rendering: a large package runs to 300 photos, a single Chromium render is a memory and timeout problem, and page breaks were whatever the browser\u2019s reflow decided \u2014 so the output could not be reasoned about, tested or split. Capture: technicians upload over cellular, and a monolithic multipart POST cannot survive a tunnel, a signal drop or a mid-batch page navigation.",
    systemSummary:
      "A domain-oriented Laravel monolith with React and Inertia on the front, external AuthCenter for identity, and queued processing behind every slow path. Rendering runs behind a driver abstraction: Browsershot against a local Chromium, or a remote Browserless host, with image transport chosen by reachability \u2014 signed 30-minute URLs when the renderer can reach the host, inline base64 when it cannot, deduplicated by content hash so identical bytes are fetched once. PDF work is pinned to its own queue supervisor capped at two processes and a 512 MB ceiling, so a burst of renders cannot starve the application. Every photo is normalised to a 1200px JPEG at quality 80 with a downscale that never upscales, and any image that cannot be decoded falls back to the original file rather than failing a customer-facing document.",
    roleIntro:
      "Full Stack Developer: worked across the domain modules, the rendering pipeline and the policy layer that governs what each role can see.",
    roleBullets: [
      {
        label: "Deterministic PDF rendering for 300+ photo packages",
        text: "Replaced browser-driven page breaks, which limited packages to around 50 images, with server-side pagination. Rendering runs on an isolated queue with a dedicated memory limit.",
      },
      {
        label: "Fault-tolerant media uploads",
        text: "Designed a chunked upload protocol with idempotent, order-independent chunks and row-locked completion. Failed processing preserves the received chunks for retry.",
      },
      {
        label: "Scope of Work video sharing",
        text: "Built video upload, transcoding and link-based sharing within Scope of Work reports, allowing external viewers to watch site footage without an account. Access is validated on every request, so revocation takes effect immediately.",
      },
      {
        label: "Media-based issue resolution",
        text: "Implemented threaded construction issues with photo and video attachments, keeping field evidence and decisions on a single auditable record.",
      },
      {
        label: "Change-order approval by signed link",
        text: "Enabled customers to review and approve change orders without an account through signed, single-decision links issued per recipient.",
      },
      {
        label: "Configurable templates with live migration",
        text: "Modelled sections, photo requirements and checklists as configuration. Active packages adopt template updates automatically and raise a conflict only where existing photos exceed new limits.",
      },
      {
        label: "Role, project and stage authorization",
        text: "Implemented a policy layer covering four roles across projects and workflow stages, validated with 48 test cases derived from business rules before release.",
      },
      {
        label: "Governed customer email delivery",
        text: "Built an outbox with idempotency keys, delivery-time revalidation and a complete audit log to prevent duplicate customer communication.",
      },
    ],
    capabilities: [
      {
        num: "01",
        title: "Three-stage field workflow",
        desc: "Pre-construction, construction and post-completion documentation.",
      },
      { num: "02", title: "Media library", desc: "Tagging, GPS and EXIF validation, and per-category limits." },
      { num: "03", title: "Template builder", desc: "Reusable sections, photo categories and checklists." },
      { num: "04", title: "Revision control", desc: "A ledger of every approval, discard and draft." },
      { num: "05", title: "Technician location", desc: "Live crew visibility with idle detection." },
      { num: "06", title: "Customer review portal", desc: "Project-scoped package status and feedback." },
    ],
    captions: [
      "Operations overview with project health, approval status and items requiring attention.",
      "Site portfolio with status, progress, package count and assigned crew, filterable by market and stage.",
      "Close-out template configuration: sections, required photo counts and checklist items.",
      "Platform administration for customers, engineers, storage limits, email and markets.",
      "Independent package revisions generated for a single site.",
      "Package workspace with stage timeline, documents, site details and open issues.",
      "Stage completion alongside the revision ledger of approvals, discards and drafts.",
      "Post-completion photography with per-image annotations.",
      "Scope-of-work reports across draft, review and published states.",
      "On-image annotation for precise equipment references.",
      "Media library with tagging, storage quotas and duplicate detection.",
      "Construction issues with ownership, due dates and visibility controls.",
      "Section-level review comments tracked through to resolution.",
      "Customer portal with package status and review queue, isolated from internal notes.",
      "Change orders by job with line items, totals and recorded customer decisions.",
      "Customer email management with scheduling, cancellation, retry and a full delivery log.",
      "Crew tracking with activity timers, map position and contact details.",
      "Walkthrough videos attached to a scope-of-work report, with sharing status.",
      "Share controls for enabling, revoking and replacing a public video link.",
      "Recipient view of a shared video, with no login and no project data exposed.",
      "Issue record with photo and video evidence alongside the discussion thread.",
    ],
    // Index 0 is deliberately absent: it is already the hero image above, so
    // listing it here would render the same screenshot twice.
    showcaseGroups: [
      { label: "Platform", items: [1, 2, 3] },
      { label: "Close-out packages", items: [4, 5, 6, 7] },
      { label: "Scope of work", items: [8, 9, 10] },
      { label: "Scope of Work: video sharing", items: [17, 18, 19, 20] },
      { label: "Collaboration", items: [11, 12, 13] },
      { label: "Commercial & delivery", items: [14, 15, 16] },
    ],
  },
  "ccms": {
    headlineSplit: ["CLIENT CONTACT", "MANAGEMENT SYSTEM"],
    tagline:
      "Enterprise CRM for a hierarchical sales organization, combining territory-scoped access, approval-driven sales pipelines, revenue-target allocation, and quote-to-email workflows.",
    descriptor: "Multi-Tier CRM · Sales Automation · Enterprise Operations",
    problem:
      "A multi-level sales organization (Rep → Manager → Director → VP → President → CFO → CEO) relied on spreadsheets for client tracking, lacked reliable territory-scoped access to client records, routed leads manually, and had no enforced mechanism for allocating revenue targets through the reporting hierarchy without risk of over-allocation.",
    systemSummary:
      "Engineered a Laravel + React CRM around a recursive reporting hierarchy that drives authorization, territory propagation, and pipeline visibility. Built approval-gated sales workflows, a target-allocation engine with double-spend protection, and a quote → approval → numbered PDF → email lifecycle.",
    roleIntro:
      "Led backend architecture across authorization, territory management, target allocation, integrations, and document workflows.",
    roleBullets: [
      {
        label: "Hierarchical territory access control",
        text: "Implemented company, state and city permissions that propagate through the reporting structure. Revocation cascades across the full subtree within a single transaction.",
      },
      {
        label: "Revenue target allocation engine",
        text: "Developed target distribution across seven reporting levels with double-allocation prevention, protection for consumed budgets and a complete audit trail.",
      },
      {
        label: "Quote-to-order workflow",
        text: "Built two-stage quote approval with lock-protected sequential numbering, automated PDF generation and email delivery, eliminating duplicate quote numbers under concurrent use.",
      },
      {
        label: "High-volume contact import",
        text: "Engineered a chunked pipeline for 20,000+ row spreadsheets with phone normalization, state inference from area codes and a review queue for incomplete records.",
      },
    ],
    capabilities: [
      {
        num: "01",
        title: "Pipeline approvals",
        desc: "Deals route to the current direct manager, resolved at runtime.",
      },
      { num: "02", title: "Document delivery", desc: "Branded PDF generation with automatic ZIP batching." },
      {
        num: "03",
        title: "Directory synchronization",
        desc: "Signed user updates between the CRM and the SSO platform.",
      },
    ],
    captions: [
      "Executive dashboard with quarterly revenue, annual trend and organization size.",
      "Reporting hierarchy that governs permissions, approvals and data visibility.",
      "Revenue target distribution from company level through each reporting tier.",
      "Manager view of team targets, achievement and remaining allocation.",
      "Generated sales, open pipeline and pending approvals compared across representatives.",
      "Sales pipeline with deal value, ownership and approval status.",
      "Approved sales reporting with filters and export.",
      "Quote register with two-stage approval status.",
      "Territory rules defined by company, state and city.",
      "Client organization chart identifying decision makers and stakeholders.",
      "Contact management with bulk import and export.",
      "Contact record with complete interaction history.",
      "Sales representative dashboard with scheduled follow-ups and pending actions.",
      "Follow-up schedule with client contact details.",
      "Team action items with ownership, due dates and status.",
      "Automatically recorded call and email activity.",
    ],
    showcaseGroups: [
      { label: "Targets and hierarchy", items: [1, 2, 3, 4] },
      { label: "Pipeline and quotes", items: [5, 6, 7] },
      { label: "Accounts and territories", items: [8, 9, 10, 11] },
      { label: "Sales representative workspace", items: [12, 13, 14, 15] },
    ],
  },
  "enterprise-single-sign-on": {
    headlineSplit: ["ENTERPRISE UNIFIED", "SINGLE SIGN-ON"],
    tagline:
      "Centralized identity and access platform enabling secure cross-domain authentication, role provisioning, JWT lifecycle management, and TOTP multi-factor security.",
    descriptor:
      "Identity & Access Management · Zero-Trust Security · OAuth 2.0",
    problem:
      "Managing user identities and credentials across disparate internal and partner applications created severe administrative overhead, delayed employee onboarding, and introduced critical security blind spots.",
    systemSummary:
      "Architected a centralized OAuth 2.0 and JWT identity hub fortified with Google TOTP 2FA, automated domain request workflows, and cross-application session synchronization.",
    roleIntro:
      "Security Architect & Full-Stack Lead: Designed cryptographic token lifecycles, zero-trust access control, and real-time monitoring governance.",
    roleBullets: [
      {
        label: "Custom OAuth 2.0 authorization server",
        text: "Implemented the authorization-code flow with PKCE, ten-minute code expiry, RS256-signed access tokens and hashed, rotating refresh tokens, without a third-party OAuth server package.",
      },
      {
        label: "Multi-factor authentication and lockout policy",
        text: "Integrated TOTP authentication with encrypted secrets, organization-wide enforcement and progressive lockouts after repeated failed attempts.",
      },
      {
        label: "Approval-based access provisioning",
        text: "Designed a request and approval workflow that grants application-level permissions and synchronizes each decision through signed updates with status confirmation.",
      },
      {
        label: "Large-scale site data import",
        text: "Built a batched pipeline for 200-column telecom spreadsheets with stable memory usage, upsert handling and row-level error reporting.",
      },
    ],
    capabilities: [
      {
        num: "01",
        title: "Token revocation",
        desc: "Immediate session invalidation through token blacklisting.",
      },
      {
        num: "02",
        title: "User synchronization",
        desc: "HMAC-signed account updates across connected applications.",
      },
      { num: "03", title: "Email verification", desc: "Signed-link verification before access is granted." },
    ],
    captions: [
      "Unified application launcher available after a single authentication.",
      "Per-user, per-application access management.",
      "Access request queue with administrator approval.",
      "Administration dashboard with user, session and application activity.",
      "Registry of applications connected to the identity platform.",
      "Telecom site access application with background import monitoring.",
    ],
    showcaseGroups: [
      { label: "Access control", items: [1, 2] },
      { label: "Administration", items: [3, 4] },
      { label: "Connected application", items: [5] },
    ],
  },
  "genealogy-saas-platform": {
    headlineSplit: ["GENEALOGY ARCHIVAL", "SAAS PLATFORM"],
    tagline:
      "Collaborative genealogy platform combining interactive family trees, historical records, OCR data extraction, intelligent matching, and subscriptions.",
    descriptor: "Collaborative Graph · Archival Systems · OCR & Fuzzy Matching",
    problem:
      "Family history researchers struggle with fragmented archives, incompatible record schemas, and manual transcription bottlenecks when organizing generational lineages.",
    systemSummary:
      "Built a collaborative genealogy SaaS integrating automated historical record fetching, OCR document text extraction, and real-time family tree synchronization.",
    roleIntro:
      "Lead Backend Developer: Architected collaborative family-graph and archival schemas, OCR extraction pipelines, and live collaborative graph traversal.",
    roleBullets: [
      {
        label: "Graph-based authorization",
        text: "Developed a five-role access model that resolves editable branches through a single breadth-first traversal, eliminating per-person permission queries.",
      },
      {
        label: "Federated archive search and OCR",
        text: "Integrated local records, the US National Archives and OpenArch into a parallel search. Tesseract OCR and Google Gemini extract people and relationships from scanned documents.",
      },
      {
        label: "Weighted record matching",
        text: "Implemented match scoring across names, dates, places and gender, with a claim-and-approval step before any profiles are linked.",
      },
      {
        label: "Subscription billing and communication",
        text: "Unified Stripe and PayPal behind a common billing interface covering plans, storage limits and webhooks, supported by a real-time messaging and support service.",
      },
    ],
    capabilities: [
      { num: "01", title: "GEDCOM import and export", desc: "Queued processing with duplicate detection." },
      {
        num: "02",
        title: "Administration panel",
        desc: "Users, plans, moderation, help content and campaigns.",
      },
      { num: "03", title: "Collaborative editing", desc: "Shared trees with branch-level permissions." },
    ],
    captions: [
      "Member dashboard with family trees, people tracked and recent additions.",
      "Interactive five-generation family tree with timeline and zoom controls.",
      "Geographic life journey visualized on an interactive globe.",
      "Person profile with life timeline and family relationships.",
      "Archive search results with timeline distribution and match quality.",
      "Archive record with source details, scanned pages and text extraction.",
      "Collaborator management with four permission tiers.",
      "GEDCOM import and export for data portability.",
      "Administration dashboard with user, subscription and storage metrics.",
      "User management with approval state, engagement and trial status.",
      "Consolidated subscription management for Stripe and PayPal.",
      "Release management with subscriber notifications.",
    ],
    showcaseGroups: [
      { label: "Family tree", items: [1, 2, 3] },
      { label: "Archive search and matching", items: [4, 5] },
      { label: "Collaboration and import", items: [6, 7] },
      { label: "Administration", items: [8, 9, 10, 11] },
    ],
  },
  zametrix: {
    headlineSplit: ["ZAMETRIX REAL ESTATE", "DATA INTELLIGENCE"],
    tagline:
      "Full-stack property intelligence platform combining market data, investment analysis, location intelligence, property comparison, and business workflows.",
    descriptor: "PropTech Intelligence · Market Analytics · Role Governance",
    problem:
      "Real estate investment decisions suffer from unstructured market data, lack of reliable location comparison metrics, and unmoderated agent listings lacking verified transaction histories.",
    systemSummary:
      "Architected a multi-role intelligence portal with administrative data verification pipelines, location pulse analytics, and integrated CRM lead handling.",
    roleIntro:
      "Full-Stack Architect: Engineered the REST API layer, Spatie RBAC governance, market analytics algorithms, and React frontend.",
    roleBullets: [
      {
        label: "Market intelligence aggregation",
        text: "Modelled field surveys as snapshots across 17 related tables and aggregated them into demand, supply, market velocity and rental-yield indicators by property type.",
      },
      {
        label: "Weighted location scoring",
        text: "Developed side-by-side comparison of up to four locations, combining infrastructure, amenities and price trends into a 0–100 score with a confidence rating.",
      },
      {
        label: "Multi-role moderation workflow",
        text: "Implemented separate workflows for administrators, partners, agents and visitors, with one-time-code verification, auto-saved drafts and mandatory review before publication.",
      },
      {
        label: "Targeted cache invalidation and reporting",
        text: "Built dependency-based cache invalidation compatible with stores that lack tag support, along with downloadable PDF comparison reports.",
      },
    ],
    capabilities: [
      {
        num: "01",
        title: "Lead management",
        desc: "Enquiry assignment, status tracking and interaction history.",
      },
      {
        num: "02",
        title: "Partner onboarding",
        desc: "Email verification followed by administrator approval.",
      },
      { num: "03", title: "Bulk import", desc: "Housing society data from Excel or CSV with verification." },
    ],
    captions: [
      "Location intelligence report with price trend, demand indicators and overall score.",
      "Comparison of four locations across key metrics, with a recommendation.",
      "Complete location report covering price history, infrastructure, legal status and nearby amenities.",
    ],
    showcaseGroups: [
      { label: "Market intelligence", items: [1, 2] },
    ],
  },
  "shipment-tracker": {
    headlineSplit: ["SHIPMENT TRACKER &", "INVENTORY SYSTEM"],
    tagline:
      "Telecom logistics platform managing shipment lifecycles, item-level inventory, automated email processing, installation workflows, and operational tracking.",
    descriptor:
      "Logistics & Inventory · IMAP Email Automation · Finite State Machine",
    problem:
      "Logistics and engineering teams relied heavily on manual data entry to extract shipment manifests from unstructured supplier emails, leading to delayed records, missing parts, and operational blind spots.",
    systemSummary:
      "Engineered an automated data pipeline connecting directly to IMAP mailboxes, parsing unstructured email notifications, and managing item-level inventory through a stateful logistics engine.",
    roleIntro:
      "Backend Systems Architect: Engineered automated IMAP ingestion, 7-stage finite state machines, and operational dashboards.",
    roleBullets: [
      {
        label: "Automated vendor email ingestion",
        text: "Engineered an IMAP pipeline that polls every minute, deduplicates by message ID and normalizes more than 30 header and 15 line-item column variations into structured records.",
      },
      {
        label: "Guarded nine-state shipment lifecycle",
        text: "Implemented controlled state transitions from notice to installation. Manual corrections are locked against subsequent automated updates.",
      },
      {
        label: "Out-of-order event handling",
        text: "Designed placeholder records for shipment notices received before their parent order, with automatic reconciliation when the order arrives.",
      },
      {
        label: "Real-time notifications",
        text: "Implemented server-sent updates that release the session lock early, preventing long-lived connections from blocking concurrent requests.",
      },
    ],
    capabilities: [
      { num: "01", title: "Item-level inventory", desc: "Ten quantity states tracked per line item." },
      { num: "02", title: "Delivery evidence", desc: "Photos and documents attached to each shipment." },
      { num: "03", title: "Failure alerting", desc: "Notifications for email processing errors." },
    ],
    captions: [
      "Operations dashboard with shipment volume, transit status and exceptions.",
      "Email automation log with processing status, attempts and retry controls.",
      "Mailbox configuration and approved vendor list.",
      "Shipment record generated from a vendor email, including routing and line items.",
      "Missing-parts report comparing shipped and received quantities.",
      "Technician directory for equipment assignment.",
      "Manual document intake for shipments received outside the email workflow.",
    ],
    showcaseGroups: [
      { label: "Email automation", items: [1, 2] },
      { label: "Shipment tracking", items: [3, 4] },
      { label: "Administration and intake", items: [5, 6] },
    ],
  },
  "ai-assistant-platform": {
    headlineSplit: ["AI ASSISTANT", "AUTOMATION PLATFORM"],
    tagline:
      "Personal R&D system pairing Laravel and FastAPI for workspace-scoped Pinecone RAG, request/response voice pipelines, signed Meta WhatsApp Cloud API webhooks, and human-agent handoff.",
    descriptor: "Personal R&D · Laravel + FastAPI · Workspace-Scoped Vector RAG",
    problem:
      "Connecting large language models to business knowledge bases breaks down quickly when retrieval is not scoped per workspace, deleted files linger in vector indexes, and automated replies lack clear handoff thresholds to human operators.",
    systemSummary:
      "Separated core workspace management, Spatie RBAC, 2FA, and per-business usage metering in Laravel from retrieval and voice compute in a dedicated Python/FastAPI service behind a React operational dashboard.",
    roleIntro:
      "Independent R&D Engineer: Designed the Laravel + FastAPI split, workspace-scoped Pinecone RAG sync, signed WhatsApp webhook flow, and human-handoff state transitions.",
    roleBullets: [
      {
        label: "Laravel + FastAPI Service Separation",
        text: "Separated workspace administration, Spatie RBAC, 2FA, channel connection flows, and conversation inbox state in Laravel from RAG retrieval and voice synthesis in a dedicated Python/FastAPI service.",
      },
      {
        label: "Workspace-Scoped Pinecone RAG & Sync",
        text: "Built an end-to-end document ingestion pipeline that parses uploaded files, splits text into overlapping semantic chunks, embeds into workspace-scoped Pinecone indexes, and purges vectors cleanly on document deletion.",
      },
      {
        label: "Voice AI Pipeline (STT → RAG → TTS)",
        text: "Engineered a request/response voice pipeline chaining Deepgram/Whisper speech-to-text transcription, RAG-grounded LLM generation, and ElevenLabs/OpenAI base64 audio synthesis.",
      },
      {
        label: "Signed WhatsApp Webhooks, Human Handoff & Metering",
        text: "Integrated Meta WhatsApp Cloud API webhooks with X-Hub-Signature-256 verification, keyword and confidence-threshold human handoff (takeover, return-to-AI, resolve), and per-business daily usage, cost, and latency metering against plan limits.",
      }
    ],
    capabilities: [
      {
        num: "01",
        title: "Laravel + FastAPI Split",
        desc: "Laravel core business API and inbox state paired with an asynchronous Python/FastAPI AI service.",
      },
      {
        num: "02",
        title: "Workspace-Scoped RAG Sync",
        desc: "Chunking, embedding, and deletion sync keeping Pinecone retrieval isolated per business workspace.",
      },
      {
        num: "03",
        title: "Voice STT/TTS Pipeline",
        desc: "Deepgram/Whisper speech-to-text and ElevenLabs/OpenAI text-to-speech chained through RAG context.",
      },
      {
        num: "04",
        title: "Signed WhatsApp Webhooks",
        desc: "Meta WhatsApp Cloud API ingestion verified with X-Hub-Signature-256 and routed into the live inbox.",
      },
      {
        num: "05",
        title: "Human-Agent Handoff",
        desc: "Keyword and confidence-threshold triggers supporting operator takeover, return-to-AI, and resolution.",
      },
      {
        num: "06",
        title: "Daily Usage & Cost Metering",
        desc: "Per-business daily usage, token cost, and response-latency metering enforced against plan limits with Spatie RBAC and 2FA.",
      },
    ],
    captions: [
      "The public entry point states the product in one line - reduce workload, capture leads, run it on WhatsApp autopilot - then qualifies the claim: it answers questions instantly, captures leads automatically, and hands complex conversations to a person when they matter.",
      "The operator's view opens on the numbers that decide whether the automation is working: revenue attributed, conversation ability, funnel health out of five, and average response time, over a usage timeline you can bound by day, week, month or all time.",
      "The Brain is the retrieval layer. Uploaded documents are listed with their size and indexing state, so a file that has not been embedded yet is visible as such rather than silently answering from nothing.",
      "Documents is where the source material is managed - file, size, type, indexing status and chunk count per row - with storage usage shown against the plan limit and a downloadable usage report.",
      "Three channels, three independent connect states. Here WhatsApp Business is unconnected while Instagram Direct and Facebook Messenger are connected, which is the point: reach is assembled per channel rather than assumed.",
      "The inbox is where the pipeline becomes visible. A real conversation runs alongside the persona list and the contact profile, so what the assistant answered, and to whom, is readable without leaving the thread.",
      "Two-factor authentication, password changes and active sessions are managed from one place, with a single control to sign every device out.",
    ],
    showcaseGroups: [
      { label: "Knowledge & performance", items: [1, 2, 3] },
      { label: "Channels & conversations", items: [4, 5] },
      { label: "Workspace access", items: [6] },
    ],
  },
  "samsung-migration": {
    headlineSplit: ["SAMSUNG NETWORK", "MIGRATION & DIAGRAMS"],
    tagline:
      "Circuit paths in, a printable network topology out — and a record of which fields were derived rather than typed.",
    descriptor: "Telecom Infrastructure · Data Extraction · Performance",
    problem:
      "Circuit paths arrive as long, undocumented strings in several inconsistent formats, and migrating a site meant mapping hundreds of them to physical router ports by hand. The mapping was slow, error-prone, and left no record of which fields were derived rather than entered — so a mistake in the spreadsheet was indistinguishable from a deliberate value until it reached the field.",
    systemSummary:
      "A Laravel 12 API behind a React 19 front end. Uploaded port files are parsed asynchronously with a config-driven, priority-ordered regex engine that scores its own confidence and logs formats it cannot yet handle, so new variants are added as configuration rather than code. Extracted values cascade into a 48-field network record through three port-mapping services, each auto-set field recording its source, timestamp and user. A virtualized grid keeps the 42-column record set editable, and the same data renders as a colour-coded topology that exports to PDF and Excel or prints as physical labels.",
    roleIntro:
      "Full-Stack Engineer. Built the extraction pipeline and the port-mapping services that cascade derived values into a network record, designed the provenance tracking that records where every auto-set field came from, and built the React front end — the virtualized assignment grid and the topology renderer. Also built the print bridge that drives label printers from the browser.",
    roleBullets: [
      {
        label: "Configuration-driven extraction engine",
        text: "Developed priority-ordered parsing patterns with confidence scoring and logging of unmatched formats, allowing new variants to be supported primarily through configuration.",
      },
      {
        label: "Derived-data provenance",
        text: "Recorded the source, timestamp and triggering user for every rule-populated value, separating automated data from manual entry.",
      },
      {
        label: "Virtualized 42-column data grid",
        text: "Built an editable port-assignment grid with row virtualization, inline editing and optimistic updates to remain responsive on large datasets.",
      },
      {
        label: "Hardware printing integration",
        text: "Developed a .NET service connecting the web application to Brother label printers through an authenticated API.",
      },
    ],
    capabilities: [
      { num: "01", title: "Port mapping", desc: "Radio port deduplication and unit assignment by node ID." },
      { num: "02", title: "Cascading fields", desc: "Dependent values populated from a single edit." },
      { num: "03", title: "Export formats", desc: "PDF, Excel and printed equipment labels." },
    ],
    captions: [
      "Generated network topology with colour-coded router ports and radio units.",
      "Migration projects with uploaded port files and processing status.",
      "Imported circuit paths prior to field extraction.",
      "Port-assignment grid populated by mapping rules and editable inline.",
    ],
    showcaseGroups: [
      { label: "Migration workflow", items: [1, 2, 3] },
    ],
  },
  "job-portal": {
    headlineSplit: ["RECRUITMENT &", "ONBOARDING PORTAL"],
    tagline:
      "End-to-end recruitment platform covering job publishing, candidate applications, document-heavy onboarding and employee administration — with external SSO identity sync and a live analytics layer.",
    descriptor: "Recruitment Platform · Document Onboarding · SSO Identity Sync",
    problem:
      "Hiring spans two audiences: candidates finding and applying for roles, and a back office publishing jobs, reviewing applicants and collecting the certifications and policies a hire must complete before they can start. Split across a job board, an inbox and a folder of documents, nothing holds a single record of where a candidate stands or which hire is cleared to work.",
    systemSummary:
      "A Laravel monolith with Blade and Tailwind on the front and an external AuthCenter for identity. Applications move through a six-state pipeline with queued notifications; documents, certifications and policy acknowledgments are tracked per user and per job with an audit trail; and a computed onboarding percentage drives both the hire-facing progress bar and the admin dashboard, which is built from session-deduplicated visits resolved through cached geolocation.",
    roleIntro:
      "Full-Stack Developer across the recruitment modules, the document-and-onboarding pipeline, the AuthCenter integration and the analytics behind the admin dashboard.",
    roleBullets: [
      {
        label: "Six-stage applicant pipeline",
        text: "Built application tracking with queued notifications at each transition and validation that blocks duplicate applications and submissions to expired positions.",
      },
      {
        label: "Document and compliance management",
        text: "Implemented document assignment by employee and position, approval workflows, certification expiry tracking and auditable policy acknowledgements.",
      },
      {
        label: "Computed onboarding progress",
        text: "Derived completion status from assigned, submitted and acknowledged requirements, giving new hires and administrators a consistent measure.",
      },
      {
        label: "Enterprise SSO integration",
        text: "Integrated centralized authentication with HMAC-verified user synchronization and queued status updates, isolating user requests from identity-provider latency.",
      },
      {
        label: "Recruitment analytics",
        text: "Developed session-deduplicated visit tracking and cached geolocation to report conversion, demand and applicant distribution without per-request API calls.",
      },
    ],
    capabilities: [
      { num: "01", title: "Job lifecycle", desc: "Draft, publication, duplication and scheduled expiry." },
      { num: "02", title: "Social authentication", desc: "Google sign-in for external candidates." },
      { num: "03", title: "Image optimization", desc: "Automated compression to a 300 KB target." },
    ],
    captions: [
      "Recruitment analytics covering visits, applications, conversion and applicant location.",
      "Candidate management with application stage, skills, résumé and documents.",
      "Job management with candidate volume, salary and publication status.",
      "Hiring dashboard with monthly job activity and application distribution.",
      "Public job board with location, date and category filters.",
    ],
    // Index 0 is deliberately absent: it is already the hero image above, so
    // listing it here would render the same screenshot twice.
    showcaseGroups: [
      { label: "Recruitment operations", items: [1, 2, 3, 4] },
    ],
  },
  "outreach-telemetry-saas": {
    headlineSplit: ["B2B EMAIL", "OUTREACH SAAS"],
    note: "Client name and product screens are withheld under NDA. The diagram represents part of the backend implementation.",
    flow: {
      title: "Tracked-link event processing",
      steps: [
        {
          label: "Request validation",
          detail: "The link signature is verified, so forged or altered links are never counted.",
        },
        {
          label: "Signal collection",
          detail: "User agent, network, time since send and related activity from the same source.",
        },
        {
          label: "Classification",
          detail: "A human, bot or unknown verdict is stored with its supporting reason.",
        },
        {
          label: "Atomic persistence",
          detail: "Compare-and-swap on a single record per event prevents duplicate counts.",
        },
        { label: "Sequence progression", detail: "Only verified human activity advances the contact." },
      ],
    },
    roleBullets: [
      {
        label: "Bot-aware engagement tracking",
        text: "Engineered event classification using scanner signatures, timing and historical behaviour, separating automated security activity from genuine recipient engagement.",
      },
      {
        label: "Engagement reporting",
        text: "Developed contact-level activity timelines with verdict, device and location data, server-side filtering, deep links and CSV export.",
      },
      {
        label: "Sequence automation engine",
        text: "Implemented cadence-based scheduling with lease-protected jobs, idempotent activation, circuit breaking and a 12-month schedule preview.",
      },
      {
        label: "Conditional follow-up control",
        text: "Built hold-and-resume logic that defers touchpoints until human engagement is confirmed, with bot suppression and automatic removal of unengaged contacts.",
      },
      {
        label: "Multi-tenant workspaces and seat billing",
        text: "Delivered role-based workspaces with mailbox-level permissions. Stripe checkout, webhooks and invitations are serialized per workspace to keep billing and membership consistent.",
      },
      {
        label: "Pre-send content analysis",
        text: "Developed a spam-risk engine with inline highlights and suggested alternatives. Optional SpamAssassin scanning is isolated by a circuit breaker.",
      },
    ],
    capabilities: [
      {
        num: "01",
        title: "Lead and inbox management",
        desc: "Reply assignment, lead stages, notes and ownership transfer.",
      },
      { num: "02", title: "Member invitations", desc: "Expiry, resend, decline and in-app acceptance." },
      { num: "03", title: "Execution history", desc: "Per-run records with sending attribution." },
      { num: "04", title: "Sequence integrity", desc: "Completed sequences locked as read-only." },
      { num: "05", title: "Notifications", desc: "Scoped to each workspace." },
      { num: "06", title: "Next.js interface", desc: "Frontend development for the features above." },
    ],
  },
  "pinpoint": {
    headlineSplit: ["PINPOINT", ""],
    flow: {
      title: "From request capture to CI enforcement",
      steps: [
        { label: "Capture", detail: "Every query in the request is recorded with its originating file and line." },
        {
          label: "Fingerprint",
          detail: "Queries that differ only in bound values are normalized to one signature.",
        },
        {
          label: "Classify",
          detail: "Repetition is identified as an N+1, a missing cache or unknown, with a suggested fix.",
        },
        { label: "Compare", detail: "Current results are evaluated against a baseline from the main branch." },
        { label: "Enforce", detail: "A non-zero exit code blocks the merge in CI." },
      ],
    },
    roleBullets: [
      {
        label: "Low-overhead instrumentation",
        text: "Benchmarked at approximately 0.3 ms for a request with ten queries. Writes are deferred until after the response, and source tracing is limited to local and test environments.",
      },
      {
        label: "Non-intrusive framework integration",
        text: "Chains to existing lazy-loading violation handlers rather than replacing them, preserving application behaviour.",
      },
      {
        label: "Cross-version test matrix",
        text: "Validated through GitHub Actions on Linux and Windows, PHP 8.2 to 8.5 and Laravel 12 and 13, against lowest and latest supported dependencies.",
      },
    ],
    capabilities: [
      {
        num: "01",
        title: "pinpoint:report",
        desc: "Route-level p50, p95 and p99, peak memory and N+1 flags in terminal or JSON format.",
      },
      { num: "02", title: "pinpoint:check", desc: "CI gate for N+1 queries and route performance budgets." },
      { num: "03", title: "pinpoint:diff", desc: "Branch comparison against a saved baseline." },
    ],
    captions: [
      "Terminal report ranking routes by latency, with N+1 detection and interactive query inspection.",
      "Project website with command reference and CI setup documentation.",
    ],
    showcaseGroups: [{ label: "Project website", items: [1] }],
  },
};

export { caseStudiesData };
