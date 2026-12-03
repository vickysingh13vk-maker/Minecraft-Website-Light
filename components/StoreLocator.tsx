"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { MapPin, Search } from "lucide-react";
import type { Map as LMap, Marker } from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet.markercluster/dist/MarkerCluster.css";
import { stores, type Store } from "@/lib/stores";

const GREEN = "#44A148";

const pinSvg = (active: boolean) =>
  `<svg width="30" height="40" viewBox="0 0 30 40" xmlns="http://www.w3.org/2000/svg"><path d="M15 0C6.7 0 0 6.5 0 14.6 0 25 15 40 15 40s15-15 15-25.4C30 6.5 23.3 0 15 0z" fill="${active ? "#2E6B22" : GREEN}"/><circle cx="15" cy="14.5" r="5.5" fill="#fff"/></svg>`;

export default function StoreLocator() {
  const mapEl = useRef<HTMLDivElement>(null);
  const map = useRef<LMap | null>(null);
  const markers = useRef<Map<number, Marker>>(new Map());
  const clusterRef = useRef<any>(null);
  const L = useRef<any>(null);
  const [ready, setReady] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<number | null>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase().replace(/\s+/g, "");
    if (!q) return stores;
    return stores.filter((s) =>
      `${s.name}${s.street}${s.city}${s.postcode}`.toLowerCase().replace(/\s+/g, "").includes(q)
    );
  }, [query]);

  // init map once
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const leaflet = (await import("leaflet")).default;
      (window as any).L = leaflet;
      await import("leaflet.markercluster");
      if (cancelled || !mapEl.current || map.current) return;
      L.current = leaflet;
      const m = leaflet.map(mapEl.current, { scrollWheelZoom: true }).setView([54.2, -3.2], 6);
      leaflet
        .tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          maxZoom: 18,
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        })
        .addTo(m);
      map.current = m;
      setReady(true);
    })();
    return () => {
      cancelled = true;
      map.current?.remove();
      map.current = null;
    };
  }, []);

  // (re)build markers when results change
  useEffect(() => {
    const m = map.current;
    const leaflet = L.current;
    if (!ready || !m || !leaflet) return;
    if (clusterRef.current) m.removeLayer(clusterRef.current);
    markers.current.clear();

    const cluster = (leaflet as any).markerClusterGroup({
      maxClusterRadius: 50,
      iconCreateFunction: (c: any) =>
        leaflet.divIcon({
          html: `<div style="background:${GREEN};color:#fff;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;font:700 13px Inter,sans-serif;border:4px solid rgba(68,161,72,.35);background-clip:padding-box;box-shadow:0 2px 8px rgba(0,0,0,.25)">${c.getChildCount()}</div>`,
          className: "",
          iconSize: [40, 40],
        }),
    });
    results.forEach((s) => {
      const mk = leaflet.marker([s.lat, s.lng], {
        icon: leaflet.divIcon({ html: pinSvg(false), className: "", iconSize: [30, 40], iconAnchor: [15, 40], popupAnchor: [0, -36] }),
        title: s.name,
      });
      mk.bindPopup(
        `<strong>${s.name}</strong><br/>${s.street}<br/>${s.city} ${s.postcode}`
      );
      mk.on("click", () => setActive(s.id));
      markers.current.set(s.id, mk);
      cluster.addLayer(mk);
    });
    m.addLayer(cluster);
    clusterRef.current = cluster;

    if (results.length) {
      m.fitBounds(leaflet.latLngBounds(results.map((s) => [s.lat, s.lng])).pad(0.2), { maxZoom: query.trim() ? 13 : 6 });
    }
  }, [results, ready, query]);

  function focusStore(s: Store) {
    setActive(s.id);
    const mk = markers.current.get(s.id);
    const cluster = clusterRef.current;
    if (mk && cluster) cluster.zoomToShowLayer(mk, () => mk.openPopup());
  }

  return (
    <div className="grid lg:grid-cols-[360px_1fr] gap-6">
      <div className="flex flex-col">
        <form
          role="search"
          onSubmit={(e) => e.preventDefault()}
          className="flex"
        >
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            type="search"
            aria-label="Search by postcode, town or store"
            placeholder="Type a postcode, town or store…"
            className="flex-1 min-w-0 h-[52px] px-4 border border-line text-[15px] text-ink-900 placeholder:text-ink-300 focus:outline-none focus:border-primary"
          />
          <button type="submit" aria-label="Search" className="h-[52px] w-[52px] grid place-items-center bg-primary text-white hover:bg-primary-700 transition-colors">
            <Search size={18} />
          </button>
        </form>

        <div className="mt-3 text-[11px] uppercase tracking-[0.18em] font-semibold text-ink-400">
          {results.length} {results.length === 1 ? "store" : "stores"}
        </div>

        <ul className="mt-2 border-t border-line overflow-y-auto max-h-[420px] lg:max-h-[520px]">
          {results.length === 0 && (
            <li className="py-8 text-sm text-ink-500">
              No stores found for &ldquo;{query}&rdquo;. Try a town or the start of a postcode, like M1 or SW9.
            </li>
          )}
          {results.map((s) => (
            <li key={s.id} className="border-b border-line">
              <button
                onClick={() => focusStore(s)}
                className={`w-full text-left flex gap-4 px-2 py-4 transition-colors ${active === s.id ? "bg-primary/5" : "hover:bg-bg-100"}`}
              >
                <MapPin size={22} className="shrink-0 text-primary mt-0.5" />
                <span className="text-[14px] leading-snug text-ink-700">
                  <strong className="block text-ink-900 text-[15px]">{s.name}</strong>
                  {s.street}
                  <br />
                  {s.city} {s.postcode}
                  <br />
                  United Kingdom
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative min-h-[360px] lg:min-h-[600px] border border-line">
        <div ref={mapEl} className="absolute inset-0 z-0" role="region" aria-label="Map of stockists" />
      </div>
    </div>
  );
}
