DROP POLICY IF EXISTS "Public read access for site_settings" ON public.site_settings;
CREATE POLICY "Public read donation addresses" ON public.site_settings FOR SELECT TO anon, authenticated
USING (key IN ('btc_donation_address', 'eth_donation_address'));
DROP POLICY IF EXISTS "Public read access for migration_progress" ON public.migration_progress;