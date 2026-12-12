"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { gallery, homeGallery } from "@/lib/gallery";
export default function GalleryGrid({ full = false }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const images = full ? gallery : homeGallery;
  const [index, setIndex] = useState(0);
  const Heading = full ? "h1" : "h2";
  return (
    <div className={full ? "band full-gallery" : "band"}>
      <section id="page-gallery">
        <span className="intro">In the wild</span>
        <Heading className="title">From desk to beach</Heading>
        <div className="photos">
          {images.map((image, i) => (
            <button
              key={image.src}
              onClick={() => {
                setIndex(i);
                dialog.current?.showModal();
              }}
            >
              <img loading="lazy" src={image.src} alt={image.alt} />
            </button>
          ))}
        </div>
        {!full && (
          <Link href="/gallery" className="btn mt-8">
            View all photos →
          </Link>
        )}
        <dialog ref={dialog} id="light" aria-label="Gallery photo">
          <form method="dialog">
            <button aria-label="Close photo">×</button>
          </form>
          <img
            className="mx-auto"
            src={images[index].src}
            alt={images[index].alt}
          />
          <p>{images[index].alt}</p>
        </dialog>
      </section>
    </div>
  );
}
