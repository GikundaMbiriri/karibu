const rows = [
  [
    { label: "Arts", tone: "light" },
    { label: "Kisumu", tone: "light" },
    { label: "Nairobi", tone: "bold" },
    { label: "Diani", tone: "light" },
    { label: "Kilifi", tone: "bold" },
    { label: "Nakuru", tone: "light" },
  ],
  [
    { label: "Masai Mara", tone: "bold" },
    { label: "Mount Kenya", tone: "light" },
    { label: "Amboseli", tone: "bold" },
    { label: "Tsavo", tone: "light" },
  ],
  [
    { label: "Kampala", tone: "light" },
    { label: "Dar Es Salaam", tone: "bold" },
    { label: "Nanyuki", tone: "light" },
    { label: "Naivasha", tone: "bold" },
  ],
  [
    { label: "Eldoret", tone: "light" },
    { label: "Mombasa", tone: "light" },
    { label: "Lamu", tone: "bold" },
    { label: "Malindi", tone: "light" },
    { label: "Watamu", tone: "bold" },
  ],
];

export default function SocialGrid() {
  return (
    <section className="overflow-hidden border-t border-magenta bg-white py-6 sm:py-8 lg:py-10">
      <div className="flex w-full flex-col items-center justify-center gap-1 sm:gap-1.5 lg:gap-2">
        {rows.map((row, i) => (
          <p
            key={i}
            className="flex w-[110%] flex-wrap items-baseline justify-center gap-x-3 text-center text-2xl font-extrabold uppercase leading-none tracking-tight sm:w-full sm:gap-x-5 sm:text-4xl lg:gap-x-7 lg:text-5xl xl:text-6xl"
          >
            {row.map((place) => (
              <span
                key={place.label}
                className={
                  place.tone === "bold" ? "text-sky" : "text-[#9ec9e0]"
                }
              >
                {place.label}
              </span>
            ))}
          </p>
        ))}
      </div>
    </section>
  );
}
