import Layout from '../components/layout/layout'
import Hero from '../components/home/hero'
import Skills from '../components/home/skills'
import FeaturedProjects from '../components/home/featured-projects'
import Stats from '../components/home/stats'
import CTA from '../components/home/cta'

/**
 * Home page component
 * Main landing page showcasing portfolio highlights
 */
export default function Home() {
  return (
    <Layout pageType="home">
      <Hero />
      <Skills />
      <FeaturedProjects />
      <Stats />
      <CTA />
    </Layout>
  )
}
