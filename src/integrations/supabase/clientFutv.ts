import { createClient } from '@supabase/supabase-js';
export const supabaseFutv = createClient(
  import.meta.env.VITE_SUPABASE_URL_FUTV as string,
  import.meta.env.VITE_SUPABASE_ANON_FUTV as string
);
