import { notFound } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { getUserProfile } from "@/lib/get-user-profile";
import { Navbar } from "@/components/domain/Navbar";
import { StarRating } from "@/components/ui/StarRating";
import { ReviewCard } from "@/components/domain/ReviewCard";
import { ReviewForm } from "@/components/domain/ReviewForm";
import { FavoriteButton } from "@/components/domain/FavoriteButton";
import { PlaceMiniMap } from "./place-mini-map";
import type { PlaceWithCategory, ReviewWithProfile } from "@/lib/types";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function PlaceDetailPage({ params }: Props) {
  const { id } = await params;
  const placeId = Number(id);
  if (isNaN(placeId)) notFound();

  const supabase = await createClient();
  const { user, userId } = await getUserProfile();

  const { data: placeData } = await supabase
    .from("places")
    .select("*, categories(*)")
    .eq("id", placeId)
    .single();

  if (!placeData) notFound();
  const place = placeData as unknown as PlaceWithCategory;

  const { data: reviewsData } = await supabase
    .from("reviews")
    .select("*, profiles(*)")
    .eq("place_id", placeId)
    .order("created_at", { ascending: false });

  const reviewsList = (reviewsData ?? []) as unknown as ReviewWithProfile[];

  let isFavorited = false;
  if (userId) {
    const { data: fav } = await supabase
      .from("favorites")
      .select("id")
      .eq("user_id", userId)
      .eq("place_id", placeId)
      .maybeSingle();
    isFavorited = !!fav;
  }

  const userReview = userId
    ? reviewsList.find((r) => r.user_id === userId)
    : undefined;

  return (
    <div className="min-h-screen bg-zinc-50">
      <Navbar user={user} />
      <main className="mx-auto max-w-4xl px-4 pb-12 pt-20 sm:px-6">
        <Link
          href="/places"
          className="mb-4 inline-flex items-center gap-1 text-sm text-zinc-500 hover:text-emerald-600"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 19.5 8.25 12l7.5-7.5"
            />
          </svg>
          Back to places
        </Link>

        <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-zinc-100">
          <div className="relative h-64 bg-zinc-100 sm:h-80">
            {place.photo_reference ? (
              <img
                src={`https://places.googleapis.com/v1/${place.photo_reference}/media?maxWidthPx=800&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}`}
                alt={place.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-6xl text-zinc-300">
                {place.categories?.icon ?? "📍"}
              </div>
            )}
            {place.categories && (
              <span
                className="absolute left-4 top-4 rounded-full px-3 py-1 text-sm font-semibold text-white shadow"
                style={{ backgroundColor: place.categories.color }}
              >
                {place.categories.icon} {place.categories.name}
              </span>
            )}
          </div>

          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-zinc-900 sm:text-3xl">
                  {place.name}
                </h1>
                <p className="mt-1 text-sm text-zinc-500">{place.address}</p>
              </div>
              <FavoriteButton
                placeId={place.id}
                initialFavorited={isFavorited}
              />
            </div>

            <div className="mt-4 flex items-center gap-3">
              <StarRating rating={place.avg_rating} size="lg" />
              <span className="text-lg font-semibold text-zinc-800">
                {place.avg_rating.toFixed(1)}
              </span>
              <span className="text-sm text-zinc-400">
                ({place.reviews_count}{" "}
                {place.reviews_count === 1 ? "review" : "reviews"})
              </span>
            </div>

            {place.description && (
              <p className="mt-4 text-zinc-600">{place.description}</p>
            )}

            <div className="mt-6 flex flex-wrap gap-4 text-sm text-zinc-500">
              {place.phone && (
                <a
                  href={`tel:${place.phone}`}
                  className="flex items-center gap-1.5 hover:text-emerald-600"
                >
                  📞 {place.phone}
                </a>
              )}
              {place.website && (
                <a
                  href={place.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-emerald-600"
                >
                  🌐 Website
                </a>
              )}
            </div>

            <div className="mt-6 h-48 overflow-hidden rounded-xl sm:h-64">
              <PlaceMiniMap lat={place.latitude} lng={place.longitude} />
            </div>
          </div>
        </div>

        <section className="mt-8">
          <h2 className="text-xl font-bold text-zinc-900">Reviews</h2>

          {!userReview && (
            <div className="mt-4">
              <ReviewForm placeId={place.id} />
            </div>
          )}

          {reviewsList.length > 0 ? (
            <div className="mt-6 space-y-4">
              {reviewsList.map((review) => (
                <ReviewCard
                  key={review.id}
                  review={review}
                  isOwner={userId === review.user_id}
                />
              ))}
            </div>
          ) : (
            <p className="mt-4 text-sm text-zinc-400">
              No reviews yet. Be the first to share your experience!
            </p>
          )}
        </section>
      </main>
    </div>
  );
}
