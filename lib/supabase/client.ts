import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  // Check if environment variables are available
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    // Return a mock client for development when env vars are not set
    console.warn('Supabase environment variables not configured. Using mock client.');
    return null;
  }

  return createBrowserClient(supabaseUrl, supabaseAnonKey);
}