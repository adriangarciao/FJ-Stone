'use client';

import { useEffect, useRef, useState } from 'react';

interface CategoryNavItem {
  key: string;
  label: string;
  count: number;
}

interface CategoryNavProps {
  items: CategoryNavItem[];
}

/**
 * Sticky category bar under the fixed navbar (top-20 = 80px, h-14 = 56px).
 * Plain anchor links; a small scroll-spy only recolors the active link.
 * Nothing on the page animates.
 */
export default function CategoryNav({ items }: CategoryNavProps) {
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.key))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    // A section is "active" while it crosses a thin band just below the bars.
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          setActiveKey(visible[0].target.id);
        }
      },
      { rootMargin: '-153px 0px -70% 0px', threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  // Keep the active link visible in the horizontally scrolling bar (mobile).
  useEffect(() => {
    if (!activeKey || !listRef.current) return;
    const list = listRef.current;
    const link = list.querySelector<HTMLElement>(`[data-key="${activeKey}"]`);
    if (!link) return;
    const linkLeft = link.offsetLeft;
    const linkRight = linkLeft + link.offsetWidth;
    if (linkLeft < list.scrollLeft || linkRight > list.scrollLeft + list.clientWidth) {
      list.scrollLeft = linkLeft - 16;
    }
  }, [activeKey]);

  return (
    <nav
      aria-label="Project categories"
      className="sticky top-20 z-30 bg-white/95 backdrop-blur border-b border-gray-200"
    >
      <div
        ref={listRef}
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex gap-6 sm:gap-8 overflow-x-auto whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => {
          const isActive = item.key === activeKey;
          return (
            <a
              key={item.key}
              href={`#${item.key}`}
              data-key={item.key}
              aria-current={isActive ? 'true' : undefined}
              className={`h-14 flex items-center gap-1.5 border-b-2 text-sm font-semibold transition-colors ${
                isActive
                  ? 'text-[#990303] border-[#990303]'
                  : 'text-gray-700 border-transparent hover:text-[#990303]'
              }`}
            >
              {item.label}
              <span className="font-normal text-gray-400">{item.count}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
