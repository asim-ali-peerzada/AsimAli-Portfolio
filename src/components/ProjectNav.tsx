import { ArrowLeft, ArrowRight } from 'lucide-react';
import { projects } from '@/data/projects';
import { withBase } from '@/lib/base';

const CARD =
  'group flex flex-col gap-1.5 sm:gap-2 min-w-0 rounded-xl sm:rounded-2xl border border-white/10 bg-white/3 p-4 sm:p-5 transition-colors hover:border-white/20 hover:bg-white/5';
const LABEL = 'text-[11px] font-semibold uppercase tracking-widest text-dim font-display';
const TITLE =
  'flex items-center gap-1.5 text-[14px] sm:text-[15px] font-medium text-muted group-hover:text-white transition-colors font-display min-w-0 max-w-full';

/** Previous / next case study. Wraps around, so neither side is ever empty. */
export default function ProjectNav({ slug }: { readonly slug: string }) {
  const index = projects.findIndex((p) => p.slug === slug);
  const prev = projects.at(index - 1)!;
  const next = projects[(index + 1) % projects.length];

  return (
    <nav
      aria-label="More case studies"
      className="w-full mt-16 sm:mt-20 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4"
    >
      <a href={withBase(`/projects/${prev.slug}/`)} className={CARD}>
        <span className={LABEL}>Previous</span>
        <span className={TITLE}>
          <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" className="shrink-0" />
          <span className="truncate">{prev.title}</span>
        </span>
      </a>
      <a href={withBase(`/projects/${next.slug}/`)} className={`${CARD} sm:items-end sm:text-right`}>
        <span className={LABEL}>Next</span>
        <span className={TITLE}>
          <span className="truncate">{next.title}</span>
          <ArrowRight size={16} strokeWidth={2} aria-hidden="true" className="shrink-0" />
        </span>
      </a>
    </nav>
  );
}
