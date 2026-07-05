import FloatingOrbs from './components/FloatingOrbs'
import AnimatedGrid from './components/graphics/AnimatedGrid'
import ParticleField from './components/graphics/ParticleField'
import Hero from './components/Hero'
import StatsGrid from './components/StatsGrid'
import TechStack from './components/TechStack'
import SectionDivider from './components/SectionDivider'
import SectionHeading from './components/SectionHeading'
import ProjectsGrid from './components/ProjectsGrid'
import ExperienceTimeline from './components/ExperienceTimeline'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'
import RightDragNav from './components/RightDragNav'
import FullPageChatbot from './components/FullPageChatbot'

export default function App() {
  return (
    <div className="relative min-h-screen bg-obsidian">
      <AnimatedGrid />
      <ParticleField />
      <FloatingOrbs />

      <main className="relative z-10">
        <section id="hero">
          <Hero />
        </section>
        <StatsGrid />
        <TechStack />
        <SectionDivider />

        <section id="projects" className="scroll-mt-8 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              tag="Portfolio"
              title="Advanced Projects Vault"
              subtitle="Patent-filed innovations, cybersecurity platforms, and full-stack systems."
            />
            <ProjectsGrid />
          </div>
        </section>

        <SectionDivider />

        <section id="experience" className="scroll-mt-8 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              tag="Journey"
              title="Experience & Mentorship"
              subtitle="From internships to freelance training — building skills and empowering engineers."
            />
            <ExperienceTimeline />
          </div>
        </section>

        <SectionDivider />

        <section id="connect" className="scroll-mt-8 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              tag="Contact"
              title="Let's Build Together"
              subtitle="Have a project in mind, need a trainer, or want to collaborate?"
              align="center"
            />
            <ContactForm />
          </div>
        </section>

        <Footer />
      </main>

      <RightDragNav />
      <FullPageChatbot />
    </div>
  )
}
