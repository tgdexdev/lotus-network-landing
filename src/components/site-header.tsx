export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 md:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-white"
          aria-label="Lotus Network home"
        >
          <span
            aria-hidden
            className="grid size-8 place-items-center rounded-full border border-white/25 bg-white/10 backdrop-blur-sm transition group-hover:border-white/45"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-4 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
            >
              <path d="M12 20c0-4.5 2.2-7.5 5.5-9.2C14.8 9.2 12.8 6.8 12 4c-.8 2.8-2.8 5.2-5.5 6.8C9.8 12.5 12 15.5 12 20Z" />
              <path d="M12 20V10" />
            </svg>
          </span>
          <span className="font-[family-name:var(--font-display)] text-xl tracking-wide">
            Lotus Network
          </span>
        </a>

        <nav className="hidden items-center gap-8 text-sm text-white/80 md:flex">
          <a href="#services" className="transition hover:text-white">
            Services
          </a>
          <a href="#approach" className="transition hover:text-white">
            Approach
          </a>
          <a
            href="#contact"
            className="rounded-md border border-white/30 bg-white/10 px-3.5 py-2 text-white backdrop-blur-sm transition hover:border-white/50 hover:bg-white/15"
          >
            Contact
          </a>
        </nav>

        <a
          href="#contact"
          className="rounded-md border border-white/30 bg-white/10 px-3 py-2 text-sm text-white backdrop-blur-sm transition hover:bg-white/15 md:hidden"
        >
          Contact
        </a>
      </div>
    </header>
  )
}
