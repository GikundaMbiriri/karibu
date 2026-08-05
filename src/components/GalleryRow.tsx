import Image from "next/image";
import { images } from "@/lib/images";

const thumbs = [
  { src: images.gallery1, caption: "Lamu lanes" },
  { src: images.gallery2, caption: "Market day" },
  { src: images.gallery3, caption: "Savannah light" },
  { src: images.gallery4, caption: "Wildlife" },
  { src: images.gallery5, caption: "Coast" },
  { src: images.gallery6, caption: "Big five" },
];

export default function GalleryRow() {
  return (
    <section className="bg-white px-4 pb-12 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6 md:gap-4">
        {thumbs.map((item) => (
          <figure key={item.caption}>
            <div className="relative mb-2 aspect-square overflow-hidden">
              <Image
                src={item.src}
                alt={item.caption}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 50vw, 16vw"
              />
            </div>
            <figcaption className="text-center text-xs font-medium uppercase tracking-wide text-muted">
              {item.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
