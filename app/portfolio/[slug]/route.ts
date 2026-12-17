import { NextResponse } from 'next/server';
import { getProjectBySlug } from '@/lib/supabase/queries';

// Per-job pages were removed: the portfolio is one page grouped by category.
// Old (likely indexed) URLs get a permanent 308 to the job's category section,
// and unknown slugs go to the portfolio itself. Works for future slugs too.
//
// A route handler (not a page) so the 308 is a real HTTP redirect; a page here
// would be wrapped by app/portfolio/loading.tsx and stream a 200 instead.
export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  const target = project?.category ? `/portfolio#${project.category}` : '/portfolio';

  return NextResponse.redirect(new URL(target, request.url), 308);
}
