import type { ReactNode } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import type { Project } from '@/data/projects';
import { caseStudiesData, type EngineeringCaseStudy, type GalleryItem } from '@/data/caseStudies';
import { withBase } from '@/lib/base';
import type { GallerySection } from '@/lib/gallery';
import SectionHeading from './SectionHeading';
import SystemFlow from './SystemFlow';

/**
 * Case-study body, ordered for someone skimming: what it is, a picture of it,
 * the problem next to the approach, then what I built with the headings down
 * the left so they can be read on their own.
 *
 * Renders to static HTML. The one interactive part, the screenshot viewer, is
 * passed in as `showcase` so it can hydrate on its own.
 */

function Fact({ label, children }: { readonly label: string; readonly children: ReactNode }) {
  return (
    <div className="min-w-0">
      <dt className="text-[13px] text-muted font-inter">{label}</dt>
      <dd className="mt-1 text-[15px] font-medium leading-[140%] text-white font-display">{children}</dd>
    </div>
  );
}

/** Merge the bespoke narrative with shared project fields. */
function buildCaseStudy(project: Project): EngineeringCaseStudy {
  const known = caseStudiesData[project.slug];

  if (known) {
    return {
      ...known,
      // Shared project data wins for anything it has richer coverage of.
      problem: project.problem || known.problem,
      systemSummary: project.solution || known.systemSummary,
    };
  }

  // Projects without authored copy still render in the same structure.
  return {
    headlineSplit: [project.title.toUpperCase(), 'CASE STUDY'],
    problem: project.problem || '',
    systemSummary: project.solution || project.overview || '',
    roleBullets: [],
    capabilities: (project.highlights || []).map((h, i) => ({
      num: String(i + 1).padStart(2, '0'),
      title: h.split(':')[0]?.trim() || `Capability ${i + 1}`,
      desc: h.includes(':') ? h.split(':').slice(1).join(':').trim() : h,
    })),
  };
}

/** Split "Lead: rest" so the lead can be set in bold. */
function splitLead(text: string): { lead: string; text: string } {
  const idx = text.indexOf(':');
  if (idx === -1) return { lead: '', text };
  return { lead: text.slice(0, idx).replace(/\.$/, ''), text: text.slice(idx + 1).trim() };
}

interface ProjectCaseStudyProps {
  readonly project: Project;
  /** Opening screenshot. Absent for client work that cannot be shown. */
  readonly hero?: GalleryItem;
  /** Screenshot sections further down the page, used for the links to them. */
  readonly sections?: GallerySection[];
  readonly showcase?: ReactNode;
}

export default function ProjectCaseStudy({
  project,
  hero,
  sections = [],
  showcase,
}: ProjectCaseStudyProps) {
  const cs = buildCaseStudy(project);
  const shortTitle = project.title.split(' (')[0].split(' — ')[0].split(': ')[0];
  const displayTitle =
    cs.headlineSplit.filter(Boolean).join(' ') || project.title.toUpperCase();

  // The few decisions that characterise the work; smaller parts go under "Additional capabilities".
  const built = cs.roleBullets.length
    ? cs.roleBullets.map((b) => ({ lead: b.label, text: b.text }))
    : (project.highlights ?? []).map(splitLead);

  const capabilities = project.coreCapabilities ?? project.tags ?? [];
  const lead = project.overview || cs.systemSummary;
  const moreScreens = sections.reduce((n, s) => n + s.items.length, 0);

  const jumps = [
    ...(cs.problem ? [{ id: 'problem', label: 'Challenge and solution' }] : []),
    ...(built.length ? [{ id: 'built', label: 'What I built' }] : []),
    ...(moreScreens
      ? [{ id: 'screens', label: `${moreScreens} more ${moreScreens === 1 ? 'screen' : 'screens'}` }]
      : []),
  ];

  return (
    <div className="w-full flex flex-col">
      <header className="w-full">
        <h1 className="text-[36px] sm:text-[60px] lg:text-[72px] font-bold text-white leading-[102%] tracking-[-0.02em] font-display text-balance">
          {displayTitle}
        </h1>
        {lead && (
          <p className="mt-6 max-w-200 text-[17px] sm:text-[20px] leading-[155%] text-white/85 font-inter text-pretty">
            {lead}
          </p>
        )}
        {project.links && (
          <ul className="mt-7 flex flex-wrap gap-2.5">
            {project.links.map((link, i) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-11.5 items-center gap-1.5 rounded-xl px-5 text-[14.5px] font-semibold text-white transition-colors font-inter ${
                    i === 0
                      ? 'bg-cta hover:bg-[#b23d13]'
                      : 'border border-white/15 bg-white/6 hover:bg-white/11'
                  }`}
                >
                  {link.label}
                  <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        )}
      </header>

      <dl className="mt-9 grid gap-x-10 gap-y-5 border-t border-white/12 pt-6 sm:grid-cols-2 lg:grid-cols-[auto_auto_auto_minmax(0,1fr)]">
        {project.roleTitle && <Fact label="Role">{project.roleTitle}</Fact>}
        {project.platform && <Fact label="Type">{project.platform}</Fact>}
        {project.year && <Fact label="Year">{project.year}</Fact>}
        {capabilities.length > 0 && <Fact label="Core capabilities">{capabilities.join(', ')}</Fact>}
      </dl>

      {/* Opening figure: a real screenshot, or the system diagram where the
          client's screens cannot be shown. */}
      {hero ? (
        <figure className="mt-9 w-full">
          <img
            src={withBase(hero.src)}
            alt={hero.caption || `${shortTitle}: application interface`}
            width={hero.width}
            height={hero.height}
            decoding="async"
            fetchPriority="high"
            className="w-full h-auto rounded-xl border border-white/10 bg-white/2"
          />
          {hero.caption && (
            <figcaption className="mt-3 max-w-180 text-[14px] leading-[160%] text-muted font-inter text-pretty">
              {hero.caption}
            </figcaption>
          )}
        </figure>
      ) : (
        cs.flow && <SystemFlow flow={cs.flow} className="mt-9" />
      )}
      {cs.note && (
        <p className="mt-3 max-w-180 text-[14px] leading-[160%] text-muted font-inter">{cs.note}</p>
      )}

      {jumps.length > 1 && (
        <nav aria-label="On this page" className="mt-6">
          <ul className="flex flex-wrap gap-x-7 gap-y-1">
            {jumps.map((j) => (
              <li key={j.id}>
                <a
                  href={`#${j.id}`}
                  className="group inline-flex min-h-11 items-center gap-1.5 text-[14.5px] font-medium text-white/85 transition-colors hover:text-white font-inter"
                >
                  {j.label}
                  <ArrowDown
                    size={15}
                    strokeWidth={2.2}
                    aria-hidden="true"
                    className="text-orange transition-transform duration-150 group-hover:translate-y-0.5"
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {(cs.problem || cs.systemSummary) && (
        <section id="problem" className="mt-14 grid gap-x-14 gap-y-10 scroll-mt-24 md:grid-cols-2">
          {[
            { title: 'Challenge', text: cs.problem },
            { title: 'Solution', text: cs.systemSummary },
          ]
            .filter((c) => c.text)
            .map((c) => (
              <div key={c.title}>
                <SectionHeading>{c.title}</SectionHeading>
                <p className="mt-4 text-[16px] leading-[168%] text-white/75 font-inter text-pretty">
                  {c.text}
                </p>
              </div>
            ))}
        </section>
      )}

      {hero && cs.flow && (
        <section className="mt-16">
          <SectionHeading>How it works</SectionHeading>
          <SystemFlow flow={cs.flow} className="mt-6" />
        </section>
      )}

      {built.length > 0 && (
        <section id="built" className="mt-18 scroll-mt-24">
          <SectionHeading>What I built</SectionHeading>
          <ul className="mt-6 border-b border-white/12">
            {built.map((b) => (
              <li
                key={b.lead || b.text.slice(0, 32)}
                className="grid gap-x-14 gap-y-2.5 border-t border-white/12 py-6 sm:py-7 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
              >
                {b.lead && (
                  <h3 className="text-[19px] sm:text-[22px] font-semibold leading-[128%] tracking-[-0.01em] text-white font-display text-balance">
                    {b.lead}
                  </h3>
                )}
                <p className="text-[15.5px] leading-[165%] text-[#B8B0B0] font-inter text-pretty md:pt-0.5">
                  {b.text}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {cs.capabilities.length > 0 && (
        <section id="scope" className="mt-16 scroll-mt-24">
          <SectionHeading>Additional capabilities</SectionHeading>
          <ul className="mt-6 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
            {cs.capabilities.map((c) => (
              <li key={c.title}>
                <h3 className="text-[16px] font-semibold leading-snug text-white font-display">{c.title}</h3>
                <p className="mt-1.5 text-[14.5px] leading-[158%] text-[#B8B0B0] font-inter text-pretty">{c.desc}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {showcase}
    </div>
  );
}
