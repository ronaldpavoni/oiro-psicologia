import { createClient } from '@supabase/supabase-js';

const rawUrl = (import.meta.env.VITE_SUPABASE_URL || '').trim();
const rawKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();

const isValidHttpUrl = /^https?:\/\/.+/i.test(rawUrl);

export const supabase =
  isValidHttpUrl && rawKey ? createClient(rawUrl, rawKey) : null;
