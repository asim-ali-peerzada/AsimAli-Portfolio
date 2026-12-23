import { aiCustomerSupport as rawAiCustomerSupport } from './ai-customer-support';
import { ccms as rawCcms } from './ccms';
import { closeoutPackageSystem as rawCloseoutPackageSystem } from './closeout-package-system';
import { enterpriseSso as rawEnterpriseSso } from './enterprise-sso';
import { genealogy as rawGenealogy } from './genealogy';
import { jobPortal as rawJobPortal } from './job-portal';
import { outreachTelemetrySaas as rawOutreachTelemetrySaas } from './outreach-telemetry-saas';
import { pinpoint as rawPinpoint } from './pinpoint';
import { samsungMigration as rawSamsungMigration } from './samsung';
import { shipmentTrackerIms as rawShipmentTrackerIms } from './shipment-tracker-ims';
import { zametrix as rawZametrix } from './zametrix';

/**
 * The authored shape of one project. Declared explicitly rather than inferred
 * from the data: `normalizeProject` has to accept the raw objects (where `image`
 * may still be an imported asset rather than a path), so inference would widen
 * every field to `any` and leak that through to every consumer.
 */
export interface Project {
  title: string;
  slug: string;
  badge?: string;
  description: string;
  niche: string;
  /** Always a resolved public path — `normalizeProject` rewrites imported assets. */
  image: string;
  /** Landscape crop (560×350) for the home-page list. */
  thumb?: string;
  tags?: string[];
  coreCapabilities?: string[];
  /** Blank hides the slot on the card. */
  year?: string;
  overview?: string;
  problem?: string;
  solution?: string;
  roleTitle?: string;
  platform?: string;
  role?: string;
  highlights?: string[];
  screenshots?: string[];
  /** Public links — source, package, docs. Private client work has none. */
  links?: { label: string; href: string }[];
}

import { withBase } from '@/lib/base';

function resolveImage(img: unknown): string {
  if (typeof img === 'string') return withBase(img);
  if (img && typeof img === 'object' && 'src' in img) return withBase((img as { src: string }).src);
  return withBase(String(img));
}

function normalizeProject(p: Record<string, unknown>): Project {
  const normalized = { ...p } as unknown as Project;
  if (normalized.image) normalized.image = resolveImage(normalized.image);
  if (normalized.thumb) normalized.thumb = resolveImage(normalized.thumb);
  if (normalized.screenshots && Array.isArray(normalized.screenshots)) {
    normalized.screenshots = normalized.screenshots.map((s) => resolveImage(s));
  }
  return normalized;
}

const aiCustomerSupport = normalizeProject(rawAiCustomerSupport);
const ccms = normalizeProject(rawCcms);
const closeoutPackageSystem = normalizeProject(rawCloseoutPackageSystem);
const enterpriseSso = normalizeProject(rawEnterpriseSso);
const genealogy = normalizeProject(rawGenealogy);
const jobPortal = normalizeProject(rawJobPortal);
const outreachTelemetrySaas = normalizeProject(rawOutreachTelemetrySaas);
const pinpoint = normalizeProject(rawPinpoint);
const samsungMigration = normalizeProject(rawSamsungMigration);
const shipmentTrackerIms = normalizeProject(rawShipmentTrackerIms);
const zametrix = normalizeProject(rawZametrix);

/** How many projects lead the home page with a thumbnail; the rest are listed below them. */
export const FEATURED_COUNT = 6;

/**
 * Ordered for a hiring reader: the strongest production and client systems
 * first, then the open-source package, then the rest.
 */
export const projects: Project[] = [
  closeoutPackageSystem,
  outreachTelemetrySaas,
  enterpriseSso,
  ccms,
  pinpoint,
  genealogy,
  samsungMigration,
  shipmentTrackerIms,
  jobPortal,
  zametrix,
  aiCustomerSupport,
];

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getAllProjectSlugs() {
  return projects.map((p) => p.slug);
}
