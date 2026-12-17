'use client';

import Image from 'next/image';
import type { ProjectImage } from '@/lib/types';
import { getProjectImageUrl } from '@/lib/supabase/storage';

interface PortfolioImageProps {
  image: ProjectImage;
  /** Fallback alt text when the image has none (usually the project title). */
  fallbackAlt: string;
  /** Accessible label for the button, e.g. "Open photo 3 of 12". */
  label: string;
  sizes: string;
  aspect?: 'aspect-[4/3]' | 'aspect-square';
  /** Preload at high priority (only the first, above-the-fold photo). */
  preload?: boolean;
  onOpen: () => void;
  /** Optional overlay (e.g. "+8" on the last thumbnail). */
  overlay?: React.ReactNode;
}

/**
 * A project photo that opens the lightbox. Square corners, object-cover,
 * a gentle zoom on hover only; nothing animates on scroll.
 */
export default function PortfolioImage({
  image,
  fallbackAlt,
  label,
  sizes,
  aspect = 'aspect-[4/3]',
  preload = false,
  onOpen,
  overlay,
}: PortfolioImageProps) {
  const src = getProjectImageUrl(image.storage_path);

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={label}
      className={`group relative block w-full ${aspect} overflow-hidden bg-gray-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#990303] focus-visible:ring-offset-2`}
    >
      {src && (
        <Image
          src={src}
          alt={image.alt || image.caption || fallbackAlt}
          fill
          sizes={sizes}
          preload={preload}
          fetchPriority={preload ? 'high' : undefined}
          placeholder={image.blur_data_url ? 'blur' : 'empty'}
          blurDataURL={image.blur_data_url ?? undefined}
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      )}
      {overlay}
    </button>
  );
}
