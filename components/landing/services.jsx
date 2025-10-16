import SectionLabel from "./section-label"

const cards = [
  { title: "Web App Development" },
  { title: "Mobile App Development" },
  { title: "Technical SEO & Site Performance" },
  { title: "Content & On‑page SEO" },
  { title: "API & Integrations" },
  // { title: "Analytics, Tracking & CRO" },
]

export default function Services() {
  return (
    <section id="services" className="py-10 md:py-14">
      <SectionLabel
        label="Services"
        helper="Full‑stack web and mobile development with SEO-first architecture to grow traffic and conversions."
      />
      <div className="mx-auto max-w-6xl px-4 md:px-6 mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
        {cards.map((c, i) => (
          <article key={i} className="rounded-xl border bg-card p-5 md:p-6 flex items-start justify-between gap-4">
            <div>
              <span className="inline-block rounded-md bg-brand text-brand-foreground px-2 py-1 text-xs font-semibold">
                Learn more
              </span>
              <h3 className="mt-3 text-lg md:text-xl font-semibold">{c.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                We build fast, accessible experiences with clean architecture, robust testing, and measurable results.
              </p>
            </div>
            <div className="hidden sm:block h-20 w-28 rounded-md bg-muted" aria-hidden />
          </article>
        ))}
      </div>
    </section>
  )
}
