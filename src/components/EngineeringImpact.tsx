import { ArrowRight } from 'lucide-react';
import { projects } from '@/data/projects';
import { withBase } from '@/lib/base';

interface Achievement {
  title: string;
  detail: string;
  /** Project the claim comes from; the row links to its case study. */
  slug: string;
}

/**
 * Résumé style: the system, then an action verb, the method and the outcome.
 * Every mechanism was checked in the project's code. No percentages: none of
 * them were measured in a way that could be shown.
 */
const achievements: Achievement[] = [
  {
    title: 'Centralized identity platform',
    detail:
      'Designed and implemented an OAuth 2.0 authorization server with PKCE, RS256-signed tokens, two-factor authentication and refresh-token rotation, unifying access across internal applications.',
    slug: 'enterprise-single-sign-on',
  },
  {
    title: 'Large-scale document generation',
    detail:
      'Engineered server-side pagination and an isolated rendering queue for PDF packages of 300+ photos, raising a previous limit of around 50 images.',
    slug: 'close-out-package-system',
  },
  {
    title: 'Concurrency-safe seat billing',
    detail:
      'Serialized Stripe checkout, webhooks and team invitations behind a per-workspace distributed lock, keeping billing and membership consistent under concurrent changes.',
    slug: 'outreach-telemetry-saas',
  },
  {
    title: 'Bot-aware engagement tracking',
    detail:
      'Built an event-classification pipeline that separates recipients from security scanners, with atomic MongoDB writes that prevent duplicate events and false follow-ups.',
    slug: 'outreach-telemetry-saas',
  },
  {
    title: 'Automated logistics ingestion',
    detail:
      'Developed an IMAP pipeline that converts vendor email into structured shipment records, with deduplication and reconciliation of out-of-order messages.',
    slug: 'shipment-tracker',
  },
  {
    title: 'Hierarchical access control',
    detail:
      'Implemented territory permissions across seven reporting levels, with cascading revocation of an entire subtree in a single transaction.',
    slug: 'ccms',
  },
  {
    title: 'Graph-based authorization',
    detail:
      'Designed a five-role permission model that resolves editable family-tree branches in one breadth-first traversal, eliminating per-person queries.',
    slug: 'genealogy-saas-platform',
  },
  {
    title: 'Open-source performance tooling',
    detail:
      'Created and published Pinpoint, a Laravel package that detects N+1 queries and enforces performance budgets in CI.',
    slug: 'pinpoint',
  },
];

const EngineeringImpact = () => {
  return (
    <section
      id="impact"
      className="w-full flex flex-col items-start pt-22.5 lg:pt-30 pb-10 scroll-mt-18 sm:scroll-mt-24"
    >
      <h2 className="text-[34px] xs:text-[38px] sm:text-[64px] lg:text-[84px] font-bold text-white text-left leading-[100%] tracking-normal font-display">
        KEY <br />
        <span className="text-ghost">ACHIEVEMENTS</span>
      </h2>

      <ul className="w-full grid grid-cols-1 @xl:grid-cols-2 gap-x-10 mt-7 sm:mt-10">
        {achievements.map((item) => {
          const project = projects.find((p) => p.slug === item.slug);
          return (
            <li
              key={item.title}
              className="flex flex-col items-start border-t border-white/10 py-5 sm:py-6"
            >
              <h3 className="text-[17px] sm:text-[18.5px] font-semibold text-white leading-[130%] font-display text-balance">
                {item.title}
              </h3>
              <p className="mt-2 text-[14px] sm:text-[14.5px] leading-[160%] text-muted font-inter text-pretty">
                {item.detail}
              </p>
              {project && (
                <a
                  href={withBase(`/projects/${project.slug}/`)}
                  className="group mt-auto pt-3 inline-flex items-center gap-1.5 text-[13px] font-medium text-orange hover:text-white transition-colors font-inter"
                >
                  {project.title}
                  <ArrowRight
                    size={14}
                    strokeWidth={2.2}
                    aria-hidden="true"
                    className="transition-transform duration-150 group-hover:translate-x-0.5"
                  />
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default EngineeringImpact;
