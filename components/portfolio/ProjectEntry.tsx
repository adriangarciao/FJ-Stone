'use client';

import { Pencil } from 'lucide-react';
import type { Project } from '@/lib/types';
import PortfolioImage from './PortfolioImage';

const MAX_THUMBS = 4;

/** "Glenview, IL · 2025". Hides missing parts and the generic placeholder location. */
export function projectMeta(project: Project): string {
  const location =
    project.location && project.location.trim().toLowerCase() !== 'chicagoland area'
      ? project.location.trim()
      : '';
  const year = project.completed_on ? project.completed_on.slice(0, 4) : '';
  return [location, year].filter(Boolean).join(' · ');
}

interface ProjectEntryProps {
  project: Project;
  /** Eager-load the large photo (only the first entry on the page). */
  priority?: boolean;
  isEditMode: boolean;
  onOpen: (index: number) => void;
  onEdit: () => void;
}

/**
 * Primary-tier entry: text on the left (title, meta, description), photos on
 * the right (one large image plus up to four thumbnails).
 */
export default function ProjectEntry({
  project,
  priority = false,
  isEditMode,
  onOpen,
  onEdit,
}: ProjectEntryProps) {
  const images = project.images ?? [];
  const meta = projectMeta(project);
  const [cover, ...rest] = images;
  const thumbs = rest.slice(0, MAX_THUMBS);
  const hiddenCount = images.length - 1 - thumbs.length;

  return (
    <article className="py-12 border-t border-gray-200 first:border-t-0 first:pt-0 lg:grid lg:grid-cols-3 lg:gap-12">
      <div className="mb-8 lg:mb-0">
        <h3 className="text-xl sm:text-2xl font-bold text-gray-900">{project.title}</h3>
        {meta && (
          <p className="mt-2 text-sm uppercase tracking-wide text-gray-500">{meta}</p>
        )}
        {project.description && (
          <p className="mt-4 text-gray-600 leading-relaxed max-w-prose">
            {project.description}
          </p>
        )}
        <div className="mt-6 flex flex-wrap items-center gap-4">
          {images.length > 1 && (
            <button
              type="button"
              onClick={() => onOpen(0)}
              className="text-sm font-semibold text-[#990303] hover:text-[#71706e] transition-colors"
            >
              View all {images.length} photos
            </button>
          )}
          {isEditMode && (
            <button
              type="button"
              onClick={onEdit}
              className="inline-flex items-center gap-1.5 text-sm font-medium bg-white border border-gray-300 hover:border-[#990303] hover:text-[#990303] px-3 py-1.5 transition-colors"
            >
              <Pencil size={14} />
              Edit
            </button>
          )}
        </div>
      </div>

      <div className="lg:col-span-2">
        {cover ? (
          <>
            <PortfolioImage
              image={cover}
              fallbackAlt={project.title}
              label={`Open photo 1 of ${images.length}: ${project.title}`}
              sizes="(max-width: 1024px) 100vw, 66vw"
              priority={priority}
              onOpen={() => onOpen(0)}
            />
            {thumbs.length > 0 && (
              <div className="mt-3 grid grid-cols-4 gap-3">
                {thumbs.map((image, i) => {
                  const index = i + 1;
                  const isLast = i === thumbs.length - 1;
                  return (
                    <PortfolioImage
                      key={image.id}
                      image={image}
                      fallbackAlt={project.title}
                      label={`Open photo ${index + 1} of ${images.length}: ${project.title}`}
                      sizes="(max-width: 1024px) 25vw, 16vw"
                      onOpen={() => onOpen(index)}
                      overlay={
                        isLast && hiddenCount > 0 ? (
                          <span className="absolute inset-0 flex items-center justify-center bg-[#292323]/60 text-white text-lg font-semibold">
                            +{hiddenCount}
                          </span>
                        ) : undefined
                      }
                    />
                  );
                })}
              </div>
            )}
          </>
        ) : (
          <div className="aspect-[4/3] bg-gray-100" aria-hidden="true" />
        )}
      </div>
    </article>
  );
}
