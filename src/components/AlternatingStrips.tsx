import Image from "next/image";
import Link from "next/link";
import { images } from "@/lib/images";

const strips = [
  {
    image: images.stay1,
    title: "Where to Stay",
    body: "Boutique lodges, heritage hotels, and eco-camps — rest well between adventures.",
    imageSide: "left" as const,
  },
  {
    image: images.pool,
    title: "Slow Luxury",
    body: "Poolside afternoons and verandah sunsets designed for unhurried travellers.",
    imageSide: "right" as const,
  },
  {
    image: images.sport1,
    title: "On the Pitch",
    body: "From local derbies to stadium nights — sport is community in Kenya.",
    imageSide: "left" as const,
  },
  {
    image: images.sport2,
    title: "Game Day",
    body: "Feel the roar under the floodlights and join the fans who make match day magic.",
    imageSide: "right" as const,
  },
];

export default function AlternatingStrips() {
  return (
    <section className="space-y-3 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-3">
        {strips.map((strip) => {
          const imageFirst = strip.imageSide === "left";
          return (
            <div
              key={strip.title}
              className="grid overflow-hidden md:grid-cols-2"
            >
              <div
                className={`relative aspect-[4/3] md:aspect-auto md:min-h-[320px] ${
                  imageFirst ? "order-1" : "order-1 md:order-2"
                }`}
              >
                <Image
                  src={strip.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div
                className={`flex flex-col justify-center bg-teal p-8 text-white sm:p-10 ${
                  imageFirst ? "order-2" : "order-2 md:order-1"
                }`}
              >
                <h3 className="mb-3 text-xl font-extrabold uppercase tracking-wide sm:text-2xl">
                  {strip.title}
                </h3>
                <p className="mb-5 max-w-md text-sm leading-relaxed text-white/90">
                  {strip.body}
                </p>
                <Link
                  href="#"
                  className="text-xs font-bold uppercase tracking-widest underline underline-offset-4"
                >
                  Learn More
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
