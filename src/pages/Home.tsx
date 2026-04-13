import Hero from "../components/Hero/Hero"
import OurTestimonials from "../components/OurTestimonials/OurTestimonials"
import { BENEFITS_DATA, FAQ_DATA, HERO_DATA, NAVIGATION_PAGES_DATA, SECTION_HEADERS, TESTIMONIALS_DATA, } from "../constants/data"

import FAQSection from "../components/FAQ/FAQ"
import heroImg from "/assets/imgs/HeroImage.png"
import BenefitsSection from "../components/Benifits/BenifitSection/BenifitSection"
import NavigateSection from "../components/Navigates/NavigateSection/NavigateSection"


const Home = () => {
  return (
    <>
      <Hero
        subTitle={HERO_DATA.subTitle}
        titlePart1={HERO_DATA.titlePart1}
        titlePart2={HERO_DATA.titlePart2}
        description={HERO_DATA.description}
        stats={HERO_DATA.stats}
        image={heroImg}
      />

      <BenefitsSection
        header={SECTION_HEADERS.benefits}
        benefits={BENEFITS_DATA}
      />

      <OurTestimonials
        header={SECTION_HEADERS.testimonials}
        testimonials={TESTIMONIALS_DATA}
      />

      <FAQSection
        header={SECTION_HEADERS.faq}
        faqData={FAQ_DATA}
      />

      <NavigateSection
        header={SECTION_HEADERS.navigation}
        pages={NAVIGATION_PAGES_DATA}
      />
    </ >
  )
}

export default Home


