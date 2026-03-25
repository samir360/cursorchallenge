"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function createReview(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "You must be logged in to write a review." };
  }

  const placeId = Number(formData.get("place_id"));
  const rating = Number(formData.get("rating"));
  const body = String(formData.get("body") ?? "").trim();

  if (!placeId || rating < 1 || rating > 5) {
    return { error: "Invalid rating. Please select between 1 and 5 stars." };
  }

  const { error } = await supabase.from("reviews").upsert(
    {
      user_id: user.id,
      place_id: placeId,
      rating,
      body: body || null,
    },
    { onConflict: "user_id,place_id" }
  );

  if (error) {
    return { error: error.message };
  }

  revalidatePath(`/places/${placeId}`);
  revalidatePath("/places");
  revalidatePath("/my-reviews");
  return { error: null };
}

export async function deleteReview(reviewId: number, placeId: number) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Not authenticated." };
  }

  const { error } = await supabase
    .from("reviews")
    .delete()
    .eq("id", reviewId)
    .eq("user_id", user.id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath(`/places/${placeId}`);
  revalidatePath("/places");
  revalidatePath("/my-reviews");
  return { error: null };
}
