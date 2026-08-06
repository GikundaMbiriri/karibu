import Image from "next/image";
import Link from "next/link";

const tiles = [
  {
    image: "/K33.jpg",
    title: "Attractions",
    body: "From the only city national park in the world to being hypnotized by fresh air, pristine beauty, and incredible wildlife. Discover something there is no word for.",
    cta: "Experience Big, Bold and Breathtaking",
    overlay: false,
  },
  {
    image: "/K10.jpg",
    title: "Live Music",
    body: "Wherever the night takes you, let Kenya's live music scene move your soul!",
    cta: "Find the Beat of Your Own Drum",
    overlay: true,
  },
  {
    image: "/K8.jpg",
    title: "Arts & Culture",
    body: "In Kenya, you can't help but feel the art — spilling into the streets, echoing throughout the nation, from the city, to the savanna to the coast.",
    cta: "Color Outside the Lines",
    overlay: false,
  },
  {
    image: "/K9.jpg",
    title: "Shopping",
    body: "Bring your style, your colors, your show up and glow up. Kenya is where you can be the brightest version of you with iconic fashion, art, music and culture.",
    cta: "Indulge and Spoil Yourself",
    overlay: false,
  },
];

export default function GalleryRow() {
  return (
    <section className="bg-white py-6 sm:py-8 lg:py-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 sm:grid-cols-2">
          {tiles.map((tile) => (
            <article
              key={tile.title}
              className="relative aspect-[16/10] min-h-[200px] overflow-hidden sm:aspect-[16/11] lg:min-h-[240px]"
            >
              <Image
                src={tile.image}
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 50vw"
              />
              {tile.overlay && (
                <div className="absolute inset-0 bg-magenta/70" aria-hidden />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/25 to-black/20" />
              <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white sm:px-10 lg:px-14">
                <h2 className="mb-3 text-2xl font-extrabold uppercase tracking-wide sm:text-3xl">
                  {tile.title}
                </h2>
                <p className="mb-5 max-w-md text-xs leading-relaxed text-white/95 sm:text-sm">
                  {tile.body}
                </p>
                <Link
                  href="#"
                  className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest transition-opacity hover:opacity-80 sm:text-xs"
                >
                  {tile.cta}
                  <span aria-hidden>▶</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
