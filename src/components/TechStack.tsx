interface SkillGroup {
  id: string;
  category: string;
  skills: string[];
}

/**
 * Core daily production stack elevated subtly so recruiters lock onto
 * primary hiring keywords within 3 seconds. Core items lead their rows.
 */
const CORE_SKILLS = new Set([
  'PHP',
  'Laravel',
  'MySQL',
  'MongoDB',
  'Redis',
  'OAuth 2.0 / SSO',
  'RBAC & Graph ABAC',
  'TypeScript',
  'React',
]);

/**
 * Every pill below is verified in shipped repositories or client production work.
 * Generic baseline concepts (HTML, CSS, OOP, SOLID) and low-signal tools
 * (Postman, Bootstrap) are excluded.
 */
const skillGroups: SkillGroup[] = [
  {
    id: 'tech-cat-backend',
    category: 'Backend',
    skills: [
      'PHP',
      'Laravel',
      'REST APIs',
      'Queues & Horizon',
      'Eloquent ORM',
      'Modular Monoliths',
      'Python',
      'FastAPI',
    ],
  },
  {
    id: 'tech-cat-database',
    category: 'Database & Performance',
    skills: [
      'MySQL',
      'MongoDB',
      'Redis',
      'Chunked Batch Processing',
      'Query Optimization',
      'Pinecone Vector DB',
      'N+1 Remediation',
    ],
  },
  {
    id: 'tech-cat-security',
    category: 'Security & Access Control',
    skills: [
      'OAuth 2.0 / SSO',
      'RBAC & Graph ABAC',
      'PKCE (S256)',
      'JWT (RS256)',
      'TOTP 2FA',
      'HMAC-SHA256',
      'Laravel Sanctum',
    ],
  },
  {
    id: 'tech-cat-integrations',
    category: 'AI & Integrations',
    skills: [
      'RAG Pipelines',
      'Google Gemini API',
      'Tesseract OCR',
      'WhatsApp Cloud API',
      'Microsoft Graph API',
      'Stripe & PayPal',
      'IMAP Parsing',
      'Pusher / WebSockets',
    ],
  },
  {
    id: 'tech-cat-devops',
    category: 'Tools & DevOps',
    skills: [
      'Git & GitHub',
      'GitHub Actions (CI/CD)',
      'Browsershot (Chromium)',
      'PHPUnit / Pest',
      'Playwright',
      'PHPStan / Larastan',
      'Docker (Sail)',
      'Linux',
    ],
  },
  {
    id: 'tech-cat-frontend',
    category: 'Frontend',
    skills: [
      'TypeScript',
      'React',
      'Next.js',
      'Inertia.js',
      'JavaScript',
      'Laravel Blade',
      'Tailwind CSS',
    ],
  },
];

const TechStack = () => {
  return (
    <section
      id="tech-stack"
      className="w-full flex flex-col items-start pt-22.5 lg:pt-30 pb-10 scroll-mt-18 sm:scroll-mt-24"
    >
      <h2 className="text-[34px] xs:text-[38px] sm:text-[64px] lg:text-[84px] font-bold text-white text-left leading-[100%] tracking-normal font-display">
        TECHNOLOGY <br />
        <span className="text-ghost">STACK</span>
      </h2>

      {/* Matches the dark ledger surface of Projects' archive panel.
          Uses @xl container breakpoint so both 768px tablets and desktop
          viewports render cleanly side-by-side with 1-line category labels. */}
      <div className="w-full flex flex-col mt-9 sm:mt-12 rounded-2xl border border-white/12 bg-white/[0.015] divide-y divide-white/8">
        {skillGroups.map((group) => (
          <div
            key={group.id}
            className="flex flex-col @xl:flex-row @xl:gap-6 px-4 sm:px-5 py-4 sm:py-4.5 min-w-0"
          >
            <h3
              id={group.id}
              className="text-[13.5px] font-semibold text-orange leading-[130%] font-inter shrink-0 @xl:w-48 @xl:pt-1"
            >
              {group.category}
            </h3>

            <ul
              aria-labelledby={group.id}
              className="flex flex-wrap gap-1.5 mt-2.5 @xl:mt-0 min-w-0"
            >
              {group.skills.map((skill) => {
                const isCore = CORE_SKILLS.has(skill);
                return (
                  <li
                    key={skill}
                    className={`inline-flex items-center justify-center max-w-full min-h-7 rounded-md border px-2.5 py-1 text-[12px] sm:text-[12.5px] leading-none font-inter ${
                      isCore
                        ? 'border-white/22 bg-white/[0.09] text-white font-semibold'
                        : 'border-white/10 bg-white/[0.04] text-white/85 font-medium'
                    }`}
                  >
                    {skill}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TechStack;
