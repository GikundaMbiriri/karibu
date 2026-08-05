import Image from "next/image";
import Link from "next/link";
import { images } from "@/lib/images";

const promos = [
  {
    image: images.promo1,
    title: "Hidden Nairobi",
    body: "Street food alleys, rooftop bars, and neighbourhood walks beyond the usual itinerary.",
  },
  {
    image: images.promo2,
    title: "Coastal Escape",
    body: "Dhow sails, coral reefs, and Swahili hospitality along the Indian Ocean shore.",
  },
];

export default function DualPromo() {
  return (
    <section className="px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2">
        {promos.map((promo) => (
          <article key={promo.title} className="overflow-hidden bg-magenta text-white">
            <div className="relative aspect-[16/10]">
              <Image
                src={promo.image}
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="p-6 sm:p-8">
              <h3 className="mb-3 text-xl font-extrabold uppercase tracking-wide">
                {promo.title}
              </h3>
              <p className="mb-4 text-sm leading-relaxed text-white/90">
                {promo.body}
              </p>
              <Link
                href="#"
                className="text-xs font-bold uppercase tracking-widest underline underline-offset-4"
              >
                Discover
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
