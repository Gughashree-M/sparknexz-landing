export default function Contact() {
  return (
    <section id="contact" className="py-10 md:py-14">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="flex items-end gap-4">
          <span className="inline-flex rounded-md bg-brand text-brand-foreground px-2 py-1 text-sm font-semibold">
            Contact Us
          </span>
          <p className="text-xs text-muted-foreground">
            Connect with us. Let’s discuss your web, mobile, and SEO needs.
          </p>
        </div>

        <div className="mt-6 rounded-2xl border bg-secondary p-5 md:p-8">
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <fieldset className="md:col-span-2 flex items-center gap-6 text-sm">
              <label className="inline-flex items-center gap-2">
                <input type="radio" name="intent" defaultChecked className="h-4 w-4 accent-(--brand)" />
                <span>Say Hi</span>
              </label>
              <label className="inline-flex items-center gap-2">
                <input type="radio" name="intent" className="h-4 w-4 accent-(--brand)" />
                <span>Get a Quote</span>
              </label>
            </fieldset>

            <div className="space-y-2">
              <label className="text-sm font-medium">Name</label>
              <input className="w-full rounded-md border bg-background px-3 py-2" placeholder="Name" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Email</label>
              <input className="w-full rounded-md border bg-background px-3 py-2" placeholder="Email" />
            </div>

            <div className="md:col-span-2 space-y-2">
              <label className="text-sm font-medium">Message</label>
              <textarea
                className="w-full rounded-md border bg-background px-3 py-2 h-28"
                placeholder="Tell us about your project"
              />
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full md:w-auto rounded-md bg-foreground text-background px-5 py-3 text-sm font-medium"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
