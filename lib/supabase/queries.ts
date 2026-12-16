import 'server-only';
import { createClient } from './server';
import { createPublicClient } from './public';
import { unstable_cache } from 'next/cache';
import type { Project, Review, SiteSettings } from '../types';
import { portfolioProjects, getFeaturedPortfolioProjects } from '@/src/data/portfolioImages';
import { addBlurToProjects } from '../getImagePlaceholder';

// Default site settings fallback
const defaultSiteSettings: SiteSettings = {
  id: 1,
  business_name: "F&J's Stone Services",
  phone: '(847) 847-9376',
  email: 'fjstoneservices@gmail.com',
  service_area: 'Greater Chicago Area',
  hero_headline: 'Crafting Outdoor Spaces That Last',
  hero_subheadline: 'Expert hardscaping, patios, and stonework for residential and commercial properties. Quality craftsmanship built to withstand the test of time.',
  updated_at: new Date().toISOString(),
};

// Public read functions use the cookie-free client (./public) so the pages that
// call them stay static/ISR. Only session-dependent reads use createClient().

const getCachedSiteSettings = unstable_cache(
  async (): Promise<SiteSettings> => {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from('site_settings')
      .select('*')
      .single();

    if (error || !data) {
      console.error('Error fetching site settings:', error);
      return defaultSiteSettings;
    }

    return data as SiteSettings;
  },
  ['site-settings'],
  { revalidate: 3600, tags: ['site-settings'] },
);

export async function getSiteSettings(): Promise<SiteSettings> {
  try {
    return await getCachedSiteSettings();
  } catch {
    return defaultSiteSettings;
  }
}

export async function getPublishedProjects(): Promise<Project[]> {
  try {
    const supabase = createPublicClient();
    // One query: projects with their images embedded, images in sort_order.
    const { data: projects, error } = await supabase
      .from('projects')
      .select('*, images:project_images(*)')
      .eq('is_published', true)
      .order('created_at', { ascending: false })
      .order('sort_order', { referencedTable: 'project_images', ascending: true });

    if (error || !projects || projects.length === 0) {
      console.error('Falling back to local portfolio data:', error ?? 'no published projects');
      return addBlurToProjects(portfolioProjects);
    }

    return projects as Project[];
  } catch (err) {
    console.error('Falling back to local portfolio data:', err);
    // Fallback to local portfolio data — blur must be generated since it's not in DB
    return addBlurToProjects(portfolioProjects);
  }
}

export async function getFeaturedProjects(): Promise<Project[]> {
  try {
    const supabase = createPublicClient();
    // One query: featured projects with only their cover image (first by sort_order).
    const { data: projects, error } = await supabase
      .from('projects')
      .select('*, images:project_images(*)')
      .eq('is_published', true)
      .eq('featured', true)
      .order('created_at', { ascending: false })
      .order('sort_order', { referencedTable: 'project_images', ascending: true })
      .limit(1, { referencedTable: 'project_images' })
      .limit(6);

    if (error || !projects || projects.length === 0) {
      console.error('Falling back to local featured projects:', error ?? 'no featured projects');
      return addBlurToProjects(getFeaturedPortfolioProjects());
    }

    return projects as Project[];
  } catch (err) {
    console.error('Falling back to local featured projects:', err);
    // Fallback to local portfolio data — blur must be generated since it's not in DB
    return addBlurToProjects(getFeaturedPortfolioProjects());
  }
}

export async function getProjectBySlug(slug: string, includeUnpublished = false): Promise<Project | null> {
  try {
    // Unpublished rows are only visible through the user's (admin) session.
    const supabase = includeUnpublished ? await createClient() : createPublicClient();

    let query = supabase
      .from('projects')
      .select('*, images:project_images(*)')
      .eq('slug', slug)
      .order('sort_order', { referencedTable: 'project_images', ascending: true });

    if (!includeUnpublished) {
      query = query.eq('is_published', true);
    }

    const { data: project, error } = await query.single();

    if (error || !project) {
      // Fallback to local portfolio data (only for published)
      if (!includeUnpublished) {
        const localProject = portfolioProjects.find(p => p.slug === slug);
        return localProject || null;
      }
      return null;
    }

    return project as Project;
  } catch {
    // Fallback to local portfolio data
    const localProject = portfolioProjects.find(p => p.slug === slug);
    return localProject || null;
  }
}

// Get all projects (including unpublished) - admin only
export async function getAllProjects(): Promise<Project[]> {
  try {
    const supabase = await createClient();
    const { data: projects, error } = await supabase
      .from('projects')
      .select('*, images:project_images(*)')
      .order('created_at', { ascending: false })
      .order('sort_order', { referencedTable: 'project_images', ascending: true });

    if (error || !projects) {
      return [];
    }

    return projects as Project[];
  } catch {
    return [];
  }
}

export async function getPublishedReviews(): Promise<Review[]> {
  try {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from('reviews')
      .select('*')
      .eq('is_published', true)
      .order('created_at', { ascending: false });

    if (error || !data) {
      console.error('Error fetching reviews:', error);
      return [];
    }

    return data as Review[];
  } catch {
    return [];
  }
}

export async function getFeaturedReviews(): Promise<Review[]> {
  try {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from('reviews')
      .select('*')
      .eq('is_published', true)
      .eq('is_featured', true)
      .order('created_at', { ascending: false })
      .limit(3);

    if (error || !data) {
      console.error('Error fetching featured reviews:', error);
      return [];
    }

    return data as Review[];
  } catch {
    return [];
  }
}
