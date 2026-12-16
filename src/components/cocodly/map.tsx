"use client";

import { useEffect, useRef, useState } from "react";

type LngLat = [number, number];
type Pin = { lng: number; lat: number; label?: string };
type MarkerInput = Pin | { query: string; label?: string };

export type LocationMapProps = {
  /** An address or place name, e.g. "12 Harbour St, Sydney". */
  query?: string;
  /** [longitude, latitude] — used instead of `query` when given. */
  center?: LngLat;
  /** Several pins (all shown with Mapbox; other providers show the first). */
  markers?: MarkerInput[];
  zoom?: number;
  mapStyle?: "light" | "dark" | "streets" | "satellite";
  title?: string;
  className?: string;
};

type MapboxMap = { remove(): void; addControl(control: unknown, position?: string): void; fitBounds(bounds: unknown, options?: object): void };
type Mapbox = {
  accessToken: string;
  Map: new (options: object) => MapboxMap;
  NavigationControl: new (options?: object) => unknown;
  Marker: new (options?: object) => { setLngLat(p: LngLat): { setPopup(p: unknown): unknown; addTo(m: MapboxMap): unknown } & { addTo(m: MapboxMap): unknown } };
  Popup: new (options?: object) => { setText(text: string): unknown };
  LngLatBounds: new () => { extend(p: LngLat): unknown };
};

const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN;
const GOOGLE_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
const MAPBOX_VERSION = "v3.9.0";
const STYLES = { light: "light-v11", dark: "dark-v11", streets: "streets-v12", satellite: "satellite-streets-v12" } as const;

const configured = (value?: string): value is string => Boolean(value && !/^(placeholder|dummy|changeme|your[-_ ])/i.test(value));

const scripts = new Map<string, Promise<void>>();
function loadScript(src: string): Promise<void> {
  let pending = scripts.get(src);
  if (!pending) {
    pending = new Promise<void>((resolve, reject) => {
      const el = document.createElement("script");
      el.src = src;
      el.async = true;
      el.onload = () => resolve();
      el.onerror = () => reject(new Error("failed to load " + src));
      document.head.appendChild(el);
    });
    scripts.set(src, pending);
  }
  return pending;
}

function loadCss(href: string) {
  if (document.querySelector('link[href="' + href + '"]')) return;
  const el = document.createElement("link");
  el.rel = "stylesheet";
  el.href = href;
  document.head.appendChild(el);
}

async function geocode(query: string): Promise<LngLat | null> {
  const res = await fetch(
    "https://api.mapbox.com/search/geocode/v6/forward?limit=1&q=" + encodeURIComponent(query) + "&access_token=" + MAPBOX_TOKEN,
  );
  if (!res.ok) return null;
  const data = (await res.json()) as { features?: Array<{ geometry?: { coordinates?: LngLat } }> };
  return data.features?.[0]?.geometry?.coordinates ?? null;
}

function embedQuery({ query, center, markers }: LocationMapProps): string | null {
  if (center) return center[1] + "," + center[0];
  if (query) return query;
  const first = markers?.[0];
  if (!first) return null;
  return "query" in first ? first.query : first.lat + "," + first.lng;
}

export function LocationMap(props: LocationMapProps) {
  const { zoom = 14, mapStyle = "light", title = "Map", className } = props;
  const container = useRef<HTMLDivElement>(null);
  const [mapboxFailed, setMapboxFailed] = useState(false);
  const useMapbox = configured(MAPBOX_TOKEN) && !mapboxFailed;
  const signature = JSON.stringify([props.query, props.center, props.markers, zoom, mapStyle]);

  useEffect(() => {
    if (!useMapbox || !container.current) return;
    let cancelled = false;
    let map: MapboxMap | undefined;
    (async () => {
      try {
        loadCss("https://api.mapbox.com/mapbox-gl-js/" + MAPBOX_VERSION + "/mapbox-gl.css");
        await loadScript("https://api.mapbox.com/mapbox-gl-js/" + MAPBOX_VERSION + "/mapbox-gl.js");
        const gl = (window as unknown as { mapboxgl?: Mapbox }).mapboxgl;
        if (!gl || cancelled || !container.current) return;
        gl.accessToken = MAPBOX_TOKEN!;
        const inputs: MarkerInput[] = props.markers?.length
          ? props.markers
          : props.center
            ? [{ lng: props.center[0], lat: props.center[1] }]
            : props.query
              ? [{ query: props.query }]
              : [];
        const pins: Pin[] = [];
        for (const input of inputs.slice(0, 50)) {
          if ("query" in input) {
            const at = await geocode(input.query);
            if (at) pins.push({ lng: at[0], lat: at[1], label: input.label ?? input.query });
          } else {
            pins.push(input);
          }
        }
        if (cancelled) return;
        if (pins.length === 0) {
          setMapboxFailed(true);
          return;
        }
        map = new gl.Map({
          container: container.current,
          style: "mapbox://styles/mapbox/" + STYLES[mapStyle],
          center: [pins[0]!.lng, pins[0]!.lat],
          zoom,
          cooperativeGestures: true,
        });
        map.addControl(new gl.NavigationControl({ showCompass: false }), "top-right");
        const accent = getComputedStyle(document.documentElement).getPropertyValue("--primary").trim() || "#111111";
        for (const pin of pins) {
          const marker = new gl.Marker({ color: accent }).setLngLat([pin.lng, pin.lat]);
          if (pin.label) marker.setPopup(new gl.Popup({ offset: 24 }).setText(pin.label));
          marker.addTo(map);
        }
        if (pins.length > 1) {
          const bounds = new gl.LngLatBounds();
          for (const pin of pins) bounds.extend([pin.lng, pin.lat]);
          map.fitBounds(bounds, { padding: 64, maxZoom: 14, duration: 0 });
        }
      } catch {
        if (!cancelled) setMapboxFailed(true);
      }
    })();
    return () => {
      cancelled = true;
      map?.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [useMapbox, signature]);

  const frame = "relative w-full min-h-[280px] overflow-hidden " + (className ?? "aspect-[16/10] rounded-[var(--radius-lg)]");
  if (useMapbox) return <div ref={container} className={frame} role="region" aria-label={title} />;

  const q = embedQuery(props);
  if (!q) return <div className={frame + " bg-surface"} aria-label={title} />;
  const src = configured(GOOGLE_KEY)
    ? "https://www.google.com/maps/embed/v1/place?key=" + GOOGLE_KEY + "&q=" + encodeURIComponent(q) + "&zoom=" + zoom + (mapStyle === "satellite" ? "&maptype=satellite" : "")
    : "https://maps.google.com/maps?q=" + encodeURIComponent(q) + "&z=" + zoom + "&t=" + (mapStyle === "satellite" ? "k" : "m") + "&output=embed";
  return (
    <div className={frame}>
      <iframe
        title={title}
        src={src}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="absolute inset-0 h-full w-full border-0"
        style={mapStyle === "dark" ? { filter: "invert(0.9) hue-rotate(180deg) saturate(0.6)" } : undefined}
      />
    </div>
  );
}
