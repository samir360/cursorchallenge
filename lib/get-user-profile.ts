import { createClient } from "@/lib/supabase/server";
import type { NavbarUser } from "@/components/domain/Navbar";

export async function getUserProfile(): Promise<{
  user: NavbarUser;
  userId: string | null;
}> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      user: { full_name: null, avatar_url: null, email: null },
      userId: null,
    };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, avatar_url, email")
    .eq("id", user.id)
    .single();

  return {
    user: {
      full_name:
        profile?.full_name ?? user.user_metadata?.full_name ?? null,
      avatar_url:
        profile?.avatar_url ?? user.user_metadata?.avatar_url ?? null,
      email: profile?.email ?? user.email ?? null,
    },
    userId: user.id,
  };
}
