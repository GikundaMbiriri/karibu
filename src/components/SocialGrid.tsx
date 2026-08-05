import Image from "next/image";
import { images } from "@/lib/images";

const shots = [
  { src: images.social1, span: "col-span-2 row-span-2" },
  { src: images.social2, span: "col-span-1 row-span-1" },
  { src: images.social3, span: "col-span-1 row-span-1" },
  { src: images.social4, span: "col-span-1 row-span-2" },
  { src: images.social5, span: "col-span-1 row-span-1" },
  { src: images.social6, span: "col-span-1 row-span-1" },
  { src: images.social7, span: "col-span-2 row-span-1" },
  { src: images.social8, span: "col-span-1 row-span-1" },
  { src: images.social9, span: "col-span-1 row-span-1" },
  { src: images.social10, span: "col-span-1 row-span-1" },
];

export default function SocialGrid() {
  return (
    <section className="bg-white px-4 py-12 sm:px-6 lg:px-8 lg:pb-16">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-2 text-center text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl">
          @Karibu
        </h2>
        <p className="mb-8 text-center text-sm text-muted">
          Moments from the road — follow along
        </p>
        <div className="grid auto-rows-[120px] grid-cols-2 gap-2 sm:auto-rows-[140px] sm:grid-cols-4 md:auto-rows-[160px] md:gap-3">
          {shots.map((shot, i) => (
            <div
              key={i}
              className={`relative overflow-hidden ${shot.span}`}
            >
              <Image
                src={shot.src}
                alt={`Karibu social ${i + 1}`}
                fill
                className="object-cover transition-transform duration-500 hover:scale-105"
                sizes="(max-width: 640px) 50vw, 25vw"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
