import Image from "next/image";
import Link from "next/link";
import { images } from "@/lib/images";

export default function StorySection() {
  return (
    <section className="px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-3 md:grid-cols-12 md:gap-4">
        <div className="relative aspect-[3/4] overflow-hidden md:col-span-4">
          <Image
            src={images.person1}
            alt="Local storyteller"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
        <div className="relative aspect-[3/4] overflow-hidden md:col-span-4">
          <Image
            src={images.person2}
            alt="Traveler portrait"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
        <div className="flex flex-col justify-center bg-teal p-8 text-white md:col-span-4 md:p-10">
          <h2 className="mb-4 text-2xl font-extrabold uppercase tracking-wide">
            Voices of Kenya
          </h2>
          <p className="mb-6 text-sm leading-relaxed text-white/90">
            &ldquo;Every journey here begins with a greeting. Karibu taught me
            that welcome is not a word — it is a way of being.&rdquo;
          </p>
          <p className="mb-6 text-xs font-semibold uppercase tracking-widest text-white/70">
            — Amina, Nairobi
          </p>
          <Link
            href="#"
            className="text-xs font-bold uppercase tracking-widest underline underline-offset-4"
          >
            Read Her Story
          </Link>
        </div>
      </div>
    </section>
  );
}
