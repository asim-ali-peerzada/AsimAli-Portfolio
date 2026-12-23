import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import type { GalleryItem } from '@/data/caseStudies';
import { withBase } from '@/lib/base';
import { countScreens, type GallerySection } from '@/lib/gallery';
import SectionHeading from './SectionHeading';

/**
 * Full-screen screenshot viewer.
 *
 * The showcase screenshots are dense admin tables; at inline width a lot of the
 * interface is unreadable. Clicking a frame opens it at viewport scale with the
 * surrounding UI dimmed behind it. Next and Previous walk through every
 * screenshot in page order, across sections, and Escape closes.
 */
function Lightbox({
  items,
  labels,
  index,
  onClose,
  onNavigate,
}: {
  readonly items: GalleryItem[];
  /** Section name of each item, shown next to the counter. */
  readonly labels: string[];
  readonly index: number;
  readonly onClose: () => void;
  readonly onNavigate: (nextIndex: number) => void;
}) {
  const count = items.length;
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Native <dialog> + showModal() supplies the top layer, the background
  // inertness, focus containment and Escape-to-close that a hand-rolled
  // role="dialog" overlay has to re-implement — and usually gets wrong.
  useEffect(() => {
    const dlg = dialogRef.current;
    if (dlg && !dlg.open) dlg.showModal();
  }, []);

  // Escape is handled natively, so the dialog closes itself without React
  // knowing. Mirror that back — otherwise the parent still thinks it is open,
  // the page stays scroll-locked, and the next open() is a no-op on an
  // element that is already closed.
  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    const sync = () => onClose();
    dlg.addEventListener('close', sync);
    return () => dlg.removeEventListener('close', sync);
  }, [onClose]);

  // Arrow keys page through the gallery; Escape is handled natively.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') onNavigate((index + 1) % count);
      else if (e.key === 'ArrowLeft') onNavigate((index - 1 + count) % count);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, count, onNavigate]);

  // Freeze the page behind the overlay so scroll doesn't leak through.
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  const item = items[index];
  const step = (delta: number) => onNavigate((index + delta + count) % count);

  return (
    <dialog
      ref={dialogRef}
      aria-label={`Screenshot ${index + 1} of ${count}`}
      className="fixed inset-0 z-50 m-0 h-full max-h-none w-full max-w-none flex flex-col border-0 bg-black/90 p-0 text-white backdrop-blur-sm"
    >
      {/* Click-to-dismiss sits on a real button rather than on the <dialog>
          itself, so it carries native semantics and keyboard activation. It is
          transparent, sits behind the content, and is removed from the tab
          order because Escape and the labelled close button already provide
          the accessible way out. */}
      <button
        type="button"
        onClick={onClose}
        tabIndex={-1}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full cursor-zoom-out"
      />

      <div className="flex items-center justify-between px-4 py-3 sm:px-6">
        <p className="relative text-[13px] text-white/70 font-inter">
          <span className="font-semibold text-white">{labels[index]}</span>
          <span className="ml-2.5 tabular-nums">
            {index + 1} of {count}
          </span>
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close viewer"
          className="inline-flex size-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-colors hover:bg-white/10 hover:text-white relative"
        >
          <X size={18} strokeWidth={2} />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 pb-2 sm:px-10 sm:pb-4">
        <img
          src={withBase(item.src)}
          alt={item.caption || 'Screenshot'}
          decoding="async"
          className="max-h-full w-auto max-w-full object-contain"
        />

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous screenshot"
              className="absolute left-2 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-colors hover:bg-white/10 hover:text-white sm:left-4"
            >
              <ChevronLeft size={20} strokeWidth={2} />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next screenshot"
              className="absolute right-2 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-colors hover:bg-white/10 hover:text-white sm:right-4"
            >
              <ChevronRight size={20} strokeWidth={2} />
            </button>
          </>
        )}
      </div>

      {item.caption && (
        <p className="mx-auto max-w-180 px-4 pb-6 text-center text-[13px] leading-[160%] text-white/70 font-display">
          {item.caption}
        </p>
      )}
    </dialog>
  );
}

/**
 * Every screenshot of a project, on the page, in named sections.
 *
 * These used to sit behind pill tabs, which hid most of them: a visitor saw the
 * first group and assumed that was all. Now nothing is hidden. The links at the
 * top only jump down the page.
 */
export default function Showcase({
  gallery,
  sections,
  title,
}: {
  readonly gallery: GalleryItem[];
  readonly sections: GallerySection[];
  readonly title: string;
}) {
  // One list in page order, so the viewer can continue into the next section.
  const order = sections.flatMap((s) => s.items);
  const labels = sections.flatMap((s) => s.items.map(() => s.label));
  const [zoom, setZoom] = useState<number | null>(null);

  return (
    <section id="screens" className="mt-18 flex flex-col scroll-mt-24">
      <SectionHeading>Product screens</SectionHeading>

      {sections.length > 1 && (
        <nav aria-label="Screenshot sections" className="mt-5">
          <p className="text-[14.5px] text-muted font-inter">
            {countScreens(order.length)} in {sections.length} areas. Select one to enlarge it.
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-white/12 bg-white/4 px-3 text-[13px] font-medium text-white/85 transition-colors hover:border-white/25 hover:text-white font-inter"
                >
                  {s.label}
                  <span className="tabular-nums text-muted">{s.items.length}</span>
                  <ArrowDown size={13} strokeWidth={2.2} aria-hidden="true" className="text-orange" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {sections.map((s) => (
        <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="mt-10 scroll-mt-24">
          <h3
            id={`${s.id}-title`}
            className="flex items-baseline gap-3 text-[19px] sm:text-[21px] font-semibold text-white font-display"
          >
            {s.label}
            <span className="text-[13px] font-normal text-muted font-inter">
              {countScreens(s.items.length)}
            </span>
          </h3>

          <div className="mt-4 grid grid-cols-1 gap-x-5 gap-y-8 md:grid-cols-2">
            {s.items.map((n, i) => {
              const item = gallery[n];
              // An odd count leads with one full-width screen, so no row is half empty.
              const wide = i === 0 && s.items.length % 2 === 1;
              return (
                <figure key={item.src} className={`flex flex-col gap-3 ${wide ? 'md:col-span-2' : ''}`}>
                  <button
                    type="button"
                    onClick={() => setZoom(order.indexOf(n))}
                    aria-label={`Enlarge: ${item.caption || `${s.label}, screen ${i + 1}`}`}
                    className="group relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-white/10 bg-white/2 transition-colors hover:border-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange"
                  >
                    <img
                      src={withBase(item.src)}
                      alt={`${title}: ${item.caption}`}
                      width={item.width}
                      height={item.height}
                      loading="lazy"
                      decoding="async"
                      className="block w-full h-auto"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-2.5 right-2.5 inline-flex size-8 items-center justify-center rounded-lg border border-white/20 bg-black/75 text-white transition-colors group-hover:bg-cta"
                    >
                      <Maximize2 size={14} strokeWidth={2.2} />
                    </span>
                  </button>
                  {item.caption && (
                    <figcaption className="max-w-180 text-[14.5px] leading-[158%] text-[#B8B0B0] font-inter text-pretty">
                      {item.caption}
                    </figcaption>
                  )}
                </figure>
              );
            })}
          </div>
        </section>
      ))}

      {zoom !== null && (
        <Lightbox
          items={order.map((n) => gallery[n])}
          labels={labels}
          index={zoom}
          onClose={() => setZoom(null)}
          onNavigate={setZoom}
        />
      )}
    </section>
  );
}
