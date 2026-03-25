"use client";

import { APIProvider, Map, AdvancedMarker } from "@vis.gl/react-google-maps";

type PlaceMiniMapProps = {
  lat: number;
  lng: number;
};

export function PlaceMiniMap({ lat, lng }: PlaceMiniMapProps) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? "";

  return (
    <APIProvider apiKey={apiKey} libraries={["marker"]}>
      <Map
        mapId=""
        defaultCenter={{ lat, lng }}
        defaultZoom={16}
        className="h-full w-full"
        style={{ width: "100%", height: "100%" }}
        disableDefaultUI
      >
        <AdvancedMarker position={{ lat, lng }}>
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg">
            📍
          </div>
        </AdvancedMarker>
      </Map>
    </APIProvider>
  );
}
