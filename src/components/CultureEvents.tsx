import Image from "next/image";
import { images } from "@/lib/images";

const events = [
  {
    image: images.art1,
    meta: "15 Mar · Exhibition",
    body: "Contemporary Kenyan painters reinterpret the landscape through colour and memory at the Nairobi gallery district.",
  },
  {
    image: images.art2,
    meta: "22 Mar · Open Studio",
    body: "Meet ceramicists and textile artists in their workshops during a weekend of open studios across the city.",
  },
  {
    image: images.art3,
    meta: "5 Apr · Performance",
    body: "Music, spoken word, and dance collide in an evening celebrating East African creative collaboration.",
  },
];

export default function CultureEvents() {
  return (
    <section className="bg-white px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-8 text-center text-2xl font-extrabold uppercase tracking-wide text-ink sm:mb-10 sm:text-3xl">
          Culture & Art Events
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          {events.map((event) => (
            <article key={event.meta}>
              <div className="relative mb-4 aspect-[16/10] overflow-hidden">
                <Image
                  src={event.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <p className="mb-2 text-xs font-bold uppercase tracking-widest text-teal">
                {event.meta}
              </p>
              <p className="text-sm leading-relaxed text-muted">{event.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
