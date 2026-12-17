'use client';

import { Pencil } from 'lucide-react';
import type { Project } from '@/lib/types';
import PortfolioImage from './PortfolioImage';

interface CompactProjectTileProps {
  project: Project;
  isEditMode: boolean;
  onOpen: () => void;
  onEdit: () => void;
}

/** Secondary-tier (masonry) tile: cover photo and title only. */
export default function CompactProjectTile({
  project,
  isEditMode,
  onOpen,
  onEdit,
}: CompactProjectTileProps) {
  const cover = project.images?.[0];
  const count = project.images?.length ?? 0;

  return (
    <div>
      {cover ? (
        <PortfolioImage
          image={cover}
          fallbackAlt={project.title}
          label={`Open ${count} photo${count === 1 ? '' : 's'}: ${project.title}`}
          sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          onOpen={onOpen}
        />
      ) : (
        <div className="aspect-[4/3] bg-gray-100" aria-hidden="true" />
      )}
      <div className="mt-3 flex items-start justify-between gap-2">
        <h3 className="text-base font-semibold text-gray-900">{project.title}</h3>
        {isEditMode && (
          <button
            type="button"
            onClick={onEdit}
            aria-label={`Edit ${project.title}`}
            className="flex-shrink-0 p-1.5 bg-white border border-gray-300 hover:border-[#990303] hover:text-[#990303] transition-colors"
          >
            <Pencil size={14} />
          </button>
        )}
      </div>
    </div>
  );
}
