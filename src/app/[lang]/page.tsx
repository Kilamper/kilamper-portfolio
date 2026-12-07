import { notFound } from 'next/navigation'
import projectsData from '../../../data/projects.json'
import experienceData from '../../../data/experience.json'
import { AboutSection } from '@/components/about-section'
import { BackgroundPattern } from '@/components/background-pattern'
import { ConsoleGreeting } from '@/components/console-greeting'
import { ContactSection } from '@/components/contact-section'
import { ExperienceTimeline } from '@/components/experience-timeline'
import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { HeroSection } from '@/components/hero-section'
import { ProjectsSection } from '@/components/projects-section'
import { SkillsSection } from '@/components/skills-section'
import { isLocale } from '@/i18n/config'
import { createT, getDictionary } from '@/i18n/dictionaries'
import { getGithubProfile, getLanguageStats } from '@/lib/github'
import { SITE_URL, SOCIAL } from '@/lib/site'

// Regenerate daily so GitHub stats and the years of experience stay current
export const revalidate = 86400

const MS_PER_YEAR = 1000 * 60 * 60 * 24 * 365.25

// "2025-01" -> first instant of the following month
function endOfMonth(yearMonth: string): Date {
  const date = new Date(`${yearMonth}-01`)
  date.setMonth(date.getMonth() + 1)
  return date
}

// Adds up only the time actually worked. "end" is the last month worked (inclusive);
// an empty "end" means the job is still active.
function yearsOfExperience(): number {
  const now = new Date()
  const worked = experienceData.experience
    .filter((item) => item.type === 'work')
    .reduce((total, item) => {
      const from = new Date(`${item.start}-01`)
      const to = item.end ? endOfMonth(item.end) : now
      return total + Math.max(0, to.getTime() - from.getTime())
    }, 0)

  return Math.max(1, Math.floor(worked / MS_PER_YEAR))
}

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()

  const t = createT(await getDictionary(lang))
  const [languages, profile] = await Promise.all([getLanguageStats(), getGithubProfile()])

  const stats = {
    projects: projectsData.projects.length,
    years: yearsOfExperience(),
    technologies: new Set(projectsData.projects.flatMap((project) => project.technologies)).size,
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Kilian Jesús Armas Pérez',
    url: `${SITE_URL}/${lang}`,
    image: `${SITE_URL}/img/profile-image-square.webp`,
    jobTitle: 'Full Stack Developer',
    worksFor: { '@type': 'Organization', name: 'Grupo ARI' },
    address: { '@type': 'PostalAddress', addressLocality: 'Las Palmas de Gran Canaria', addressCountry: 'ES' },
    sameAs: Object.values(SOCIAL),
  }

  return (
    <div className="relative min-h-screen overflow-x-clip bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <ConsoleGreeting />
      <BackgroundPattern />
      <Header />

      <main id="main" className="relative z-10">
        <HeroSection stats={stats} />
        <ExperienceTimeline t={t} />
        <ProjectsSection />
        <SkillsSection t={t} languages={languages} />
        <AboutSection t={t} />
        <ContactSection t={t} profile={profile} />
      </main>

      <div className="relative z-10">
        <Footer t={t} />
      </div>
    </div>
  )
}
