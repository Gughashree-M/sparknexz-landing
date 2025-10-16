import Header from "@/components/landing/header"
import Hero from "@/components/landing/hero"
import Services from "@/components/landing/services"
import CaseStudies from "@/components/landing/case-studies"
import Process from "@/components/landing/process"
import Team from "@/components/landing/team"
import Testimonials from "@/components/landing/testimonials"
import Contact from "@/components/landing/contact"
import Footer from "@/components/landing/footer"

export default function Page() {
  return (
    <main>
      <Header />
      <Hero />
      <Services />
      <CaseStudies />
      <Process />
      <Team />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  )
}
