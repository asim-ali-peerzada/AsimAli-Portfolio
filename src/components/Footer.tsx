import { Download, Mail } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { withBase } from '@/lib/base';

const Footer = () => {
  return (
    <footer className="w-full border-t border-white/10 bg-canvas py-16 sm:py-20 flex flex-col items-center justify-center">
      <div className="w-full max-w-325 px-5 sm:px-8 flex flex-col items-center text-center min-w-0">
        {/* Brand & Engineering Focus */}
        <div className="flex flex-col items-center gap-1.5">
          <p className="text-[18px] sm:text-[19px] font-semibold text-white font-display">
            Asim Ali
          </p>
          <p className="text-[14px] font-medium text-orange font-display">
            Backend Engineer · PHP &amp; Laravel
          </p>
        </div>

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1 mt-6"
        >
          {[
            { href: "/#projects", label: "Projects" },
            { href: "/#experience", label: "Experience" },
            { href: "/#impact", label: "Achievements" },
            { href: "/#tech-stack", label: "Tech Stack" },
            { href: "/blog/", label: "Blog" },
            { href: "/Asim_Ali_Resume.pdf", label: "Resume" },
            { href: "/#contact-form-section", label: "Contact" },
          ].map((link) => (
            <a
              key={link.href}
              href={withBase(link.href)}
              className="py-1.5 text-[13px] text-muted transition-colors hover:text-white underline-offset-4 no-underline hover:underline hover:decoration-orange"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Strategic Social & Action Links */}
        <div className="flex items-center justify-center flex-wrap gap-1 mt-5">
          <a
            href="https://github.com/asim-ali-peerzada"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex size-11 items-center justify-center rounded-lg text-orange hover:text-white hover:bg-white/6 transition-colors"
            aria-label="GitHub"
          >
            <FaGithub size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/the-asimali"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex size-11 items-center justify-center rounded-lg text-orange hover:text-white hover:bg-white/6 transition-colors"
            aria-label="LinkedIn"
          >
            <FaLinkedinIn size={18} />
          </a>
          <a
            href="mailto:asimalipeerzada@gmail.com"
            className="inline-flex size-11 items-center justify-center rounded-lg text-orange hover:text-white hover:bg-white/6 transition-colors"
            aria-label="Email"
          >
            <Mail size={18} />
          </a>
          <a
            href={withBase('/Asim_Ali_Resume.pdf')}
            download
            className="inline-flex size-11 items-center justify-center rounded-lg text-orange hover:text-white hover:bg-white/6 transition-colors"
            aria-label="Download Resume"
          >
            <Download size={18} />
          </a>
        </div>

        {/* Accessible Copyright Line */}
        <p className="text-[13px] text-zinc-400 font-display mt-8 tracking-wide">
          © {new Date().getFullYear()} Asim Ali · Punjab, Pakistan
        </p>
      </div>
    </footer>
  );
};

export default Footer;
