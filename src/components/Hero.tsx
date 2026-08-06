import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-[64vh] min-h-[400px] w-full overflow-hidden sm:h-[74vh] sm:min-h-[520px]">
      <Image
        src="/k1.jpg"
        alt="Karibu Kenya"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
    </section>
  );
}
