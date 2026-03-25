import { createClient } from "@/lib/supabase/server";
import { getUserProfile } from "@/lib/get-user-profile";
import { Navbar } from "@/components/domain/Navbar";
import { PlaceCard } from "@/components/domain/PlaceCard";
import { PlacesFilters } from "./places-filters";
import type { Category, PlaceWithCategory } from "@/lib/types";

type Props = {
  searchParams: Promise<{ search?: string; category?: string; page?: string }>;
};

export default async function PlacesPage({ searchParams }: Props) {
  const params = await searchParams;
  const supabase = await createClient();
  const { user } = await getUserProfile();

  const page = Number(params.page) || 1;
  const perPage = 12;
  const from = (page - 1) * perPage;
  const to = from + perPage - 1;

  let query = supabase
    .from("places")
    .select("*, categories(*)", { count: "exact" })
    .order("avg_rating", { ascending: false })
    .range(from, to);

  if (params.search) {
    query = query.ilike("name", `%${params.search}%`);
  }

  if (params.category) {
    const { data: cat } = await supabase
      .from("categories")
      .select("id")
      .eq("slug", params.category)
      .single();
    if (cat) {
      query = query.eq("category_id", (cat as { id: number }).id);
    }
  }

  const [placesRes, categoriesRes] = await Promise.all([
    query,
    supabase.from("categories").select("*").order("name"),
  ]);

  const places = (placesRes.data ?? []) as unknown as PlaceWithCategory[];
  const categories = (categoriesRes.data ?? []) as Category[];
  const count = placesRes.count ?? 0;
  const totalPages = Math.ceil(count / perPage);

  return (
    <div className="min-h-screen bg-zinc-50">
      <Navbar user={user} />
      <main className="mx-auto max-w-7xl px-4 pb-12 pt-20 sm:px-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-zinc-900">Explore Places</h1>
          <p className="mt-1 text-zinc-500">
            Discover the best spots in Medellín — safe and fun.
          </p>
        </div>

        <PlacesFilters
          categories={categories}
          currentSearch={params.search ?? ""}
          currentCategory={params.category ?? ""}
        />

        {places.length > 0 ? (
          <>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {places.map((place) => (
                <PlaceCard key={place.id} place={place} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="mt-8 flex items-center justify-center gap-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (p) => (
                    <a
                      key={p}
                      href={`/places?${new URLSearchParams({
                        ...(params.search ? { search: params.search } : {}),
                        ...(params.category
                          ? { category: params.category }
                          : {}),
                        page: String(p),
                      }).toString()}`}
                      className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                        p === page
                          ? "bg-emerald-600 text-white"
                          : "bg-white text-zinc-700 hover:bg-zinc-100"
                      }`}
                    >
                      {p}
                    </a>
                  )
                )}
              </div>
            )}
          </>
        ) : (
          <div className="mt-12 text-center">
            <p className="text-lg text-zinc-400">No places found.</p>
            <p className="mt-1 text-sm text-zinc-400">
              Try adjusting your search or filters.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
