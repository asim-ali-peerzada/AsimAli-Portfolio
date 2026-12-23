import { Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { withBase } from "@/lib/base";

const socialLinks = [
  {
    href: "https://github.com/asim-ali-peerzada",
    label: "GitHub",
    icon: FaGithub,
    external: true,
  },
  {
    href: "https://www.linkedin.com/in/the-asimali",
    label: "LinkedIn",
    icon: FaLinkedinIn,
    external: true,
  },
  {
    href: "mailto:asimalipeerzada@gmail.com",
    label: "Email",
    icon: Mail,
    external: false,
  },
];

/**
 * Compact mobile identity strip rendered above HeroContent on <1024px viewports
 * so the headline, value proposition, and primary CTAs land above the fold
 * on 390px screens instead of sitting below a stacked portrait card.
 */
export const MobileIdentityBar = () => {
  return (
    <div className="w-full rounded-2xl p-3 sm:p-4 bg-[#F3F1ED] border border-black/8 text-canvas flex items-center justify-between gap-2 sm:gap-3">
      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
        <div className="w-11 h-11 sm:w-13 sm:h-13 rounded-xl overflow-hidden shrink-0 bg-[#1B1E22] ring-1 ring-black/8">
          <img
            src={withBase("/images/my-headshot/croped-mine.webp")}
            alt="Asim Ali"
            width={52}
            height={52}
            className="w-full h-full object-cover object-top filter contrast-[1.12] brightness-[1.02]"
            style={{ objectPosition: "center 12%" }}
          />
        </div>

        <div className="min-w-0">
          <p className="text-[16px] sm:text-[18px] font-extrabold leading-tight tracking-[-0.03em] font-display text-canvas truncate">
            Asim Ali
          </p>
          <div className="flex items-center gap-1 mt-0.5">
            <MapPin size={12} className="text-[#C84718] shrink-0" aria-hidden="true" />
            <p className="text-[11.5px] sm:text-[12px] font-inter font-medium text-[#4A4745] whitespace-nowrap">
              Punjab, Pakistan
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
        {socialLinks.map((link) => {
          const Icon = link.icon;
          return (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              aria-label={link.label}
              className="w-9.5 h-9.5 sm:w-11 sm:h-11 rounded-lg flex items-center justify-center text-[#C84718] hover:text-canvas hover:bg-black/5 transition-colors"
            >
              <Icon size={18} />
            </a>
          );
        })}
      </div>
    </div>
  );
};

const LeftPortraitCard = () => {
  return (
    <div className="relative w-full max-w-86 h-auto flex flex-col justify-start items-center gap-4 p-5 rounded-2xl box-border bg-[#F3F1ED] border border-black/8 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]">
      {/* 1. Portrait Image Container — 10:9 keeps head+shoulders framed cleanly
          while bringing the Resume CTA above the fold on 1366x768 / 1280x720 laptops. */}
      <div className="relative w-full max-w-76 aspect-[10/9] overflow-hidden flex items-center justify-center shrink-0 rounded-2xl bg-[#1B1E22] ring-1 ring-black/8">
        <img
          src={withBase("/images/my-headshot/croped-mine.webp")}
          alt="Asim Ali"
          width={304}
          height={274}
          fetchPriority="high"
          className="w-full h-full object-cover object-top filter contrast-[1.12] brightness-[1.02]"
          style={{
            objectPosition: "center 12%",
          }}
        />
      </div>

      {/* 2. Identity, Bio & Location */}
      <div className="w-full flex flex-col items-center text-center gap-2">
        {/* Rendered as <p> rather than <h2> so <h1>BACKEND ENGINEER</h1> remains
            the first heading in DOM order. */}
        <p className="text-[28px] font-extrabold leading-[108%] tracking-[-0.04em] font-display text-canvas">
          Asim Ali
        </p>

        <p className="text-[13.5px] font-normal leading-[148%] font-inter max-w-72.5 w-full text-[#4A4745] text-pretty">
          Backend Engineer at Surfiq Technologies, specializing in PHP and
          Laravel. Available for remote and contract roles.
        </p>

        <div className="flex items-center justify-center gap-1.5 pt-0.5">
          <MapPin size={13} className="text-[#C84718] shrink-0" aria-hidden="true" />
          <p className="text-[12px] font-medium font-inter text-[#4A4745]">
            Punjab, Pakistan
          </p>
        </div>
      </div>

      {/* 3. Labeled Resume CTA + Clean Borderless Social Links */}
      <div className="w-full flex flex-col items-center gap-2 pt-0.5">
        <a
          href={withBase("/Asim_Ali_Resume.pdf")}
          download
          className="w-full min-h-11 px-4 rounded-xl inline-flex items-center justify-center font-inter text-[13.5px] font-semibold bg-canvas hover:bg-[#262321] text-white shadow-sm transition-all duration-150 active:scale-[0.98]"
        >
          Download Resume (PDF)
        </a>

        <div className="w-full flex items-center justify-center gap-3">
          {socialLinks.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                aria-label={link.label}
                title={link.label}
                className="w-11 h-11 rounded-lg flex items-center justify-center text-[#C84718] hover:text-canvas hover:bg-black/5 transition-colors duration-150 active:scale-95"
              >
                <Icon size={20} />
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default LeftPortraitCard;
