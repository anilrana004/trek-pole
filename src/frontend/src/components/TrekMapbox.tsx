import mapboxgl from "mapbox-gl";
import { useEffect, useRef } from "react";
import "mapbox-gl/dist/mapbox-gl.css";
import { TREK_GEO_DATA } from "../data/trekGeoData";

interface TrekMapboxProps {
  slug: string;
  routePoints: [number, number][];
  height: number;
  trekName?: string;
  days?: number;
}

export default function TrekMapbox({
  slug,
  routePoints,
  height,
  days = 5,
}: TrekMapboxProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);

  const token = import.meta.env.VITE_MAPBOX_TOKEN || "";

  useEffect(() => {
    if (!token || !mapContainerRef.current) return;

    mapboxgl.accessToken = token;

    const map = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: "mapbox://styles/mapbox/outdoors-v12",
      center: routePoints[Math.floor(routePoints.length / 2)],
      zoom: 11,
    });

    mapRef.current = map;

    map.on("load", () => {
      // Route polyline
      map.addSource(`route-${slug}`, {
        type: "geojson",
        data: {
          type: "Feature",
          properties: {},
          geometry: {
            type: "LineString",
            coordinates: routePoints,
          },
        },
      });

      map.addLayer({
        id: `route-line-${slug}`,
        type: "line",
        source: `route-${slug}`,
        layout: {
          "line-join": "round",
          "line-cap": "round",
        },
        paint: {
          "line-color": "#E8541A",
          "line-width": 3,
          "line-opacity": 0.9,
        },
      });

      // Start marker — green circle
      const start = routePoints[0];
      if (start) {
        const startEl = document.createElement("div");
        startEl.style.width = "12px";
        startEl.style.height = "12px";
        startEl.style.borderRadius = "50%";
        startEl.style.backgroundColor = "#22c55e";
        startEl.style.border = "2px solid #fff";
        startEl.style.boxShadow = "0 0 0 2px rgba(34,197,94,0.3)";
        new mapboxgl.Marker({ element: startEl }).setLngLat(start).addTo(map);
      }

      // End marker — orange with white flag SVG
      const end = routePoints[routePoints.length - 1];
      if (end) {
        const endEl = document.createElement("div");
        endEl.style.width = "14px";
        endEl.style.height = "14px";
        endEl.style.borderRadius = "50%";
        endEl.style.backgroundColor = "#E8541A";
        endEl.style.border = "2px solid #fff";
        endEl.style.display = "flex";
        endEl.style.alignItems = "center";
        endEl.style.justifyContent = "center";
        endEl.innerHTML = `<svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>`;
        new mapboxgl.Marker({ element: endEl }).setLngLat(end).addTo(map);
      }

      // Camp markers — navy circles with day number
      const geo = TREK_GEO_DATA[slug];
      const campCoords = (geo as any)?.campCoordinates as
        | [number, number][]
        | undefined;
      if (campCoords && Array.isArray(campCoords)) {
        campCoords.forEach((coord, idx) => {
          const campEl = document.createElement("div");
          campEl.style.width = "10px";
          campEl.style.height = "10px";
          campEl.style.borderRadius = "50%";
          campEl.style.backgroundColor = "#1A2A4A";
          campEl.style.border = "1.5px solid #fff";
          campEl.style.display = "flex";
          campEl.style.alignItems = "center";
          campEl.style.justifyContent = "center";
          campEl.style.color = "#fff";
          campEl.style.fontSize = "6px";
          campEl.style.fontWeight = "700";
          campEl.style.fontFamily = "'JetBrains Mono', monospace";
          campEl.textContent = String(idx + 1);
          new mapboxgl.Marker({ element: campEl }).setLngLat(coord).addTo(map);
        });
      }

      // Fit bounds
      const bounds = new mapboxgl.LngLatBounds();
      for (const [lng, lat] of routePoints) {
        bounds.extend([lng, lat]);
      }
      map.fitBounds(bounds, { padding: 60, duration: 1500 });

      // Controls
      map.addControl(new mapboxgl.NavigationControl(), "top-right");
      map.addControl(new mapboxgl.ScaleControl(), "bottom-left");
    });

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [slug, routePoints]);

  if (!token) {
    return (
      <div
        className="w-full flex flex-col items-center justify-center"
        style={{ height, backgroundColor: "#1A2A4A" }}
      >
        <p
          className="text-white mb-2"
          style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "28px" }}
        >
          ROUTE MAP
        </p>
        <p className="text-sm" style={{ color: "#6A7A9A" }}>
          Map preview available in deployed version
        </p>
      </div>
    );
  }

  const geo = TREK_GEO_DATA[slug];
  const maxAlt = geo
    ? Math.max(...geo.elevationProfile.map((p) => p.altitude))
    : 0;
  const totalDist = geo ? geo.totalDistance : 0;

  return (
    <div className="w-full relative" style={{ height }}>
      <div
        ref={mapContainerRef}
        className="w-full rounded-lg overflow-hidden"
        style={{ height }}
        data-ocid="trek.map_container"
      />
      {/* Stats overlay */}
      <div
        className="absolute top-3 left-3 z-10"
        style={{
          backgroundColor: "rgba(26,42,74,0.9)",
          padding: "10px 14px",
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "11px",
          color: "#fff",
          lineHeight: "1.6",
        }}
      >
        <div>↑ MAX: {maxAlt}m</div>
        <div>↔ DIST: {totalDist}km</div>
        <div>⛺ {days} DAYS</div>
      </div>
    </div>
  );
}
