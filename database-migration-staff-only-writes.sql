-- Run in the Supabase SQL Editor. Safe to run more than once.
-- Limits content and image writes to staff listed in admin_users.

-- SECURITY DEFINER lets policies check admin_users without triggering that
-- table's own policy, which would recurse.
CREATE OR REPLACE FUNCTION public.is_staff()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admin_users au
    WHERE au.email = (auth.jwt() ->> 'email')
  );
$$;

REVOKE ALL ON FUNCTION public.is_staff() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_staff() TO anon, authenticated;

-- Vehicle types
DROP POLICY IF EXISTS "Admins can manage vehicle types" ON public.vehicle_types;
DROP POLICY IF EXISTS "Staff manage vehicle types" ON public.vehicle_types;
CREATE POLICY "Staff manage vehicle types"
  ON public.vehicle_types FOR ALL TO authenticated
  USING (public.is_staff()) WITH CHECK (public.is_staff());

-- Admin directory (replaces a policy that queried its own table)
DROP POLICY IF EXISTS "Staff can read admin directory" ON public.admin_users;
CREATE POLICY "Staff can read admin directory"
  ON public.admin_users FOR SELECT TO authenticated
  USING (public.is_staff());

-- Storage: vehicle, deal and blog images
DROP POLICY IF EXISTS "Authenticated users can upload vehicle images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can update vehicle images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can delete vehicle images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can upload deal images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can delete deal images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can upload blog images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can delete blog images" ON storage.objects;
DROP POLICY IF EXISTS "Staff manage site images" ON storage.objects;
CREATE POLICY "Staff manage site images"
  ON storage.objects FOR ALL TO authenticated
  USING (bucket_id IN ('vehicle-images', 'deal-images', 'blog-images') AND public.is_staff())
  WITH CHECK (bucket_id IN ('vehicle-images', 'deal-images', 'blog-images') AND public.is_staff());

-- Afterwards, check for leftover permissive policies under other names:
-- SELECT schemaname, tablename, policyname, cmd, roles, qual, with_check
-- FROM pg_policies WHERE schemaname IN ('public', 'storage') ORDER BY 1, 2;
