/**
 * Single source of truth for project categories.
 *
 * - Array order is the display order everywhere (portfolio, services, footer,
 *   quote form, admin dropdowns).
 * - `key` is stored in `projects.category` (enforced by a DB check constraint)
 *   and doubles as the anchor ID on /portfolio and /services (e.g. #walkways).
 * - Masonry is the only secondary-tier category: shown last and smaller.
 */
export const PROJECT_CATEGORIES = [
  {
    key: 'paver-patios',
    label: 'Paver Patios',
    tier: 'primary',
    /** Used in "Get a quote for …" links. */
    quotePhrase: 'a paver patio',
    // TODO(adrian): confirm wording for all blurbs
    blurb:
      'Paver and natural stone patios built on a properly excavated, compacted base so they stay flat for decades.',
  },
  {
    key: 'walkways',
    label: 'Walkways',
    tier: 'primary',
    quotePhrase: 'a walkway',
    blurb:
      'Paver, flagstone and concrete walkways that connect your entry, yard and outdoor spaces.',
  },
  {
    key: 'driveways',
    label: 'Driveways',
    tier: 'primary',
    quotePhrase: 'a driveway',
    blurb: 'Paver driveways and borders designed for drainage, load and curb appeal.',
  },
  {
    key: 'retaining-walls',
    label: 'Retaining Walls',
    tier: 'primary',
    quotePhrase: 'a retaining wall',
    blurb:
      'Segmental block and natural stone retaining walls that turn slopes into usable yard.',
  },
  {
    key: 'outdoor-living',
    label: 'Outdoor Living',
    tier: 'primary',
    quotePhrase: 'an outdoor living space',
    blurb:
      'Fire pits, seating walls, pavilions and outdoor fireplaces built around your patio.',
  },
  {
    key: 'masonry',
    label: 'Masonry & Stonework',
    tier: 'secondary',
    quotePhrase: 'masonry work',
    blurb: 'Brick, stone veneer, chimneys, fireplaces and commercial concrete work.',
  },
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];
export type ProjectCategoryKey = ProjectCategory['key'];

export const CATEGORY_KEYS = PROJECT_CATEGORIES.map((c) => c.key) as [
  ProjectCategoryKey,
  ...ProjectCategoryKey[],
];

export function getCategory(key: string | null | undefined): ProjectCategory | undefined {
  return PROJECT_CATEGORIES.find((c) => c.key === key);
}

export function getCategoryLabel(key: string | null | undefined): string {
  return getCategory(key)?.label ?? '';
}

/** Quote form choices: every category label, then a catch-all. */
export const QUOTE_SERVICE_OPTIONS = [
  ...PROJECT_CATEGORIES.map((c) => c.label),
  'Other / Not sure',
];
