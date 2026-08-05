import Image from "next/image";
import Link from "next/link";
import { images } from "@/lib/images";

const events = [
  {
    image: images.event1,
    title: "Jazz Under the Stars",
    date: "12 April · Nairobi",
  },
  {
    image: images.event2,
    title: "Coastal Food Festival",
    date: "26 April · Mombasa",
  },
];

export default function WhatsOn() {
  return (
    <section className="bg-white px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-8 text-center text-2xl font-extrabold uppercase tracking-wide text-ink sm:mb-10 sm:text-3xl">
          What&apos;s On
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {events.map((event) => (
            <article key={event.title} className="overflow-hidden">
              <div className="relative aspect-[16/9]">
                <Image
                  src={event.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="bg-teal-dark p-6 text-white sm:p-8">
                <h3 className="mb-2 text-xl font-extrabold uppercase tracking-wide">
                  {event.title}
                </h3>
                <p className="mb-4 text-sm text-white/80">{event.date}</p>
                <Link
                  href="#"
                  className="text-xs font-bold uppercase tracking-widest underline underline-offset-4"
                >
                  Get Tickets
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
