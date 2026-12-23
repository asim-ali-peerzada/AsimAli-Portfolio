import { ArrowRight } from 'lucide-react';
import { FEATURED_COUNT, projects, type Project } from '@/data/projects';
import { withBase } from '@/lib/base';

function ProjectBadge({ badge }: { readonly badge?: string }) {
  if (!badge) return null;

  return (
    <span
      className="w-fit max-w-full inline-flex items-center rounded-full border border-white/14 bg-white/5 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white/75 font-inter whitespace-nowrap"
    >
      {badge}
    </span>
  );
}

function FeaturedProjectRow({ project }: { readonly project: Project }) {
  return (
    <a
      href={withBase(`/projects/${project.slug}/`)}
      className="group flex items-start gap-3 sm:gap-6 rounded-2xl border border-white/8 hover:border-white/18 bg-white/[0.015] hover:bg-white/[0.04] p-4 sm:p-5 transition-colors duration-150"
    >
      {/* Hidden on phones, where it would squeeze the text into a narrow column. */}
      <div className="hidden sm:block w-58 aspect-[8/5] rounded-xl overflow-hidden shrink-0 bg-[#1B1E22] border border-white/10">
        <img
          src={project.thumb ?? project.image}
          alt=""
          width={560}
          height={350}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-top"
        />
      </div>

      <div className="flex flex-col gap-1.5 flex-1 min-w-0">
        <ProjectBadge badge={project.badge} />

        <h3 className="text-[19px] sm:text-[21px] font-semibold text-white leading-[120%] tracking-[-0.01em] font-display mt-0.5 text-balance">
          {project.title}
        </h3>

        <p className="text-[14px] sm:text-[14.5px] text-muted leading-[150%] font-inter text-pretty">
          {project.description}
        </p>

        {project.tags && project.tags.length > 0 && (
          <ul className="flex flex-wrap gap-1.5 mt-1.5">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="text-[11.5px] font-medium text-white/85 bg-white/6 border border-white/12 rounded-md px-2 py-0.5 font-inter"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>

      <ArrowRight
        size={20}
        strokeWidth={2.2}
        aria-hidden="true"
        className="shrink-0 mt-1 text-orange transition-transform duration-150 group-hover:translate-x-1"
      />
    </a>
  );
}

function CompactProjectRow({ project }: { readonly project: Project }) {
  return (
    <a
      href={withBase(`/projects/${project.slug}/`)}
      className="group flex items-start justify-between gap-4 px-4 sm:px-5 py-3.5 sm:py-4 hover:bg-white/[0.035] transition-colors duration-150"
    >
      <div className="flex flex-col gap-1 min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <h4 className="text-[16px] sm:text-[17px] font-semibold text-white leading-[125%] font-display">
            {project.title}
          </h4>
          <ProjectBadge badge={project.badge} />
        </div>
        <p className="text-[13.5px] sm:text-[14px] text-muted leading-[145%] font-inter text-pretty max-w-155">
          {project.description}
        </p>
      </div>

      <ArrowRight
        size={17}
        strokeWidth={2.2}
        aria-hidden="true"
        className="shrink-0 mt-1 text-orange transition-transform duration-150 group-hover:translate-x-1"
      />
    </a>
  );
}

const Projects = () => {
  const featured = projects.slice(0, FEATURED_COUNT);
  const others = projects.slice(FEATURED_COUNT);

  return (
    <section
      id="projects"
      className="w-full flex flex-col items-start pt-22.5 lg:pt-30 pb-10 scroll-mt-18 sm:scroll-mt-24"
    >
      <h2 className="text-[34px] xs:text-[38px] sm:text-[64px] lg:text-[84px] font-bold text-white text-left leading-[100%] tracking-normal font-display">
        RECENT <br />
        <span className="text-ghost">PROJECTS</span>
      </h2>

      <div className="w-full flex flex-col gap-3.5 mt-9 sm:mt-12">
        {featured.map((project) => (
          <FeaturedProjectRow key={project.slug} project={project} />
        ))}
      </div>

      {others.length > 0 && (
        <div className="w-full mt-9">
          <h3 className="text-[17px] sm:text-[19px] font-semibold text-white font-display mb-3.5">
            More systems
          </h3>
          <div className="w-full rounded-2xl border border-white/8 bg-white/[0.015] divide-y divide-white/8 overflow-hidden">
            {others.map((project) => (
              <CompactProjectRow key={project.slug} project={project} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
