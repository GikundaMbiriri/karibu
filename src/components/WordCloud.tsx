const tags = [
  { label: "Nairobi", size: "text-4xl sm:text-6xl", color: "text-teal" },
  { label: "Mombasa", size: "text-3xl sm:text-5xl", color: "text-teal-dark" },
  { label: "Lamu", size: "text-2xl sm:text-4xl", color: "text-teal-light" },
  { label: "Kisumu", size: "text-xl sm:text-3xl", color: "text-teal" },
  { label: "Nakuru", size: "text-2xl sm:text-4xl", color: "text-teal-dark" },
  { label: "Malindi", size: "text-lg sm:text-2xl", color: "text-teal-light" },
  { label: "Watamu", size: "text-xl sm:text-3xl", color: "text-teal" },
  { label: "Naivasha", size: "text-lg sm:text-2xl", color: "text-teal-dark" },
  { label: "Eldoret", size: "text-base sm:text-xl", color: "text-teal-light" },
  { label: "Tsavo", size: "text-2xl sm:text-4xl", color: "text-teal" },
  { label: "Amboseli", size: "text-xl sm:text-3xl", color: "text-teal-dark" },
  { label: "Diani", size: "text-3xl sm:text-5xl", color: "text-teal-light" },
  { label: "Maasai Mara", size: "text-2xl sm:text-4xl", color: "text-teal" },
  { label: "Kilifi", size: "text-lg sm:text-2xl", color: "text-teal-dark" },
  { label: "Nyeri", size: "text-base sm:text-xl", color: "text-teal-light" },
];

export default function WordCloud() {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-10 text-center text-sm font-bold uppercase tracking-[0.2em] text-muted">
          Explore Destinations
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-center sm:gap-x-8 sm:gap-y-4">
          {tags.map((tag) => (
            <a
              key={tag.label}
              href="#destinations"
              className={`font-extrabold uppercase tracking-tight transition-opacity hover:opacity-70 ${tag.size} ${tag.color}`}
            >
              {tag.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
