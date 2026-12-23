/** Open source, so unlike the client work every claim here can be read in the repository. */
export const pinpoint = {
  title: 'Pinpoint',
  badge: 'Open source',
  description:
    "Open-source Laravel package that profiles queries per request, traces N+1 issues to their source line and enforces performance budgets in CI.",
  niche: 'Laravel performance profiler with N+1 detection and a CI gate',
  image: '/images/thumbs/pinpoint.webp',
  thumb: '/images/thumbs/pinpoint.webp',
  tags: ['PHP 8.2+', 'Laravel 12 & 13', 'N+1 detection', 'CI gate'],
  coreCapabilities: [
    'N+1 detection',
    'CI gate',
    'Baseline diffs',
    'Per-route p95 & memory',
  ],
  links: [
    { label: 'Visit the Pinpoint site', href: 'https://asim-ali-peerzada.github.io/pinpoint/' },
    { label: 'Source on GitHub', href: 'https://github.com/asim-ali-peerzada/pinpoint' },
    { label: 'Packagist', href: 'https://packagist.org/packages/asimali/pinpoint' },
  ],
  slug: 'pinpoint',
  year: '2026',
  overview:
    "An open-source performance package for Laravel that detects inefficient queries during development and prevents regressions from reaching production through automated CI checks.",
  problem:
    "N+1 queries are easily introduced during refactoring and rarely detected by functional tests. A change can raise a route from 2 to 51 queries while every test passes, with the impact visible only under production load.",
  solution:
    "Pinpoint normalizes queries into signatures and analyses bound values to distinguish missing eager loads from missing caches. Bound values are stored only as hashes, and the CI check fails on empty recordings to prevent false passes.",
  roleTitle: 'Author & Maintainer',
  platform: 'Composer package · MIT license',
  highlights: [],
  screenshots: ['/images/pinpoint/terminal-report.webp', '/images/pinpoint/site.webp'],
};
