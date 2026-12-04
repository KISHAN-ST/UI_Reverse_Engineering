import { Assurances } from '../components/Assurances/Assurances'
import { BrandMarquee } from '../components/BrandMarquee/BrandMarquee'
import { Newsletter } from '../components/Newsletter/Newsletter'
import { BenefitsMarquee } from '../components/BenefitsMarquee/BenefitsMarquee'
import { BrandStatement } from '../components/BrandStatement/BrandStatement'
import { Departments } from '../components/Departments/Departments'
import { FeaturedProducts } from '../components/FeaturedProducts/FeaturedProducts'
import { Hero } from '../components/Hero/Hero'
import { LaunchOffer } from '../components/LaunchOffer/LaunchOffer'
import { Spotlight } from '../components/Spotlight/Spotlight'
import { Testimonials } from '../components/Testimonials/Testimonials'
import { Statistics } from '../components/Statistics/Statistics'

/**
 * Phase 1 homepage. Each section is an independent component, so later phases can
 * insert new sections here without touching existing ones.
 */
export function HomePage() {
  return (
    <>
      <Hero />
      <BenefitsMarquee />
      <BrandStatement />
      <Statistics />
      <Departments />
      <FeaturedProducts />
      <Spotlight />
      <LaunchOffer />
      <Assurances />
      <BrandMarquee />
      <Testimonials />
      <Newsletter />
    </>
  )
}
