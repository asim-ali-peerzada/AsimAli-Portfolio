import { ArrowLeft } from 'lucide-react';
import { withBase } from '@/lib/base';

/** Back link shared by every page that is not the home page. */
export default function BackToHome({
  label = 'Back to home',
  href = '/',
  className = 'mb-9 sm:mb-10',
}: {
  readonly label?: string;
  readonly href?: string;
  readonly className?: string;
}) {
  return (
    <a
      href={withBase(href)}
      className={`group inline-flex items-center gap-2 py-1.5 text-[13.5px] text-muted hover:text-white transition-colors w-fit font-display ${className}`}
    >
      <ArrowLeft
        size={16}
        aria-hidden="true"
        className="text-orange group-hover:-translate-x-1 transition-transform"
        strokeWidth={2}
      />
      <span>{label}</span>
    </a>
  );
}
