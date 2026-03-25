"use client";

import { AdvancedMarker } from "@vis.gl/react-google-maps";
import type { PlaceWithCategory } from "@/lib/types";

export type PlaceMarkersProps = {
  places: PlaceWithCategory[];
  onPlaceClick: (placeId: number) => void;
};

export function PlaceMarkers({ places, onPlaceClick }: PlaceMarkersProps) {
  return (
    <>
      {places.map((place) => (
        <AdvancedMarker
          key={place.id}
          position={{ lat: place.latitude, lng: place.longitude }}
          onClick={() => onPlaceClick(place.id)}
        >
          <div className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-gray-200 bg-white text-lg shadow-md">
            {place.categories?.icon ?? "📍"}
          </div>
        </AdvancedMarker>
      ))}
    </>
  );
}
