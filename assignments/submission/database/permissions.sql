-- Public read-only catalogue. Safe to run again.

-- Grants: which operations a role may perform on a table.
GRANT USAGE ON SCHEMA public TO anon, authenticated;
REVOKE ALL ON public.category, public.products FROM anon, authenticated;
GRANT SELECT ON public.category, public.products TO anon, authenticated;

-- Row level security: which rows a role may see. There are no write policies.
ALTER TABLE public.category ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can read categories" ON public.category;
CREATE POLICY "Anyone can read categories"
ON public.category FOR SELECT TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Anyone can read available products" ON public.products;
CREATE POLICY "Anyone can read available products"
ON public.products FOR SELECT TO anon, authenticated
USING (is_available = true);

-- Verify: policies, then privileges (only can_read should be true).
SELECT tablename, policyname, roles, cmd, qual FROM pg_policies
WHERE schemaname = 'public' AND tablename IN ('category', 'products');

SELECT role_name, table_name,
  has_table_privilege(role_name, table_name, 'SELECT') AS can_read,
  has_table_privilege(role_name, table_name, 'INSERT') AS can_insert,
  has_table_privilege(role_name, table_name, 'UPDATE') AS can_update,
  has_table_privilege(role_name, table_name, 'DELETE') AS can_delete
FROM (VALUES ('anon'), ('authenticated')) AS r(role_name)
CROSS JOIN (VALUES ('public.category'), ('public.products')) AS t(table_name);
