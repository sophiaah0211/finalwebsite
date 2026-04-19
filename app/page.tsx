import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import TheCompany from '@/components/TheCompany'
import TheProblem from '@/components/TheProblem'
import TheEvidence from '@/components/TheEvidence'
import TheSolution from '@/components/TheSolution'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <main id="top">
        <Nav />
        <div id="main-content">
          <Hero />
          <TheCompany />
          <TheProblem />
          <TheEvidence />
          <TheSolution />
          <Footer />
        </div>
      </main>
    </>
  )
}
