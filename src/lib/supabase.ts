import { createClient } from '@supabase/supabase-js';

const rawSupabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Supabase client expects only the origin (e.g. https://xxx.supabase.co).
// Strip any accidental path suffix like /rest/v1/ that would corrupt auth URLs.
const normalizeSupabaseUrl = (url: string): string => {
  try {
    return new URL(url).origin;
  } catch {
    return '';
  }
};

const supabaseUrl = normalizeSupabaseUrl(rawSupabaseUrl);

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Supabase 認證資訊缺失或格式錯誤。請確認環境變數已正確設定。');
}

// 即使變數錯誤也不要讓整個 JS 執行中斷
export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder'
);