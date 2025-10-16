export default function Footer() {
  return (
    <footer className="mt-10 md:mt-14 border-t">
      <div className="mx-auto max-w-6xl px-4 md:px-6 py-10">
        <div className="flex flex-col md:flex-row gap-8 md:gap-12">
          <div className="md:w-1/3">
            <div className="flex items-center gap-2 font-semibold">
              <span className="inline-block h-5 w-5 rounded-[4px] bg-brand" aria-hidden />
              <span>Sparknex</span>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              © {new Date().getFullYear()} Sparknex. We craft fast, accessible web & mobile apps with SEO built in.
            </p>
          </div>

          <nav className="grid grid-cols-2 sm:grid-cols-3 gap-6 text-sm md:flex-1">
            <a href="#services" className="hover:underline">
              Services
            </a>
            <a href="#cases" className="hover:underline">
              Case Studies
            </a>
            <a href="#process" className="hover:underline">
              Process
            </a>
            <a href="#team" className="hover:underline">
              Team
            </a>
            <a href="#testimonials" className="hover:underline">
              Testimonials
            </a>
            <a href="#contact" className="hover:underline">
              Contact
            </a>
          </nav>

          <form className="md:w-[360px] space-y-3">
            <label className="text-sm font-medium">Subscribe to updates</label>
            <div className="flex gap-2">
              <input type="email" placeholder="Email" className="flex-1 rounded-md border px-3 py-2 bg-background" />
              <button className="rounded-md bg-brand text-brand-foreground px-4 py-2 text-sm font-medium">
                Subscribe
              </button>
            </div>
          </form>
        </div>
      </div>
    </footer>
  )
}
