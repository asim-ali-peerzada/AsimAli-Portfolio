interface ExperienceEntry {
  company: string;
  role: string;
  startYear: string;
  endLabel: string;
  /** Résumé bullets: action verb, system, method, outcome. */
  highlights: string[];
}

const experiences: ExperienceEntry[] = [
  {
    company: 'Surfiq Technologies',
    role: 'Backend Engineer (PHP / Laravel)',
    startYear: '2024',
    endLabel: 'Present',
    highlights: [
      'Architected a centralized OAuth 2.0 identity platform with PKCE, RS256-signed tokens and two-factor authentication, unifying access across internal applications.',
      'Designed and built an enterprise CRM with territory-based access control, revenue-target allocation and quote approval workflows across a seven-level sales hierarchy.',
      'Engineered resumable uploads and queue-based PDF generation for telecom close-out packages of 300+ photos, raising a previous limit of around 50 images.',
      'Automated shipment tracking by parsing vendor email into structured records, with message deduplication and a guarded nine-state lifecycle.',
    ],
  },
  {
    company: 'Independent & Contract Engineering',
    role: 'Backend & Full-Stack Developer',
    startYear: '2023',
    endLabel: 'Present',
    highlights: [
      'Develop Laravel, MongoDB and Next.js features for a US-based B2B outreach platform as part of a wider engineering team.',
      'Delivered multi-tenant workspaces with role-based and mailbox-level permissions, and Stripe seat billing protected against concurrent updates.',
      'Built engagement tracking that classifies human and automated activity, with atomic event persistence and contact-level reporting.',
      'Implemented sequence automation with lease-based scheduling, idempotent activation and circuit breaking.',
    ],
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="w-full flex flex-col items-start pt-22.5 lg:pt-30 pb-10 scroll-mt-18 sm:scroll-mt-24"
    >
      {/* Section Heading */}
      <h2 className="text-[34px] xs:text-[38px] sm:text-[64px] lg:text-[84px] font-bold text-white text-left leading-[100%] tracking-normal font-display">
        PROFESSIONAL <br />
        <span className="text-ghost">EXPERIENCE</span>
      </h2>

      {/* Experience Timeline */}
      <ol className="w-full relative flex flex-col mt-10 sm:mt-14">
        {experiences.map((exp, idx) => {
          const isFirst = idx === 0;
          const isLast = idx === experiences.length - 1;

          return (
            <li
              key={exp.company}
              className={`relative flex items-start gap-4 sm:gap-6 min-w-0 ${
                isLast ? 'pb-0' : 'pb-9 sm:pb-11'
              }`}
            >
              {/* Left Timeline Track */}
              <div
                aria-hidden="true"
                className="relative flex flex-col items-center shrink-0 self-stretch pt-1.5 sm:pt-2"
              >
                {!isLast && (
                  <div className="absolute top-5 -bottom-1.5 sm:top-5.5 sm:-bottom-2 w-px bg-linear-to-b from-orange/75 via-white/28 to-white/22" />
                )}

                <div
                  className={`relative z-10 w-3.5 h-3.5 rounded-full flex items-center justify-center ${
                    isFirst
                      ? 'bg-orange ring-4 ring-orange/15'
                      : 'bg-white/40 border-2 border-canvas'
                  }`}
                >
                  {isFirst && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                </div>
              </div>

              {/* Entry Content — stacks date under role on narrow phones so
                  descriptions keep full readable width instead of squeezing beside the date. */}
              <div className="flex-1 min-w-0 flex flex-col gap-2.5">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6">
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <h3 className="text-[19px] sm:text-[23px] font-semibold text-white leading-[120%] font-display">
                      {exp.company}
                    </h3>
                    <p className="text-[13.5px] sm:text-[15px] font-medium text-orange leading-[135%] font-inter">
                      {exp.role}
                    </p>
                  </div>

                  <p className="shrink-0 text-[12.5px] sm:text-[14px] text-muted font-medium font-inter whitespace-nowrap">
                    <time dateTime={exp.startYear}>{exp.startYear}</time> – {exp.endLabel}
                  </p>
                </div>

                <ul className="mt-1 flex max-w-170 flex-col gap-2.5">
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      className="relative pl-4.5 text-[14px] sm:text-[14.5px] leading-[158%] text-[#B8B0B0] font-inter text-pretty"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-[0.62em] size-1.25 rounded-full bg-orange"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>

      {/* Compact Education Strip */}
      <div className="w-full mt-10 pt-6 border-t border-white/10 flex flex-col gap-2">
        <h3 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-white/65 font-inter">
          Education
        </h3>
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6">
          <div className="flex flex-col gap-0.5 min-w-0">
            <p className="text-[16px] sm:text-[18px] font-semibold text-white leading-[130%] font-display">
              Bachelor of Science in Computer Science
            </p>
            <p className="text-[13.5px] sm:text-[14.5px] text-muted leading-[145%] font-inter">
              The Islamia University of Bahawalpur, Pakistan
            </p>
          </div>
          <time
            dateTime="2024"
            className="shrink-0 text-[12.5px] sm:text-[14px] text-muted font-medium font-inter whitespace-nowrap"
          >
            2024
          </time>
        </div>
      </div>
    </section>
  );
};

export default Experience;
