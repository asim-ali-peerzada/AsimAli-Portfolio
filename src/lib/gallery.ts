import type { GalleryItem, ShowcaseGroup } from '@/data/caseStudies';

export interface GallerySection {
  id: string;
  label: string;
  /** Indices into the gallery, in display order. */
  items: number[];
}

/**
 * Named screenshot sections for one project. The opening screenshot (index 0)
 * is shown at the top of the page, so it is left out. Anything not placed in a
 * group goes into "More screens", so a new screenshot can never go missing.
 */
export function gallerySections(
  gallery: GalleryItem[],
  groups: ShowcaseGroup[] = [],
): GallerySection[] {
  const sections = groups
    .map((g) => ({ label: g.label, items: g.items.filter((i) => gallery[i]) }))
    .filter((g) => g.items.length > 0);
  const placed = new Set(sections.flatMap((g) => g.items));
  const rest = gallery.map((_, i) => i).filter((i) => i !== 0 && !placed.has(i));
  if (rest.length > 0) {
    sections.push({ label: sections.length > 0 ? 'More screens' : 'Screens', items: rest });
  }
  return sections.map((s) => ({
    ...s,
    id: `screens-${s.label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`,
  }));
}

export const countScreens = (n: number) => `${n} ${n === 1 ? 'screen' : 'screens'}`;
