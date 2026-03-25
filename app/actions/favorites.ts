"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function toggleFavorite(placeId: number) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Not authenticated.", favorited: false };
  }

  const { data: existing } = await supabase
    .from("favorites")
    .select("id")
    .eq("user_id", user.id)
    .eq("place_id", placeId)
    .maybeSingle();

  if (existing) {
    await supabase
      .from("favorites")
      .delete()
      .eq("user_id", user.id)
      .eq("place_id", placeId);
    revalidatePath(`/places/${placeId}`);
    revalidatePath("/favorites");
    return { error: null, favorited: false };
  }

  const { error } = await supabase
    .from("favorites")
    .insert({ user_id: user.id, place_id: placeId });

  revalidatePath(`/places/${placeId}`);
  revalidatePath("/favorites");
  return { error: error?.message ?? null, favorited: !error };
}
