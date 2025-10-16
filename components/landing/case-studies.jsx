import SectionLabel from "./section-label"

export default function CaseStudies() {
  return (
    <section id="cases" className="py-10 md:py-14">
      <SectionLabel
        label="Case Studies"
        helper="Real examples of how our web, mobile, and SEO work improved growth and performance."
      />
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mt-6 rounded-2xl bg-foreground text-background p-5 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {[
              "For a national retailer, we migrated to Next.js, improved Core Web Vitals, and grew organic traffic by 38%.",
              "For a B2B SaaS, we launched a React Native app and implemented app‑store SEO, increasing signups by 25%.",
              "For an edtech startup, schema markup and content strategy boosted rankings to page 1 for 15+ keywords.",
            ].map((text, i) => (
              <div key={i} className="rounded-xl border border-white/20 p-5">
                <p className="text-sm leading-relaxed opacity-90">{text}</p>
                <a
                  href="#"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4"
                >
                  Learn more <span aria-hidden>↗</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
