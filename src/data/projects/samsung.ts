/**
 * Samsung Network Migration & Diagrams — internal telecom tooling.
 *
 * Every technical claim here was checked against the source at
 * /mnt/workspace/Surfiq-Tech/samsung before being written. Two figures from the
 * original analysis doc were corrected and are deliberately NOT used:
 * `NetworkRecord` has 48 fillable fields (not "60+") and the port-assignment
 * grid declares 42 columns (not "60+"). The extraction engine is rule-based
 * regex, not ML, and the app is single-tenant with no websockets.
 */
export const samsungMigration = {
  title: 'Samsung Network Migration & Diagrams',
  badge: 'Production · Enterprise',
  description:
    'Internal telecom tooling parsing Samsung circuit paths, auto-assigning router and VDU ports, and rendering printable network topologies.',
  niche:
    'Telecom infrastructure tooling for 4G to 5G small-cell migration — circuit-path extraction, port assignment, and network diagramming.',
  image:
    "/images/samsung/v2/network-diagram.webp",
  tags: ['Regex Extraction', 'Port Auto-Mapping', 'Virtualized Grid', 'Hardware Print Bridge'],
  coreCapabilities: [
    'Regex Extraction',
    'Port Auto-Mapping',
    'Virtualized Grid',
    'Hardware Print Bridge',
  ],
  slug: 'samsung-migration',
  // Set the real year(s) before publishing, e.g. "2025" or "2025 - 2026".
  // Left blank on purpose: an unverified date on a public CV is worse than none.
  // Repo commit history is a starting point, not the answer - confirm with the user.
  year: "",
  overview:
    "An internal engineering platform supporting 4G-to-5G small-cell migration. It converts circuit-path spreadsheets into validated port assignments and printable network diagrams.",
  problem:
    "Circuit paths were supplied in several inconsistent text formats and mapped manually to router ports. Data-entry errors were indistinguishable from valid values until field deployment.",
  solution:
    "Implemented a rule-based extraction engine that scores confidence and populates a 48-field network record. Engineers review and correct the results in an editable grid, which also drives the topology diagram.",
  // Short display values for the case-study header. The long-form `role`
  // paragraph stays for the "What I built" section.
  roleTitle: "Backend & Full-Stack Engineer",
  platform: "5G Network Migration & Hardware Tooling",
  role:
    'Full-Stack Engineer. Built the Laravel extraction pipeline and the three port-mapping services that cascade derived values into a network record, designed the provenance tracking that records where every auto-set field came from, and built the React front end — including the virtualized port-assignment grid and the topology diagram renderer. Also built the print bridge that drives Brother label printers from the browser.',
  highlights: [
    'Circuit Path Extraction Engine: A config-driven regex engine with priority-ordered patterns that scores each extraction for confidence, falls back to a secondary parser for unknown formats, and logs what it could not parse so new variants become configuration instead of a code change.',
    'Cascading Auto-Population with Provenance: Editing one field derives the rest through three mapping services, and every auto-set value records its source, timestamp and the user who triggered it — so derived data is never mistaken for entered data.',
    'Virtualized Port Assignment Grid: A 42-column grid over large record sets, virtualized for scroll performance with inline editing, deferred input state and optimistic saves, plus a column-visibility control so engineers see the fields their task needs.',
    'Port Mapping Intelligence: Radio ports are deduplicated with an explicit removed-value sentinel, and VDU quadrants are assigned cyclically from the gNodeB ID, with circuit-path keywords mapped to their CA, BMC and OAM ports.',
    'Cross-Stack Label Printing: The browser cannot drive a label printer directly, so a small .NET service sits between — authenticating to the Laravel API with a service token, then driving the Brother SDK over COM interop to print equipment labels.',
  ],
  // Read in the order the work happens: open a project, read what extraction
  // produced, correct it on the assignment grid, then render and print.
  screenshots: [
    '/images/samsung/v2/network-diagram.webp',
    '/images/samsung/v2/projects.webp',
    '/images/samsung/v2/parsed-records.webp',
    '/images/samsung/v2/port-assignment.webp',
  ],
};
