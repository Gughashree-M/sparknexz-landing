export default function Testimonials() {
  return (
    <section id="testimonials" className="py-10 md:py-14">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <span className="inline-flex rounded-md bg-brand text-brand-foreground px-2 py-1 text-sm font-semibold">
          Testimonials
        </span>
        <div className="mt-6 rounded-2xl bg-foreground text-background p-6 md:p-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <blockquote key={i} className="rounded-xl border border-white/15 p-4">
                <p className="text-sm leading-relaxed opacity-90">
                  “We’ve worked with Sparknex for the past year—site speed, search visibility, and app quality all
                  improved noticeably.”
                </p>
                <footer className="mt-4 text-xs opacity-80">John Smith — Marketing Director</footer>
              </blockquote>
            ))}
          </div>
          <div className="mt-6 flex items-center justify-between text-background/80">
            <button aria-label="Previous" className="rounded-full border border-white/30 p-2">
              ←
            </button>
            <div className="flex items-center gap-2">
              {[0, 1, 2, 3, 4].map((d) => (
                <span key={d} className={`h-1.5 w-1.5 rounded-full ${d === 2 ? "bg-brand" : "bg-white/50"}`} />
              ))}
            </div>
            <button aria-label="Next" className="rounded-full border border-white/30 p-2">
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
