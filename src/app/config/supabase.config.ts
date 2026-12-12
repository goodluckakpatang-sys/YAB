export const SUPABASE_URL = 'https://igpqgjpziumvxvtnpjjo.supabase.co';
export const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_M0UU_BN9--FOr1OEoONtJg_DrD0mzdC';

export function usernameToAuthEmail(usernameOrEmail: string): string {
  const clean = usernameOrEmail.trim().toLowerCase();
  if (clean.includes('@')) {
    return clean;
  }
  return `${clean}@accounts.yab.local`;
}
