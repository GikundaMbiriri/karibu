import Image from "next/image";
import Link from "next/link";
import { images } from "@/lib/images";

const places = [
  { image: images.place1, title: "Nairobi", location: "Capital City" },
  { image: images.place2, title: "Amboseli", location: "National Park" },
  { image: images.place3, title: "Diani", location: "South Coast" },
  { image: images.place4, title: "Maasai Mara", location: "Conservancy" },
  { image: images.place5, title: "Tsavo", location: "National Park" },
];

export default function PopularPlaces() {
  return (
    <section id="destinations" className="bg-white px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-8 text-center text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl">
          Popular Places
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 md:gap-4">
          {places.map((place) => (
            <Link
              key={place.title}
              href="#"
              className="group overflow-hidden bg-white transition-opacity hover:opacity-95"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={place.image}
                  alt={place.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 50vw, 20vw"
                />
              </div>
              <div className="border-b-4 border-magenta bg-white px-3 py-3">
                <h3 className="text-sm font-bold uppercase tracking-wide text-ink">
                  {place.title}
                </h3>
                <p className="text-xs text-muted">{place.location}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
