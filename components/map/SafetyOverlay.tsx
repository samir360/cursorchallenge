"use client";

import { useMap } from "@vis.gl/react-google-maps";
import { useEffect } from "react";
import type { SafetyZone } from "@/lib/types";

export type SafetyOverlayProps = {
  zones: SafetyZone[];
};

const LEVEL_STYLES = {
  safe: { fillColor: "#10b981", fillOpacity: 0.15, strokeColor: "#10b981" },
  moderate: { fillColor: "#f59e0b", fillOpacity: 0.2, strokeColor: "#f59e0b" },
  dangerous: { fillColor: "#ef4444", fillOpacity: 0.25, strokeColor: "#ef4444" },
} as const;

function levelLabel(level: SafetyZone["level"]): string {
  return level.charAt(0).toUpperCase() + level.slice(1);
}

export function SafetyOverlay({ zones }: SafetyOverlayProps) {
  const map = useMap();

  useEffect(() => {
    if (!map) return;

    const infoWindow = new google.maps.InfoWindow();
    const polygons: google.maps.Polygon[] = [];

    for (const zone of zones) {
      const style = LEVEL_STYLES[zone.level];
      const polygon = new google.maps.Polygon({
        paths: zone.coordinates.map((c) => ({ lat: c.lat, lng: c.lng })),
        map,
        fillColor: style.fillColor,
        fillOpacity: style.fillOpacity,
        strokeColor: style.strokeColor,
        strokeOpacity: 0.8,
        strokeWeight: 2,
      });

      polygon.addListener("click", (e: google.maps.MapMouseEvent) => {
        const wrapper = document.createElement("div");
        wrapper.style.maxWidth = "260px";
        wrapper.style.fontFamily = "system-ui, sans-serif";

        const nameEl = document.createElement("div");
        nameEl.style.fontWeight = "600";
        nameEl.style.marginBottom = "4px";
        nameEl.textContent = zone.name;

        const levelEl = document.createElement("div");
        levelEl.style.fontSize = "0.875rem";
        levelEl.style.opacity = "0.85";
        levelEl.textContent = `Level: ${levelLabel(zone.level)}`;

        wrapper.appendChild(nameEl);
        wrapper.appendChild(levelEl);

        const desc = zone.description;
        if (desc) {
          const descEl = document.createElement("div");
          descEl.style.fontSize = "0.875rem";
          descEl.style.marginTop = "6px";
          descEl.textContent = desc;
          wrapper.appendChild(descEl);
        }

        infoWindow.setContent(wrapper);
        if (e.latLng) {
          infoWindow.setPosition(e.latLng);
        }
        infoWindow.open(map);
      });

      polygons.push(polygon);
    }

    return () => {
      infoWindow.close();
      for (const p of polygons) {
        google.maps.event.clearInstanceListeners(p);
        p.setMap(null);
      }
    };
  }, [map, zones]);

  return null;
}
