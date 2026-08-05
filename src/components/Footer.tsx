import Link from "next/link";

const columns = [
  {
    title: "Company",
    links: ["About Us", "Our Story", "Careers", "Press"],
  },
  {
    title: "Explore",
    links: ["Destinations", "Experiences", "Dining", "Events"],
  },
  {
    title: "Magazine",
    links: ["Latest Stories", "Culture", "Travel Tips", "Guides"],
  },
  {
    title: "Legal",
    links: ["Privacy Policy", "Terms of Use", "Cookies", "Contact"],
  },
];

export default function Footer() {
  return (
    <footer className="bg-magenta text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-col gap-8 border-b border-white/20 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <Link href="/" className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            Karibu
          </Link>
          <form
            className="flex w-full max-w-md overflow-hidden rounded-sm bg-white"
            action="#"
          >
            <input
              type="search"
              placeholder="Search destinations..."
              className="min-w-0 flex-1 px-4 py-3 text-sm text-ink outline-none placeholder:text-muted"
              aria-label="Search"
            />
            <button
              type="submit"
              className="bg-magenta-dark px-5 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-ink"
            >
              Go
            </button>
          </form>
        </div>

        <div className="grid grid-cols-2 gap-8 py-10 sm:grid-cols-4">
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-white/70">
                {col.title}
              </h3>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-sm text-white/90 transition-opacity hover:opacity-70"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-start justify-between gap-6 border-t border-white/20 pt-8 sm:flex-row sm:items-center">
          <div className="flex gap-4">
            {["Facebook", "Instagram", "X", "YouTube"].map((name) => (
              <Link
                key={name}
                href="#"
                aria-label={name}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 text-xs font-bold transition-colors hover:bg-white hover:text-magenta"
              >
                {name[0]}
              </Link>
            ))}
          </div>
          <p className="text-sm text-white/70">
            © {new Date().getFullYear()} Karibu. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
