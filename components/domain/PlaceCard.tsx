import Link from "next/link";
import { StarRating } from "@/components/ui/StarRating";
import type { PlaceWithCategory } from "@/lib/types";

export function PlaceCard({ place }: { place: PlaceWithCategory }) {
  return (
    <Link
      href={`/places/${place.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm transition-all hover:shadow-md"
    >
      <div className="relative h-48 w-full bg-zinc-100">
        {place.photo_reference ? (
          <img
            src={`https://places.googleapis.com/v1/${place.photo_reference}/media?maxWidthPx=400&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}`}
            alt={place.name}
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-4xl text-zinc-300">
            {place.categories?.icon ?? "📍"}
          </div>
        )}
        {place.categories && (
          <span
            className="absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-semibold text-white shadow-sm"
            style={{ backgroundColor: place.categories.color }}
          >
            {place.categories.icon} {place.categories.name}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="line-clamp-1 text-base font-semibold text-zinc-900 group-hover:text-emerald-600">
          {place.name}
        </h3>
        {place.description && (
          <p className="line-clamp-2 text-sm text-zinc-500">
            {place.description}
          </p>
        )}
        <p className="line-clamp-1 text-xs text-zinc-400">{place.address}</p>
        <div className="mt-auto flex items-center gap-2 pt-2">
          <StarRating rating={place.avg_rating} size="sm" />
          <span className="text-sm font-medium text-zinc-700">
            {place.avg_rating.toFixed(1)}
          </span>
          <span className="text-xs text-zinc-400">
            ({place.reviews_count})
          </span>
        </div>
      </div>
    </Link>
  );
}
