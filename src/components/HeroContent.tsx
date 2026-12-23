import { withBase } from "@/lib/base";

const specialties = ["PHP & Laravel", "MySQL & MongoDB", "REST APIs", "Workflow Automation"];

const highlights = [
  {
    title: "3+ Years",
    label: "Production engineering",
    detail:
      "Enterprise platforms at Surfiq Technologies and contract delivery for a US-based B2B SaaS product.",
  },
  {
    title: "Business Systems",
    label: "Identity, CRM, operations",
    detail:
      "Centralized SSO for internal enterprise applications, a seven-level enterprise CRM and telecom construction platforms.",
  },
  {
    title: "Workflow Automation",
    label: "Queues, documents, email",
    detail:
      "Resumable media uploads, PDF generation from 300+ photos and automated email ingestion.",
  },
];

const HeroContent = () => {
  return (
    <section id="hero" className="w-full flex flex-col items-start pt-0 pb-2">
      {/* Main Display Heading.
          The specialization kicker lives inside <h1> so primary stack keywords
          carry semantic weight while keeping the visual lead systems-first. */}
      <h1
        className="entrance-anim text-[40px] sm:text-[68px] lg:text-[84px] xl:text-[94px] font-bold text-white leading-[100%] tracking-tight font-display"
        style={{ animationDelay: "0.02s" }}
      >
        BACKEND <br />
        <span className="text-ghost">ENGINEER</span>
        <span className="mt-3.5 sm:mt-4.5 block text-[11px] sm:text-[13.5px] font-medium uppercase tracking-[0.08em] sm:tracking-[0.09em] text-white/75 leading-[145%] text-balance">
          {/* Each term stays whole, so a wrapped line never starts with a dot. */}
          {specialties.map((term, i) => (
            <span key={term}>
              <span className="whitespace-nowrap">
                {term}
                {i < specialties.length - 1 && " ·"}
              </span>{" "}
            </span>
          ))}
        </span>
      </h1>

      <p
        className="entrance-anim text-[15px] sm:text-[16px] text-[#B8B0B0] leading-[155%] font-normal font-inter max-w-166 mt-4 sm:mt-5 w-full text-pretty"
        style={{ animationDelay: "0.05s" }}
      >
        Backend engineer specializing in PHP and Laravel, delivering production
        systems for enterprise and SaaS environments: identity and access
        management, multi-tenant billing, workflow automation and document
        processing. Focused on data integrity, concurrency control and fault
        tolerance in business-critical applications.
      </p>

      {/* Primary + Secondary CTA Row
          Desktop keeps two clean actions (Resume PDF lives right beside this
          column in the sticky LeftPortraitCard). Mobile (< lg) hides the full
          portrait card, so Resume (PDF) appears here with matching button UI. */}
      <div
        className="entrance-anim mt-6 sm:mt-7 flex flex-wrap items-center gap-3 w-full"
        style={{ animationDelay: "0.08s" }}
      >
        <a
          href="#projects"
          className="inline-flex items-center justify-center min-h-11.5 px-5.5 rounded-xl bg-cta hover:bg-[#b23d13] text-white font-inter text-[14.5px] font-semibold shadow-cta transition-all duration-150 active:scale-[0.98]"
        >
          View Production Work
        </a>

        <a
          href="#contact-form-section"
          className="inline-flex items-center justify-center min-h-11.5 px-5 rounded-xl bg-white/6 hover:bg-white/11 border border-white/15 text-white font-inter text-[14.5px] font-medium transition-all duration-150 active:scale-[0.98]"
        >
          Get in Touch
        </a>

        <a
          href={withBase("/Asim_Ali_Resume.pdf")}
          download
          className="lg:hidden inline-flex items-center justify-center min-h-11.5 px-5 rounded-xl bg-white/6 hover:bg-white/11 border border-white/15 text-white font-inter text-[14.5px] font-medium transition-all duration-150 active:scale-[0.98]"
        >
          Resume (PDF)
        </a>
      </div>

      {/* Three Core Pillars — uses `@xl:` / `@2xl:` / `@3xl:` from the
          `@container` column in index.astro so every title stays on a single aligned row. */}
      <div
        className="entrance-anim mt-7 sm:mt-8 pt-6 border-t border-white/10 grid grid-cols-1 @xl:grid-cols-3 gap-4 @xl:gap-4 @2xl:gap-6 @3xl:gap-7 w-full"
        style={{ animationDelay: "0.11s" }}
      >
        {highlights.map((item) => (
          <div
            key={item.title}
            className="flex flex-col justify-start min-w-0 p-3.5 @xl:p-0 rounded-xl @xl:rounded-none bg-white/3 @xl:bg-transparent border border-white/8 @xl:border-none"
          >
            <p className="text-[19px] @xl:text-[15.5px] @2xl:text-[17.5px] @3xl:text-[19.5px] font-bold text-white leading-[115%] tracking-tight font-display whitespace-nowrap">
              {item.title}
            </p>
            <p className="text-[11px] uppercase tracking-[0.07em] text-orange font-semibold font-display mt-1.5">
              {item.label}
            </p>
            <p className="text-[13px] text-muted leading-[145%] font-inter mt-1.5 text-pretty">
              {item.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HeroContent;
