"use server";

import { createClient } from "@/lib/supabase/server";

export async function checkAuthStatus() {
  const supabase = await createClient();

  if (!supabase) {
    return {
      isAuthenticated: false,
      user: null,
      error: "Supabase client not configured",
    };
  }

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  return {
    isAuthenticated: !!user,
    user: user,
    error: error?.message,
  };
}

export async function getAuthenticatedUser() {
  const supabase = await createClient();

  if (!supabase) {
    return null;
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  return user;
}
