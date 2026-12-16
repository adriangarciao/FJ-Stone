import 'server-only';
import { createClient } from '@supabase/supabase-js';

/**
 * Cookie-free, anon-key Supabase client for public, RLS-protected reads
 * (published projects, reviews, content blocks, site settings).
 *
 * Unlike `createClient()` in ./server, this never calls `cookies()`, so pages
 * that only use it can be statically rendered and revalidated (ISR).
 * Use the cookie-based client for anything that needs the user's session.
 */
export function createPublicClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } },
  );
}
