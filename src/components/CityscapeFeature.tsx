import Image from "next/image";
import Link from "next/link";
import { images } from "@/lib/images";

export default function CityscapeFeature() {
  return (
    <section className="relative px-4 py-6 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden">
        <div className="relative aspect-[21/9] min-h-[240px]">
          <Image
            src={images.nairobiNight}
            alt="City skyline at sunset"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute left-4 top-1/2 max-w-sm -translate-y-1/2 bg-magenta p-6 text-white sm:left-8 sm:p-8 md:left-12">
            <h2 className="mb-3 text-xl font-extrabold uppercase tracking-wide sm:text-2xl">
              After Dark
            </h2>
            <p className="mb-4 text-sm leading-relaxed text-white/90">
              Rooftops, live jazz, and neon streets — Kenya&apos;s cities come
              alive when the sun goes down.
            </p>
            <Link
              href="#"
              className="text-xs font-bold uppercase tracking-widest underline underline-offset-4"
            >
              Night Guide
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
