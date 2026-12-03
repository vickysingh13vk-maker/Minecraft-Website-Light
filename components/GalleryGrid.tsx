import Image from "next/image";
import type { GalleryImage } from "@/lib/gallery";

export default function GalleryGrid({ images, sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" }: { images: GalleryImage[]; sizes?: string }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {images.map((i) => (
        <figure key={i.src} className="relative aspect-[4/5] overflow-hidden border border-line bg-bg-100">
          <Image src={i.src} alt={i.alt} fill sizes={sizes} className="object-cover" />
        </figure>
      ))}
    </div>
  );
}
