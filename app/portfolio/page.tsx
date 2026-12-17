import type { Metadata } from 'next';
import { getPublishedProjects, getSiteSettings } from '@/lib/supabase/queries';
import { PROJECT_CATEGORIES } from '@/lib/categories';
import { siteSettings as defaultSettings } from '@/lib/dummy-data';
import PortfolioPageClient, { type CategoryGroup } from './PortfolioPageClient';

export const metadata: Metadata = {
  title: 'Hardscape Projects: Patios, Walkways & Driveways',
  description:
    'Photos of completed jobs: paver patios, walkways, driveways, retaining walls, outdoor living spaces, and masonry across the Chicago suburbs.',
  openGraph: {
    title: 'Hardscape Projects: Patios, Walkways & Driveways',
    description:
      'Photos of completed paver patios, walkways, driveways, retaining walls and outdoor living spaces.',
  },
};

export const revalidate = 60;

export default async function PortfolioPage() {
  const [projects, siteSettings] = await Promise.all([
    getPublishedProjects(),
    getSiteSettings(),
  ]);

  // Group in display order; every category renders, even when empty.
  const groups: CategoryGroup[] = PROJECT_CATEGORIES.map((category) => ({
    category,
    projects: projects.filter((p) => p.category === category.key),
  }));

  // site_settings.phone can be null in the DB; fall back like Footer/Contact do.
  const phone = siteSettings.phone || defaultSettings.phone;

  return <PortfolioPageClient groups={groups} phone={phone} />;
}
