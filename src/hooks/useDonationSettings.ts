import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { donationKeys, type DonationSettings } from '@/lib/donations';

export function useDonationSettings() {
  return useQuery({
    queryKey: ['donation-settings'],
    queryFn: async (): Promise<DonationSettings> => {
      const { data, error } = await supabase.from('site_settings').select('key, value').in('key', [...donationKeys]);
      if (error) throw error;
      return Object.fromEntries((data ?? []).map(row => [row.key, row.value.trim()]));
    },
    staleTime: 60_000,
  });
}