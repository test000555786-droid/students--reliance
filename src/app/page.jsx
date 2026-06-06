import Hero from '@/components/sections/Hero'
import WhyChooseUs from '@/components/sections/WhyChooseUs'
import CoursesPreview from '@/components/sections/CoursesPreview'
import StatsSection from '@/components/sections/StatsSection'
import TestimonialsPreview from '@/components/sections/TestimonialsPreview'
import CTABanner from '@/components/sections/CTABanner'

export const metadata = {
  title: "Students' Reliance | Best CBSE/ICSE Coaching in Puri Since 2001",
  description:
    "Join Puri's top-rated coaching institute for Class IV–X. Expert CBSE & ICSE coaching, 4.4★ Google rating, 500+ students taught since 2001.",
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhyChooseUs />
      <CoursesPreview />
      <StatsSection />
      <TestimonialsPreview />
      <CTABanner />
    </>
  )
}
