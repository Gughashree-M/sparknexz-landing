"use client"

import Link from "next/link"

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur border-b">
      <div className="mx-auto max-w-6xl px-4 md:px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="inline-block h-5 w-5 rounded-[4px] bg-brand" aria-hidden />
          <span className="text-lg">Sparknex</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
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
          <a href="#contact" className="hover:underline">
            Contact
          </a>
        </nav>
        <a
          href="#contact"
          className="ml-4 rounded-md bg-brand text-brand-foreground px-3.5 py-2 text-sm font-medium shadow hover:opacity-90"
        >
          Request a quote
        </a>
      </div>
    </header>
  )
}
