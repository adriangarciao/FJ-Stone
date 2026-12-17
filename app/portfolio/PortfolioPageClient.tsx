'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Phone, Plus } from 'lucide-react';
import { ImageLightbox } from '@/components';
import { useEditModeOptional } from '@/components/admin';
import CategoryNav from '@/components/portfolio/CategoryNav';
import CategorySection from '@/components/portfolio/CategorySection';
import type { Project } from '@/lib/types';
import type { ProjectCategory } from '@/lib/categories';
import { getProjectImageUrl } from '@/lib/supabase/storage';

export interface CategoryGroup {
  category: ProjectCategory;
  projects: Project[];
}

interface PortfolioPageClientProps {
  groups: CategoryGroup[];
  phone: string;
}

type LightboxState = { project: Project; index: number } | null;

export default function PortfolioPageClient({ groups, phone }: PortfolioPageClientProps) {
  const router = useRouter();
  const editMode = useEditModeOptional();
  const isEditMode = editMode?.isEditMode ?? false;
  const openProjectEditor = editMode?.openProjectEditor;
  const projectRefreshKey = editMode?.projectRefreshKey ?? 0;

  const [lightbox, setLightbox] = useState<LightboxState>(null);

  // Re-fetch server data after a project is saved in the edit drawer
  useEffect(() => {
    if (projectRefreshKey > 0) {
      router.refresh();
    }
  }, [projectRefreshKey, router]);

  const navItems = useMemo(
    () =>
      groups.map(({ category, projects }) => ({
        key: category.key,
        label: category.label,
        count: projects.length,
      })),
    [groups]
  );

  const lightboxImages = useMemo(
    () =>
      (lightbox?.project.images ?? []).map((image) => ({
        src: getProjectImageUrl(image.storage_path),
        alt: image.alt || image.caption || lightbox?.project.title,
        caption: image.caption ?? lightbox?.project.title,
      })),
    [lightbox]
  );

  const handleOpen = useCallback((project: Project, index: number) => {
    setLightbox({ project, index });
  }, []);

  const handleClose = useCallback(() => setLightbox(null), []);

  const handleEdit = useCallback(
    (project: Project) => openProjectEditor?.(project),
    [openProjectEditor]
  );

  const firstWithProjects = groups.findIndex((g) => g.projects.length > 0);
  const telHref = `tel:${phone.replace(/[^\d+]/g, '')}`;

  return (
    <>
      {/* Page header */}
      <section className="bg-white pt-32 pb-12 lg:pt-40 lg:pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold tracking-widest uppercase text-[#990303]">
            Our Work
          </p>
          <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900">
            Hardscape Projects
          </h1>
          <p className="mt-6 text-lg text-gray-600 leading-relaxed max-w-2xl">
            Paver patios, walkways, driveways, retaining walls and outdoor living across
            Chicago&apos;s North Shore, Northwest Suburbs and Fox Valley.
          </p>

          {isEditMode && (
            <div className="mt-8 p-4 bg-gray-50 border border-gray-200 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => openProjectEditor?.(null)}
                className="flex items-center gap-2 bg-[#990303] hover:bg-[#71706e] text-white px-4 py-2 font-medium transition-colors"
              >
                <Plus size={18} />
                New Project
              </button>
              <p className="text-sm text-gray-500">
                Showing published projects. Manage drafts in{' '}
                <Link href="/admin/projects" className="underline hover:text-[#990303]">
                  Admin → Projects
                </Link>
                .
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Sticky nav + category sections (the nav stops sticking at the CTA) */}
      <div>
        <CategoryNav items={navItems} />
        {groups.map(({ category, projects }, i) => (
          <CategorySection
            key={category.key}
            category={category}
            projects={projects}
            position={i + 1}
            background={i % 2 === 0 ? 'white' : 'gray'}
            isFirst={i === firstWithProjects}
            isEditMode={isEditMode}
            onOpen={handleOpen}
            onEdit={handleEdit}
          />
        ))}
      </div>

      {/* Closing CTA */}
      <section className="bg-[#292323] py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Planning a patio, walkway or driveway?
          </h2>
          <p className="mt-4 text-lg text-gray-300">
            Free estimates across the Chicago suburbs.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto bg-[#990303] hover:bg-[#71706e] text-white border-2 border-white px-8 py-3.5 font-semibold transition-colors"
            >
              Request a Free Quote
            </Link>
            <a
              href={telHref}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border-2 border-white text-white hover:bg-white hover:text-[#292323] px-8 py-3.5 font-semibold transition-colors"
            >
              <Phone size={18} />
              {phone}
            </a>
          </div>
        </div>
      </section>

      <ImageLightbox
        key={lightbox ? `${lightbox.project.id}-${lightbox.index}` : 'closed'}
        isOpen={lightbox !== null}
        images={lightboxImages}
        initialIndex={lightbox?.index ?? 0}
        onClose={handleClose}
      />
    </>
  );
}
