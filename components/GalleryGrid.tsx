import Image from "next/image";
import type { GalleryImage } from "@/lib/gallery";

export default function GalleryGrid({ images, sizes = "(max-width: 768px) 100vw, 33vw" }: { images: GalleryImage[]; sizes?: string }) {
  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 [&>figure]:mb-4">
      {images.map((i) => (
        <figure key={i.src} className="break-inside-avoid overflow-hidden border border-line bg-bg-100">
          <Image src={i.src} alt={i.alt} width={i.w} height={i.h} sizes={sizes} className="w-full h-auto" />
        </figure>
      ))}
    </div>
  );
}
