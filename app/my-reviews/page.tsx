import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { getUserProfile } from "@/lib/get-user-profile";
import { Navbar } from "@/components/domain/Navbar";
import { StarRating } from "@/components/ui/StarRating";
import type { Review } from "@/lib/types";

interface ReviewWithPlace extends Review {
  places: {
    id: number;
    name: string;
    address: string;
    categories: { icon: string; name: string; color: string } | null;
  } | null;
}

export default async function MyReviewsPage() {
  const supabase = await createClient();
  const { user, userId } = await getUserProfile();

  if (!userId) return null;

  const { data } = await supabase
    .from("reviews")
    .select("*, places(id, name, address, categories(icon, name, color))")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  const reviewsList = (data ?? []) as unknown as ReviewWithPlace[];

  return (
    <div className="min-h-screen bg-zinc-50">
      <Navbar user={user} />
      <main className="mx-auto max-w-4xl px-4 pb-12 pt-20 sm:px-6">
        <h1 className="text-3xl font-bold text-zinc-900">My Reviews</h1>
        <p className="mt-1 text-zinc-500">
          All the reviews you&apos;ve written.
        </p>

        {reviewsList.length > 0 ? (
          <div className="mt-8 space-y-4">
            {reviewsList.map((review) => {
              const date = new Date(review.created_at).toLocaleDateString(
                "en-US",
                { year: "numeric", month: "short", day: "numeric" }
              );

              return (
                <div
                  key={review.id}
                  className="rounded-xl border border-zinc-100 bg-white p-4 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      {review.places && (
                        <Link
                          href={`/places/${review.places.id}`}
                          className="text-base font-semibold text-zinc-900 hover:text-emerald-600"
                        >
                          {review.places.categories && (
                            <span className="mr-1.5">
                              {review.places.categories.icon}
                            </span>
                          )}
                          {review.places.name}
                        </Link>
                      )}
                      <p className="mt-0.5 text-xs text-zinc-400">
                        {review.places?.address} · {date}
                      </p>
                    </div>
                    <StarRating rating={review.rating} size="sm" />
                  </div>
                  {review.body && (
                    <p className="mt-2 text-sm text-zinc-600">{review.body}</p>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-12 text-center">
            <p className="text-5xl">✍️</p>
            <p className="mt-4 text-lg text-zinc-400">No reviews yet.</p>
            <p className="mt-1 text-sm text-zinc-400">
              Visit a place and share your experience!
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
