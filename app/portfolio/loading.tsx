import { Skeleton } from '@/components/Skeleton';

// Mirrors PortfolioPageClient: editorial header, sticky category bar, then
// category sections with primary entries (text left, large photo + four
// thumbnails right). No text on purpose, so crawlers never see placeholders.
const CATEGORY_COUNT = 6;
const SECTIONS_SHOWN = 2;
const ENTRIES_PER_SECTION = 2;

function EntrySkeleton() {
  return (
    <div className="py-12 border-t border-gray-200 first:border-t-0 first:pt-0 lg:grid lg:grid-cols-3 lg:gap-12">
      <div className="mb-8 lg:mb-0">
        <Skeleton className="h-7 w-3/4" />
        <Skeleton className="mt-4 h-4 w-full" />
        <Skeleton className="mt-2 h-4 w-11/12" />
        <Skeleton className="mt-2 h-4 w-2/3" />
        <Skeleton className="mt-6 h-4 w-32" />
      </div>
      <div className="lg:col-span-2">
        <Skeleton className="aspect-[4/3] w-full" />
        <div className="mt-3 grid grid-cols-4 gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="aspect-[4/3] w-full" />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function PortfolioLoading() {
  return (
    <div aria-busy="true">
      {/* Header */}
      <section className="bg-white pt-32 pb-12 lg:pt-40 lg:pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="mt-4 h-12 sm:h-14 w-80 max-w-full" />
          <Skeleton className="mt-6 h-5 w-[36rem] max-w-full" />
          <Skeleton className="mt-3 h-5 w-[28rem] max-w-full" />
        </div>
      </section>

      {/* Sticky category bar */}
      <div className="sticky top-20 z-30 bg-white/95 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center gap-6 sm:gap-8 overflow-hidden">
          {Array.from({ length: CATEGORY_COUNT }).map((_, i) => (
            <Skeleton key={i} className="h-4 w-24 flex-shrink-0" />
          ))}
        </div>
      </div>

      {/* Category sections */}
      {Array.from({ length: SECTIONS_SHOWN }).map((_, s) => (
        <section key={s} className={`py-20 lg:py-28 ${s % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12 lg:mb-16">
              <Skeleton className="h-4 w-8" />
              <Skeleton className="mt-3 h-9 w-64" />
              <Skeleton className="mt-4 h-4 w-[32rem] max-w-full" />
              <Skeleton className="mt-4 h-4 w-48" />
            </div>
            {Array.from({ length: ENTRIES_PER_SECTION }).map((_, e) => (
              <EntrySkeleton key={e} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
