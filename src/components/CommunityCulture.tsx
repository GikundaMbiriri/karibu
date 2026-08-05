import Image from "next/image";
import Link from "next/link";
import { images } from "@/lib/images";

export default function CommunityCulture() {
  return (
    <section id="experiences" className="bg-white px-4 pb-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-3 md:grid-cols-12 md:gap-4">
        {/* Top row: wide image + overlay text */}
        <div className="relative col-span-full aspect-[21/9] min-h-[200px] overflow-hidden md:aspect-[2.4/1]">
          <Image
            src={images.crowd}
            alt="Community celebration"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-y-0 right-0 flex w-full items-end bg-gradient-to-l from-magenta/95 via-magenta/70 to-transparent p-6 sm:w-1/2 sm:items-center sm:p-10">
            <div className="text-white sm:ml-auto sm:max-w-xs">
              <h2 className="mb-3 text-xl font-extrabold uppercase tracking-wide sm:text-2xl">
                Community & Culture
              </h2>
              <p className="mb-4 text-sm leading-relaxed text-white/90">
                Festivals, markets, and everyday rituals — the heartbeat of
                Kenyan life, told through people and place.
              </p>
              <Link
                href="#"
                className="text-xs font-bold uppercase tracking-widest underline underline-offset-4"
              >
                Explore Culture
              </Link>
            </div>
          </div>
        </div>

        {/* Middle row */}
        <div className="relative col-span-full aspect-square overflow-hidden sm:col-span-4 md:col-span-3">
          <Image
            src={images.market}
            alt="Local market"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 25vw"
          />
        </div>
        <div className="col-span-full flex flex-col justify-center bg-magenta p-8 text-white sm:col-span-4 md:col-span-6 md:p-10">
          <h3 className="mb-3 text-lg font-extrabold uppercase tracking-wide sm:text-xl">
            Meet the Makers
          </h3>
          <p className="mb-5 text-sm leading-relaxed text-white/90">
            From beadwork cooperatives to contemporary galleries, discover the
            artisans shaping Kenya&apos;s creative future.
          </p>
          <Link
            href="#"
            className="text-xs font-bold uppercase tracking-widest underline underline-offset-4"
          >
            Learn More
          </Link>
        </div>
        <div className="relative col-span-full aspect-square overflow-hidden sm:col-span-4 md:col-span-3">
          <Image
            src={images.dancers}
            alt="Traditional dancers"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 25vw"
          />
        </div>

        {/* Bottom row */}
        <div className="relative col-span-full aspect-square overflow-hidden sm:col-span-5 md:col-span-4">
          <Image
            src={images.crafts}
            alt="Handmade crafts"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
        <div className="col-span-full flex flex-col justify-center bg-magenta p-8 text-white sm:col-span-7 md:col-span-8 md:p-10">
          <h3 className="mb-3 text-lg font-extrabold uppercase tracking-wide sm:text-xl">
            Stories from the Ground
          </h3>
          <p className="max-w-xl text-sm leading-relaxed text-white/90">
            Walk with locals through neighbourhoods, hear oral histories, and
            experience hospitality that turns first visits into lifelong
            connections.
          </p>
        </div>
      </div>
    </section>
  );
}
