"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { MapPin, Navigation, Search, X } from "lucide-react";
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
    info.setContent(`<strong>${s.name}</strong><br/>${s.area ? s.area + "<br/>" : ""}${s.city} ${s.postcode}<br/><a href="${directionsUrl(s)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin-top:6px;font-weight:700;color:#44A148">Navigate →</a>`);
    info.open({ map, anchor: mk });
  };

  return {
    setStores(list, query) {
      info.close();
      clusterer?.clearMarkers();
      clusterer?.setMap(null);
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
      clusterer?.setMap(null);
      info.close();
    },
  };
}

async function createLeafletAdapter(
  el: HTMLElement,
  onSelect: (id: number) => void,
  onTileAvailability: (available: boolean) => void,
): Promise<Adapter> {
  const leaflet = (await import("leaflet")).default;
  (window as any).L = leaflet;
  await import("leaflet.markercluster");
  const map = leaflet.map(el, { scrollWheelZoom: false }).setView([54.2, -3.2], 6);
  let tileErrors = 0;
  let loadedTiles = 0;
  const tiles = leaflet.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  });
  tiles.on("loading", () => { tileErrors = 0; loadedTiles = 0; });
  tiles.on("tileerror", () => { tileErrors += 1; });
  tiles.on("tileload", () => { loadedTiles += 1; });
  tiles.on("load", () => {
    if (tileErrors || loadedTiles) onTileAvailability(loadedTiles > 0);
  });
  tiles.addTo(map);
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
        mk.bindPopup(`<strong>${s.name}</strong><br/>${s.area ? s.area + "<br/>" : ""}${s.city} ${s.postcode}<br/><a href="${directionsUrl(s)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin-top:6px;font-weight:700;color:#44A148">Navigate →</a>`);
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

const normalise = (value: string) =>
  value.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ").trim();

const searchableStores = stores.map((store) => ({
  store,
  text: normalise([store.name, store.area, store.city, store.postcode].join(" ")),
  postcode: normalise(store.postcode).replace(/\s/g, ""),
}));

export default function StoreLocator() {
  const mapEl = useRef<HTMLDivElement>(null);
  const mapPanel = useRef<HTMLDivElement>(null);
  const adapter = useRef<Adapter | null>(null);
  const searchInput = useRef<HTMLInputElement>(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);
  const [tilesUnavailable, setTilesUnavailable] = useState(false);
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(5);
  const [active, setActive] = useState<number | null>(null);

  const results = useMemo(() => {
    const words = normalise(query).split(" ").filter(Boolean);
    if (!words.length) return stores;
    const compact = words.join("");
    return searchableStores
      .filter(({ text, postcode }) => words.every((word) => text.includes(word)) || postcode.includes(compact))
      .map(({ store }) => store);
  }, [query]);

  useEffect(() => {
    let cancelled = false;
    if (!mapEl.current) return;

    // Defer initialisation so the first Strict Mode effect can clean up before
    // an adapter touches the map element.
    const timer = window.setTimeout(async () => {
      if (!mapEl.current) return;
      try {
        const map = GOOGLE_KEY
          ? await createGoogleAdapter(mapEl.current, setActive)
          : await createLeafletAdapter(mapEl.current, setActive, (available) => {
              if (!cancelled) setTilesUnavailable(!available);
            });
        if (cancelled) {
          map.destroy();
          return;
        }
        adapter.current = map;
        setReady(true);
      } catch {
        if (!cancelled) setError(true);
      }
    }, 0);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      adapter.current?.destroy();
      adapter.current = null;
    };
  }, []);

  useEffect(() => {
    if (ready) adapter.current?.setStores(results, query);
  }, [results, ready, query]);

  function updateSearch(value: string) {
    setQuery(value);
    setVisibleCount(5);
    setActive(null);
  }

  function clearSearch() {
    updateSearch("");
    searchInput.current?.focus();
  }

  function focusStore(store: Store) {
    setActive(store.id);
    adapter.current?.focus(store);
    if (window.matchMedia("(max-width: 880px)").matches) {
      mapPanel.current?.focus({ preventScroll: true });
      mapPanel.current?.scrollIntoView({ block: "center" });
    }
  }

  return (
    <div className="shop-locator">
      <div className="shop-store-listing">
        <form role="search" onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="store-search">Search stockists</label>
          <div className="shop-store-field">
            <Search size={20} aria-hidden="true" />
            <input
              ref={searchInput}
              id="store-search"
              value={query}
              onChange={(event) => updateSearch(event.target.value)}
              type="search"
              placeholder="Town, postcode or shop name"
            />
            {query && (
              <button type="button" onClick={clearSearch} aria-label="Clear search">
                <X size={19} aria-hidden="true" />
              </button>
            )}
          </div>
        </form>

        <p className="shop-store-count" role="status">
          {results.length} {results.length === 1 ? "stockist" : "stockists"}
        </p>
        {results.length === 0 ? (
          <div className="shop-store-empty">
            <strong>No shops found for “{query}”</strong>
            <p>Try a town or the first part of a postcode, such as SA1 or UB6.</p>
            <button type="button" onClick={clearSearch}>Clear search</button>
          </div>
        ) : (
          <>
          <ul className="shop-store-results" aria-label="Stockists">
            {results.slice(0, visibleCount).map((store) => (
              <li key={store.id} data-active={active === store.id}>
                <strong>{store.name}</strong>
                <span>{[store.area, store.city, store.postcode].filter(Boolean).join(" · ")}</span>
                <div className="shop-store-links">
                  <a
                    href={directionsUrl(store)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Directions to ${store.name} (opens in a new tab)`}
                  >
                    <Navigation size={15} aria-hidden="true" /> Directions
                  </a>
                  {ready && (
                    <button
                      type="button"
                      onClick={() => focusStore(store)}
                      aria-label={`Show ${store.name} on map`}
                      aria-pressed={active === store.id}
                    >
                      <MapPin size={15} aria-hidden="true" /> Show on map
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
          {visibleCount < results.length && (
            <button className="shop-more-stores" type="button" onClick={() => setVisibleCount((count) => count + 5)}>
              Show more stockists
            </button>
          )}
          </>
        )}
      </div>

      <div className="shop-map-panel" ref={mapPanel} tabIndex={-1} role="region" aria-label="Map of stockists">
        <div ref={mapEl} className="shop-map" />
        {!ready && (
          <div className="shop-map-status" role="status">
            {error ? "The map couldn’t load. You can still get directions from the list." : "Loading map…"}
          </div>
        )}
        {ready && tilesUnavailable && (
          <p className="shop-map-tile-note" role="status">
            The map background couldn’t load. Directions are still available from the list.
          </p>
        )}
      </div>
    </div>
  );
}
