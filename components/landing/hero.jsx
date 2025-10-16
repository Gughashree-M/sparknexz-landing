export default function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-4 md:px-6 py-10 md:py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
        <div>
          <h1 className="text-pretty text-3xl md:text-5xl font-semibold">
            Ship web & mobile apps that rank and convert
          </h1>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Sparknex designs and builds high‑performance websites and cross‑platform mobile apps with technical SEO,
            accessibility, and analytics baked in from day one.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a href="#contact" className="rounded-md bg-primary text-primary-foreground px-5 py-3 text-sm font-medium">
              Book a consultation
            </a>
            <a href="#services" className="rounded-md border px-5 py-3 text-sm font-medium">
              View services
            </a>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-[4/3] rounded-xl border bg-secondary" />
          {/* Decorative lime dots */}
          <div className="absolute -top-3 -right-2 h-8 w-8 rounded-full bg-brand" aria-hidden />
          <div className="absolute bottom-8 -left-3 h-5 w-5 rounded-full bg-brand" aria-hidden />
        </div>
      </div>

      {/* Logos row */}
      <div className="mt-10 md:mt-14 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 items-center text-muted-foreground">
        {["amazon", "dribbble", "hubspot", "notion", "netflix", "zoom"].map((name) => (
          <div
            key={name}
            className="h-8 rounded-md bg-muted flex items-center justify-center text-xs uppercase tracking-wide"
          >
            {name}
          </div>
        ))}
      </div>
    </section>
  )
}
