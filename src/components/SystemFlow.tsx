import type { EngineeringCaseStudy } from '@/data/caseStudies';

/**
 * How one request moves through a system, as an ordered line of steps:
 * left to right on wide screens, top to bottom on phones. Uses the same
 * dot-and-line as the experience timeline on the home page.
 */
export default function SystemFlow({
  flow,
  className = '',
}: {
  readonly flow: NonNullable<EngineeringCaseStudy['flow']>;
  readonly className?: string;
}) {
  return (
    <figure
      className={`w-full rounded-xl border border-white/10 bg-white/[0.025] px-5 py-6 sm:px-7 sm:py-8 ${className}`}
    >
      <figcaption className="text-[17px] sm:text-[20px] font-semibold leading-[130%] text-white font-display text-balance">
        {flow.title}
      </figcaption>
      <ol className="mt-7 flex flex-col lg:grid lg:auto-cols-fr lg:grid-flow-col">
        {flow.steps.map((step, i) => {
          const last = i === flow.steps.length - 1;
          return (
            <li key={step.label} className="relative pl-7 pb-7 last:pb-0 lg:pl-0 lg:pt-7 lg:pb-0 lg:pr-6">
              {!last && (
                <span
                  aria-hidden="true"
                  className="absolute left-1.25 top-3 bottom-0 w-px bg-white/20 lg:left-0 lg:right-0 lg:top-1.25 lg:bottom-auto lg:h-px lg:w-full"
                />
              )}
              <span
                aria-hidden="true"
                className={`absolute left-0 top-1.5 size-2.75 rounded-full lg:top-0 ${
                  last ? 'bg-orange ring-4 ring-orange/15' : 'bg-[#8f8a88]'
                }`}
              />
              <p className="text-[15px] font-semibold leading-[135%] text-white font-display">{step.label}</p>
              <p className="mt-1.5 text-[13.5px] leading-[155%] text-muted font-inter text-pretty">{step.detail}</p>
            </li>
          );
        })}
      </ol>
    </figure>
  );
}
