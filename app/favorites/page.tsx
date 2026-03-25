import { createClient } from "@/lib/supabase/server";
import { getUserProfile } from "@/lib/get-user-profile";
import { Navbar } from "@/components/domain/Navbar";
import { PlaceCard } from "@/components/domain/PlaceCard";
import type { PlaceWithCategory } from "@/lib/types";

export default async function FavoritesPage() {
  const supabase = await createClient();
  const { user, userId } = await getUserProfile();

  if (!userId) return null;

  const { data: favorites } = await supabase
    .from("favorites")
    .select("place_id")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  const placeIds = (favorites ?? []).map((f) => f.place_id);
  let places: PlaceWithCategory[] = [];

  if (placeIds.length > 0) {
    const { data } = await supabase
      .from("places")
      .select("*, categories(*)")
      .in("id", placeIds);
    places = (data ?? []) as PlaceWithCategory[];
  }

  return (
    <div className="min-h-screen bg-zinc-50">
      <Navbar user={user} />
      <main className="mx-auto max-w-7xl px-4 pb-12 pt-20 sm:px-6">
        <h1 className="text-3xl font-bold text-zinc-900">My Favorites</h1>
        <p className="mt-1 text-zinc-500">
          Places you&apos;ve saved for later.
        </p>

        {places.length > 0 ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {places.map((place) => (
              <PlaceCard key={place.id} place={place} />
            ))}
          </div>
        ) : (
          <div className="mt-12 text-center">
            <p className="text-5xl">💚</p>
            <p className="mt-4 text-lg text-zinc-400">No favorites yet.</p>
            <p className="mt-1 text-sm text-zinc-400">
              Explore places and tap the heart to save them here.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
