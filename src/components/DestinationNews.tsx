import Image from "next/image";
import Link from "next/link";
import { images } from "@/lib/images";

const articles = [
  {
    image: images.beach,
    category: "Coast",
    title: "Sunrise Rituals on the Swahili Coast",
    href: "#",
  },
  {
    image: images.safari,
    category: "Safari",
    title: "Big Sky Country: A Weekend in the Mara",
    href: "#",
    featured: true,
  },
  {
    image: images.wildlife,
    category: "Wildlife",
    title: "Following the Migration Trail",
    href: "#",
  },
  {
    image: images.mountains,
    category: "Adventure",
    title: "Climbing Amboseli at First Light",
    href: "#",
  },
];

export default function DestinationNews() {
  return (
    <section id="news" className="bg-white px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="relative mb-8 aspect-[21/8] min-h-[180px] overflow-hidden sm:mb-10">
          <Image
            src={images.cityscape}
            alt="Nairobi cityscape"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/25" />
          <div className="absolute inset-0 flex items-end p-6 sm:p-10">
            <h2 className="text-2xl font-extrabold uppercase tracking-wide text-white sm:text-3xl">
              Destination Highlights
            </h2>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {articles.map((article) => (
            <article key={article.title} className="group">
              <div className="relative mb-4 aspect-square overflow-hidden">
                <Image
                  src={article.image}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                {article.featured && (
                  <span
                    className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center bg-magenta text-white"
                    aria-label="Featured"
                  >
                    ★
                  </span>
                )}
              </div>
              <p className="mb-1 text-xs font-bold uppercase tracking-widest text-teal">
                {article.category}
              </p>
              <h3 className="mb-3 text-base font-bold leading-snug text-ink">
                {article.title}
              </h3>
              <Link
                href={article.href}
                className="text-xs font-bold uppercase tracking-widest text-magenta underline underline-offset-4"
              >
                Read More
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
