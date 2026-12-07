"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { MapPin, Navigation, Search } from "lucide-react";
import "leaflet/dist/leaflet.css";
import "leaflet.markercluster/dist/MarkerCluster.css";
import { stores, directionsUrl, type Store } from "@/lib/stores";

const GREEN = "#44A148";

const pinSvg = (active: boolean) =>
  `<svg width="30" height="40" viewBox="0 0 30 40" xmlns="http://www.w3.org/2000/svg"><path d="M15 0C6.7 0 0 6.5 0 14.6 0 25 15 40 15 40s15-15 15-25.4C30 6.5 23.3 0 15 0z" fill="${active ? "#2E6B22" : GREEN}"/><circle cx="15" cy="14.5" r="5.5" fill="#fff"/></svg>`;

type Adapter = {
  setStores: (list: Store[], query: string) => void;
  focus: (s: Store, onSelect?: () => void) => void;
  destroy: () => void;
};

const GOOGLE_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

async function createGoogleAdapter(el: HTMLElement, onSelect: (id: number) => void): Promise<Adapter> {
  const { setOptions, importLibrary } = await import("@googlemaps/js-api-loader");
  const { MarkerClusterer } = await import("@googlemaps/markerclusterer");
  setOptions({ key: GOOGLE_KEY!, v: "weekly", region: "GB", language: "en-GB" });
  const { Map, InfoWindow } = (await importLibrary("maps")) as google.maps.MapsLibrary;
  const { Marker } = (await importLibrary("marker")) as google.maps.MarkerLibrary;

  const map = new Map(el, {
    center: { lat: 54.2, lng: -3.2 },
    zoom: 6,
    mapTypeControl: false,
    streetViewControl: false,
    fullscreenControl: true,
  });
  const info = new InfoWindow();
  const byId = new globalThis.Map<number, google.maps.Marker>();
  let clusterer: InstanceType<typeof MarkerClusterer> | null = null;

  const open = (s: Store, mk: google.maps.Marker) => {
    info.setContent(`<strong>${s.name}</strong><br/>${s.area && s.area !== s.name ? s.area + "<br/>" : ""}${s.city} ${s.postcode}<br/><a href="${directionsUrl(s)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin-top:6px;font-weight:700;color:#44A148">Navigate →</a>`);
    info.open({ map, anchor: mk });
  };

  return {
    setStores(list, query) {
      clusterer?.clearMarkers();
      byId.clear();
      const icon = {
        url: "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(pinSvg(false)),
        scaledSize: new google.maps.Size(30, 40),
        anchor: new google.maps.Point(15, 40),
      };
      const markers = list.map((s) => {
        const mk = new Marker({ position: { lat: s.lat, lng: s.lng }, title: s.name, icon });
        mk.addListener("click", () => {
          onSelect(s.id);
          open(s, mk);
        });
        byId.set(s.id, mk);
        return mk;
      });
      clusterer = new MarkerClusterer({
        map,
        markers,
        renderer: {
          render: ({ count, position }) =>
            new Marker({
              position,
              zIndex: 1000 + count,
              label: { text: String(count), color: "#fff", fontWeight: "700", fontSize: "13px" },
              icon: {
                path: google.maps.SymbolPath.CIRCLE,
                scale: 20,
                fillColor: GREEN,
                fillOpacity: 1,
                strokeColor: GREEN,
                strokeOpacity: 0.35,
                strokeWeight: 8,
              },
            }),
        },
      });
      if (list.length) {
        const bounds = new google.maps.LatLngBounds();
        list.forEach((s) => bounds.extend({ lat: s.lat, lng: s.lng }));
        map.fitBounds(bounds, 48);
        if (query.trim() && list.length === 1) google.maps.event.addListenerOnce(map, "idle", () => map.setZoom(13));
      }
    },
    focus(s) {
      const mk = byId.get(s.id);
      map.panTo({ lat: s.lat, lng: s.lng });
      map.setZoom(14);
      if (mk) open(s, mk);
    },
    destroy() {
      clusterer?.clearMarkers();
      info.close();
    },
  };
}

async function createLeafletAdapter(el: HTMLElement, onSelect: (id: number) => void): Promise<Adapter> {
  const leaflet = (await import("leaflet")).default;
  (window as any).L = leaflet;
  await import("leaflet.markercluster");
  const map = leaflet.map(el, { scrollWheelZoom: true }).setView([54.2, -3.2], 6);
  leaflet
    .tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    })
    .addTo(map);
  const byId = new globalThis.Map<number, any>();
  let cluster: any = null;

  return {
    setStores(list, query) {
      if (cluster) map.removeLayer(cluster);
      byId.clear();
      cluster = (leaflet as any).markerClusterGroup({
        maxClusterRadius: 50,
        iconCreateFunction: (c: any) =>
          leaflet.divIcon({
            html: `<div style="background:${GREEN};color:#fff;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;font:700 13px Inter,sans-serif;border:4px solid rgba(68,161,72,.35);background-clip:padding-box;box-shadow:0 2px 8px rgba(0,0,0,.25)">${c.getChildCount()}</div>`,
            className: "",
            iconSize: [40, 40],
          }),
      });
      list.forEach((s) => {
        const mk = leaflet.marker([s.lat, s.lng], {
          icon: leaflet.divIcon({ html: pinSvg(false), className: "", iconSize: [30, 40], iconAnchor: [15, 40], popupAnchor: [0, -36] }),
          title: s.name,
        });
        mk.bindPopup(`<strong>${s.name}</strong><br/>${s.area && s.area !== s.name ? s.area + "<br/>" : ""}${s.city} ${s.postcode}<br/><a href="${directionsUrl(s)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin-top:6px;font-weight:700;color:#44A148">Navigate →</a>`);
        mk.on("click", () => onSelect(s.id));
        byId.set(s.id, mk);
        cluster.addLayer(mk);
      });
      map.addLayer(cluster);
      if (list.length) {
        map.fitBounds(leaflet.latLngBounds(list.map((s) => [s.lat, s.lng] as [number, number])).pad(0.2), {
          maxZoom: query.trim() ? 13 : 6,
        });
      }
    },
    focus(s) {
      const mk = byId.get(s.id);
      if (mk && cluster) cluster.zoomToShowLayer(mk, () => mk.openPopup());
    },
    destroy() {
      map.remove();
    },
  };
}

export default function StoreLocator() {
  const mapEl = useRef<HTMLDivElement>(null);
  const adapter = useRef<Adapter | null>(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<number | null>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase().replace(/\s+/g, "");
    if (!q) return stores;
    return stores.filter((s) =>
      `${s.name}${s.area}${s.city}${s.postcode}`.toLowerCase().replace(/\s+/g, "").includes(q)
    );
  }, [query]);

  useEffect(() => {
    let cancelled = false;
    let created: Adapter | null = null;
    (async () => {
      if (!mapEl.current) return;
      try {
        const make = GOOGLE_KEY ? createGoogleAdapter : createLeafletAdapter;
        created = await make(mapEl.current, setActive);
        if (cancelled) {
          created.destroy();
          return;
        }
        adapter.current = created;
        setReady(true);
      } catch {
        if (!cancelled) setError(true);
      }
    })();
    return () => {
      cancelled = true;
      created?.destroy();
      adapter.current = null;
    };
  }, []);

  useEffect(() => {
    if (ready) adapter.current?.setStores(results, query);
  }, [results, ready, query]);

  function focusStore(s: Store) {
    setActive(s.id);
    adapter.current?.focus(s);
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
              No stores found for &ldquo;{query}&rdquo;. Try a town or the start of a postcode, like SA1 or UB6.
            </li>
          )}
          {results.map((s) => (
            <li key={s.id} className="border-b border-line flex items-stretch">
              <button
                onClick={() => focusStore(s)}
                className={`flex-1 text-left flex gap-4 px-2 py-4 transition-colors ${active === s.id ? "bg-primary/5" : "hover:bg-bg-100"}`}
              >
                <MapPin size={22} className="shrink-0 text-primary mt-0.5" />
                <span className="text-[14px] leading-snug text-ink-700">
                  <strong className="block text-ink-900 text-[15px]">{s.name}</strong>
                  {s.area && s.area !== s.name && (
                    <>
                      {s.area}
                      <br />
                    </>
                  )}
                  {s.city} {s.postcode}
                </span>
              </button>
              <a
                href={directionsUrl(s)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Navigate to ${s.name}`}
                className="shrink-0 self-center mr-2 inline-flex items-center gap-1.5 border border-primary px-3 py-2 text-[13px] font-bold text-primary hover:bg-primary hover:text-white transition-colors"
              >
                <Navigation size={14} /> Navigate
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative min-h-[360px] lg:min-h-[600px] border border-line">
        <div ref={mapEl} className="absolute inset-0 z-0" role="region" aria-label="Map of stockists" />
        {error && (
          <div className="absolute inset-0 z-10 grid place-items-center bg-bg-100 p-6 text-center text-sm text-ink-500">
            The map couldn&apos;t be loaded. Please check your connection and try again.
          </div>
        )}
      </div>
    </div>
  );
}
