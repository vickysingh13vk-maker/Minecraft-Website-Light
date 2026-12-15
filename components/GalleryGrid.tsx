"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import { useRef, useState } from "react";
import { gallery, homeGallery, type GalleryImage } from "@/lib/gallery";
import { ShopLink } from "@/components/ShopUI";

const filters = [
  { id: "all", label: "All photos" },
  { id: "blue", label: "Chorus Fruit Golden Apple Melon" },
  { id: "tropical", label: "Tropical" },
] as const;
type Filter = typeof filters[number]["id"];

export default function GalleryGrid({
  full = false,
  productPhotos,
  title,
}: {
  full?: boolean;
  productPhotos?: GalleryImage[];
  title?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [index, setIndex] = useState<number | null>(null);
  const images = (productPhotos ?? (full ? gallery : homeGallery)).filter(({ src }) => {
    if (filter === "all") return true;
    const tropical = src.startsWith("/Images/gallery/tropical-");
    return filter === "tropical" ? tropical : !tropical;
  });
  const selected = index === null ? undefined : images[index];

  function move(offset: number) {
    setIndex((current) => current === null ? null : (current + offset + images.length) % images.length);
  }

  return (
    <section id={productPhotos ? "product-photos" : "page-gallery"} className={`shop-section ${full ? "" : "shop-dark"}`} aria-label="Photo gallery">
      <div className="shop-wrap">
        {!full && (
          <div className="shop-section-heading">
            <h2 className="shop-title">{title ?? "From desk to day out"}</h2>
            <ShopLink href="/gallery">{productPhotos ? "View the gallery" : "View all photos"}</ShopLink>
          </div>
        )}
        {full && (
          <div className="shop-gallery-tools">
            <div className="shop-pills" role="group" aria-label="Filter photos by flavour">
              {filters.map(({ id, label }) => (
                <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}>
                  {label}
                </button>
              ))}
            </div>
            <span role="status">{images.length} photos</span>
          </div>
        )}
        <ul className={`shop-gallery-grid ${productPhotos ? "shop-product-photos" : full ? "shop-gallery-full" : "shop-gallery-four"}`}>
          {images.map((image, position) => (
            <li key={image.src}>
              <button
                type="button"
                aria-label={`View photo: ${image.alt}`}
                onClick={() => {
                  setIndex(position);
                  dialog.current?.showModal();
                }}
              >
                <Image src={image.src} alt={image.alt} fill sizes={productPhotos ? "(max-width: 640px) 45vw, (max-width: 1320px) 22vw, 300px" : "(max-width: 640px) 45vw, (max-width: 1000px) 30vw, 280px"} />
                <span className="shop-expand" aria-hidden="true"><Expand size={17} /></span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialog}
        className="shop-lightbox"
        aria-label="Gallery photo viewer"
        onClose={() => setIndex(null)}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.key === "ArrowRight" ? 1 : -1);
          }
        }}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
      >
        <div className="shop-lightbox-inner">
          <form method="dialog" className="shop-lightbox-close">
            <button type="submit" aria-label="Close photo"><X size={23} aria-hidden="true" /></button>
          </form>
          {selected && (
            <>
              <img src={selected.src} alt={selected.alt} />
              <div className="shop-lightbox-tools">
                <button type="button" onClick={() => move(-1)} aria-label="Previous photo"><ArrowLeft size={20} aria-hidden="true" /></button>
                <div role="status" className="shop-lightbox-caption">
                  <p>{selected.alt}</p>
                  <small>{(index ?? 0) + 1} of {images.length}</small>
                </div>
                <button type="button" onClick={() => move(1)} aria-label="Next photo"><ArrowRight size={20} aria-hidden="true" /></button>
              </div>
            </>
          )}
        </div>
      </dialog>
    </section>
  );
}
