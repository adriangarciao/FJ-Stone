-- =====================================================
-- Project categories (phase 3 of the 2027 hardscape refactor)
--
-- Replaces free-text projects.service_type with a fixed category key that
-- matches lib/categories.ts. Run this in the Supabase SQL editor BEFORE the
-- code that reads/writes `category` is deployed. The old code keeps working
-- after this runs because service_type is left in place.
--
-- Backfill mapping verified against production on 2026-12-16: 26 projects,
-- all published, every slug listed below.
-- =====================================================

BEGIN;

-- 1. New column (nullable until backfilled)
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS category text;

-- 2. Backfill by slug
UPDATE public.projects AS p
SET category = m.category
FROM (VALUES
  ('modern-paver-patio',               'paver-patios'),
  ('backyard-patio-pergola',           'paver-patios'),
  ('backyard-patio-trees',             'paver-patios'),
  ('unilock-patio-wall',               'paver-patios'),
  ('outdoor-fireplace-patio',          'paver-patios'),
  ('brick-ranch-paver-walkway',        'walkways'),
  ('flagstone-walkway-tudor',          'walkways'),
  ('side-yard-walkway',                'walkways'),
  ('paver-walkway-residential',        'walkways'),
  ('paver-driveway',                   'driveways'),
  ('dunkin-donuts-concrete',           'driveways'),
  ('retaining-wall-landscape',         'retaining-walls'),
  ('limestone-seating-wall',           'outdoor-living'),
  ('firepit-stepping-stones',          'outdoor-living'),
  ('backyard-firepit',                 'outdoor-living'),
  ('gazebo-stonework',                 'outdoor-living'),
  ('residence-brick',                  'masonry'),
  ('new-construction-stone-veneer',    'masonry'),
  ('multi-family-brick',               'masonry'),
  ('winter-brick-ranch',               'masonry'),
  ('brick-chimney',                    'masonry'),
  ('interior-stone-fireplace',         'masonry'),
  ('interior-natural-stone-fireplace', 'masonry'),
  ('mailbox-post-stonework',           'masonry'),
  ('commercial-concrete-work',         'masonry'),
  ('taco-pros-concrete',               'masonry')
) AS m(slug, category)
WHERE p.slug = m.slug;

-- 3. Stop (and roll back everything) if any project was not mapped
DO $$
DECLARE
  unmapped text;
BEGIN
  SELECT string_agg(slug, ', ') INTO unmapped
  FROM public.projects
  WHERE category IS NULL;

  IF unmapped IS NOT NULL THEN
    RAISE EXCEPTION 'Unmapped project slugs (add them to the backfill): %', unmapped;
  END IF;
END $$;

-- 4. Enforce the fixed set of keys
ALTER TABLE public.projects ALTER COLUMN category SET NOT NULL;

ALTER TABLE public.projects DROP CONSTRAINT IF EXISTS projects_category_check;
ALTER TABLE public.projects ADD CONSTRAINT projects_category_check
  CHECK (category IN (
    'paver-patios', 'walkways', 'driveways',
    'retaining-walls', 'outdoor-living', 'masonry'
  ));

-- 5. Optional completion date, shown on the portfolio when set
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS completed_on date;

-- 6. Deprecate service_type: keep the data, stop requiring it
-- TODO: drop service_type after phase 4 (portfolio by category) is live
ALTER TABLE public.projects ALTER COLUMN service_type DROP NOT NULL;
COMMENT ON COLUMN public.projects.service_type IS
  'DEPRECATED: replaced by category. Kept until phase 4 is live.';

-- 7. Index for grouping published projects by category
CREATE INDEX IF NOT EXISTS projects_category_idx
  ON public.projects (category)
  WHERE is_published;

COMMIT;

-- Check (run after): expect paver-patios 5, walkways 4, driveways 2,
-- retaining-walls 1, outdoor-living 4, masonry 10
-- SELECT category, count(*) FROM public.projects GROUP BY category ORDER BY category;
