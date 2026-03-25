"use server";

import { createClient } from "@/lib/supabase/server";

export async function getPlaces(filters?: {
  search?: string;
  category?: string;
  page?: number;
}) {
  const supabase = await createClient();
  const page = filters?.page ?? 1;
  const perPage = 12;
  const from = (page - 1) * perPage;
  const to = from + perPage - 1;

  let query = supabase
    .from("places")
    .select("*, categories(*)", { count: "exact" })
    .order("avg_rating", { ascending: false })
    .range(from, to);

  if (filters?.search) {
    query = query.ilike("name", `%${filters.search}%`);
  }

  if (filters?.category) {
    const { data: cat } = await supabase
      .from("categories")
      .select("id")
      .eq("slug", filters.category)
      .single();
    if (cat) {
      query = query.eq("category_id", cat.id);
    }
  }

  const { data, count, error } = await query;

  return {
    places: data ?? [],
    total: count ?? 0,
    page,
    perPage,
    totalPages: Math.ceil((count ?? 0) / perPage),
    error: error?.message ?? null,
  };
}

export async function getPlaceById(id: number) {
  const supabase = await createClient();

  const { data: place } = await supabase
    .from("places")
    .select("*, categories(*)")
    .eq("id", id)
    .single();

  if (!place) return null;

  const { data: reviews } = await supabase
    .from("reviews")
    .select("*, profiles(*)")
    .eq("place_id", id)
    .order("created_at", { ascending: false });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  let isFavorited = false;
  if (user) {
    const { data: fav } = await supabase
      .from("favorites")
      .select("id")
      .eq("user_id", user.id)
      .eq("place_id", id)
      .maybeSingle();
    isFavorited = !!fav;
  }

  return {
    ...place,
    reviews: reviews ?? [],
    is_favorited: isFavorited,
  };
}
