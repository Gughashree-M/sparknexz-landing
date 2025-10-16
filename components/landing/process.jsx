"use client"

import SectionLabel from "./section-label"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const steps = [
  {
    n: "01",
    title: "Discovery",
    content: "We align on goals, audiences, platforms, and success metrics for web, mobile, and SEO.",
  },
  {
    n: "02",
    title: "Architecture & Strategy",
    content: "Technical architecture, stack choices, keyword research, and content strategy planning.",
  },
  {
    n: "03",
    title: "Implementation",
    content: "Build features, integrate APIs, set up tracking & CI, and QA across devices.",
  },
  {
    n: "04",
    title: "Optimization & SEO",
    content: "Core Web Vitals, accessibility, on‑page SEO, A/B tests, and performance budgets.",
  },
  { n: "05", title: "Reporting & Growth", content: "Clear reports, insights, and a roadmap for sustained growth." },
]

export default function Process() {
  return (
    <section id="process" className="py-10 md:py-14">
      <SectionLabel label="Our Working Process" helper="A practical path to launch and scale." />
      <div className="mx-auto max-w-6xl px-4 md:px-6 mt-6">
        <Accordion type="single" collapsible defaultValue="item-1" className="space-y-3">
          {steps.map((s, idx) => (
            <AccordionItem key={s.n} value={`item-${idx + 1}`} className="border rounded-xl">
              <AccordionTrigger className="px-5 md:px-6 py-4">
                <div className="flex w-full items-center gap-4 text-left">
                  <span className="text-xl font-semibold tabular-nums">{s.n}</span>
                  <span className="text-sm md:text-base">{s.title}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-5 md:px-6 pb-5">
                <div className="rounded-lg bg-brand/80 text-brand-foreground p-4 text-sm leading-relaxed">
                  {s.content}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
