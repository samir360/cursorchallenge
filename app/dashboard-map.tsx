"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { GoogleMap } from "@/components/map/GoogleMap";
import { SafetyOverlay } from "@/components/map/SafetyOverlay";
import { PlaceMarkers } from "@/components/map/PlaceMarkers";
import { MapFilters } from "@/components/map/MapFilters";
import { SafetyLegend } from "@/components/map/SafetyLegend";
import type { Category, PlaceWithCategory, SafetyZone } from "@/lib/types";

type DashboardMapProps = {
  categories: Category[];
  places: PlaceWithCategory[];
  zones: SafetyZone[];
};

export function DashboardMap({ categories, places, zones }: DashboardMapProps) {
  const router = useRouter();
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const filteredPlaces =
    selectedCategories.length === 0
      ? places
      : places.filter((p) =>
          p.categories ? selectedCategories.includes(p.categories.slug) : false
        );

  const handleToggle = useCallback((slug: string) => {
    if (slug === "") {
      setSelectedCategories([]);
      return;
    }
    setSelectedCategories((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  }, []);

  const handlePlaceClick = useCallback(
    (placeId: number) => {
      router.push(`/places/${placeId}`);
    },
    [router]
  );

  return (
    <div className="relative flex h-full flex-col">
      <div className="border-b border-zinc-200 bg-white px-4 py-3">
        <MapFilters
          categories={categories}
          selected={selectedCategories}
          onToggle={handleToggle}
        />
      </div>
      <div className="relative flex-1">
        <GoogleMap>
          <SafetyOverlay zones={zones} />
          <PlaceMarkers places={filteredPlaces} onPlaceClick={handlePlaceClick} />
        </GoogleMap>
        <div className="pointer-events-none absolute bottom-4 right-4 z-10">
          <SafetyLegend />
        </div>
      </div>
    </div>
  );
}
