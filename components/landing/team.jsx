import SectionLabel from "./section-label"

const members = [
  { name: "John Smith", role: "CEO and Founder" },
  { name: "Jane Doe", role: "Director of Operations" },
  { name: "Michael Brown", role: "Senior SEO Specialist" },
  { name: "Emily Johnson", role: "PPC Manager" },
  { name: "Brian Williams", role: "Social Media Specialist" },
  { name: "Sarah Kim", role: "Content Creator" },
]

export default function Team() {
  return (
    <section id="team" className="py-10 md:py-14">
      <SectionLabel label="Team" helper="Meet the skilled and experienced team behind our successful strategies." />
      <div className="mx-auto max-w-6xl px-4 md:px-6 mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {members.map((m, i) => (
          <article key={i} className="rounded-2xl border p-5">
            <div className="flex items-center gap-4">
              <img
                src={`/placeholder.svg?height=56&width=56&query=team avatar`}
                alt=""
                className="h-14 w-14 rounded-full border bg-muted"
              />
              <div>
                <h3 className="font-semibold">{m.name}</h3>
                <p className="text-sm text-muted-foreground">{m.role}</p>
              </div>
              <span className="ml-auto inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand text-[10px]">
                in
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              3–10+ years of experience across SEO, PPC, social, and content with a track record of growth.
            </p>
          </article>
        ))}
      </div>
      <div className="mx-auto max-w-6xl px-4 md:px-6 mt-4">
        <a href="#" className="inline-flex rounded-md border px-4 py-2 text-sm font-medium">
          See all team
        </a>
      </div>
    </section>
  )
}
