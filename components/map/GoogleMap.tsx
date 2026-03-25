"use client";

import { APIProvider, Map } from "@vis.gl/react-google-maps";
import type { ReactNode } from "react";

const MEDELLIN_CENTER = { lat: 6.2442, lng: -75.5812 };
const DEFAULT_ZOOM = 13;

export type GoogleMapProps = {
  children: ReactNode;
};

export function GoogleMap({ children }: GoogleMapProps) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? "";

  return (
    <APIProvider apiKey={apiKey} libraries={["marker"]}>
      <Map
        mapId=""
        defaultCenter={MEDELLIN_CENTER}
        defaultZoom={DEFAULT_ZOOM}
        className="h-full w-full"
        style={{ width: "100%", height: "100%" }}
      >
        {children}
      </Map>
    </APIProvider>
  );
}
