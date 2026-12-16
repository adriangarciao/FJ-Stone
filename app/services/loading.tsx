import { Skeleton } from '@/components/Skeleton';
import { Section } from '@/components';

// Mirrors ServicesPageClient: dark hero, alternating two-column service
// sections (text + 4:3 image, sides swap on large screens), dark CTA band.
// No text on purpose, so crawlers never see placeholder headings.
const SERVICE_COUNT = 6;
const FEATURE_COUNT = 4;

// Skeleton bakes in bg-gray-200, so bars on the dark hero/CTA use their own
// translucent white fill instead of fighting it with a second bg class.
function DarkBar({ className, strong = false }: { className: string; strong?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse ${strong ? 'bg-white/20' : 'bg-white/10'} ${className}`}
    />
  );
}

export default function ServicesLoading() {
  return (
    <div aria-busy="true">
      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-center justify-center bg-[#292323] pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-[#292323] to-[#71706e]" />
        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
          <DarkBar strong className="h-12 w-72 max-w-full mx-auto mb-6" />
          <DarkBar className="h-5 w-[36rem] max-w-full mx-auto mb-3" />
          <DarkBar className="h-5 w-[28rem] max-w-full mx-auto" />
        </div>
      </section>

      {/* Service sections */}
      {Array.from({ length: SERVICE_COUNT }).map((_, index) => {
        const isEven = index % 2 === 0;
        return (
          <Section key={index} background={isEven ? 'white' : 'gray'}>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className={isEven ? '' : 'lg:order-2'}>
                {/* Icon + title */}
                <div className="flex items-center gap-4 mb-6">
                  <Skeleton className="w-14 h-14 flex-shrink-0" />
                  <Skeleton className="h-9 w-56" />
                </div>
                {/* Description */}
                <Skeleton className="h-5 w-full mb-3" />
                <Skeleton className="h-5 w-11/12 mb-3" />
                <Skeleton className="h-5 w-3/4 mb-6" />
                {/* Feature checklist */}
                <div className="space-y-3 mb-8">
                  {Array.from({ length: FEATURE_COUNT }).map((_, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <Skeleton className="w-5 h-5 flex-shrink-0" />
                      <Skeleton className="h-4 w-48" />
                    </div>
                  ))}
                </div>
                {/* Quote button */}
                <Skeleton className="h-12 w-44" />
              </div>

              {/* Image */}
              <Skeleton className={`aspect-[4/3] w-full ${isEven ? '' : 'lg:order-1'}`} />
            </div>
          </Section>
        );
      })}

      {/* CTA band */}
      <Section background="dark">
        <div className="flex flex-col items-center">
          <DarkBar strong className="h-10 w-80 max-w-full mb-4" />
          <DarkBar className="h-5 w-[32rem] max-w-full mb-8" />
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <DarkBar strong className="h-[52px] w-full sm:w-48" />
            <DarkBar className="h-[52px] w-full sm:w-44" />
          </div>
        </div>
      </Section>
    </div>
  );
}
