'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Project } from '@/lib/types';
import type { ProjectCategory } from '@/lib/categories';
import ProjectEntry from './ProjectEntry';
import CompactProjectTile from './CompactProjectTile';

/** Navbar (80px) + sticky category bar (56px) + 16px breathing room. */
export const SECTION_SCROLL_MARGIN = 'scroll-mt-[152px]';

interface CategorySectionProps {
  category: ProjectCategory;
  projects: Project[];
  /** 1-based position, shown as a zero-padded eyebrow ("01"). */
  position: number;
  background: 'white' | 'gray';
  /** True for the first section on the page (eager-load its first photo). */
  isFirst: boolean;
  isEditMode: boolean;
  onOpen: (project: Project, index: number) => void;
  onEdit: (project: Project) => void;
}

export default function CategorySection({
  category,
  projects,
  position,
  background,
  isFirst,
  isEditMode,
  onOpen,
  onEdit,
}: CategorySectionProps) {
  const isSecondary = category.tier === 'secondary';

  return (
    <section
      id={category.key}
      aria-labelledby={`${category.key}-heading`}
      className={`${SECTION_SCROLL_MARGIN} ${
        isSecondary ? 'py-16 lg:py-20' : 'py-20 lg:py-28'
      } ${background === 'gray' ? 'bg-gray-50' : 'bg-white'}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className={isSecondary ? 'mb-10' : 'mb-12 lg:mb-16'}>
          <p className="text-sm font-semibold tracking-widest uppercase text-[#990303]">
            {String(position).padStart(2, '0')}
          </p>
          <h2
            id={`${category.key}-heading`}
            className={`mt-2 font-bold text-gray-900 ${
              isSecondary ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl'
            }`}
          >
            {category.label}
          </h2>
          <p className="mt-4 text-gray-600 leading-relaxed max-w-prose">
            {category.blurb}
            {/* TODO(adrian): confirm wording */}
            {isSecondary && ' We still take on brick and stone projects.'}
          </p>
          <Link
            href={`/contact?service=${category.key}`}
            className="mt-4 inline-flex items-center text-sm font-semibold text-[#990303] hover:text-[#71706e] transition-colors"
          >
            Get a quote for {category.quotePhrase}
            <ArrowRight size={16} className="ml-1.5" />
          </Link>
        </header>

        {projects.length === 0 ? (
          <p className="text-gray-500">
            Photos coming soon. Ask us about {category.label.toLowerCase()} projects.
          </p>
        ) : isSecondary ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {projects.map((project) => (
              <CompactProjectTile
                key={project.id}
                project={project}
                isEditMode={isEditMode}
                onOpen={() => onOpen(project, 0)}
                onEdit={() => onEdit(project)}
              />
            ))}
          </div>
        ) : (
          <div>
            {projects.map((project, i) => (
              <ProjectEntry
                key={project.id}
                project={project}
                priority={isFirst && i === 0}
                isEditMode={isEditMode}
                onOpen={(index) => onOpen(project, index)}
                onEdit={() => onEdit(project)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
