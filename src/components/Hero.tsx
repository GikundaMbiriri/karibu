import Image from "next/image";
import { images } from "@/lib/images";

export default function Hero() {
  return (
    <section className="relative h-[52vh] min-h-[320px] w-full overflow-hidden sm:h-[62vh] sm:min-h-[420px]">
      <Image
        src={images.hero}
        alt="Acacia tree on the Kenyan savannah at sunset"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
    </section>
  );
}
