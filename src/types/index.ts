/**
 * Interface for the Top Banner
 */
export interface ITopBanner {
  text: string;
  link: string;
  icon: string;
}

/**
 * Interface for links in the Navbar
 */
export interface INavLink {
  id: number;
  label: string;
  href: string;
}

export interface NavbarProps {
  links: INavLink[];
  logo: string;
}

/**
 * Interface for the stats shown in Hero Section
 */
export interface IHeroStat {
  id: number;
  label: string;
  value: number;
  // value: string;
}

/**
 * Interface for Hero Section Content
 */
export interface IHeroData {
  subTitle: string;
  titlePart1: string;
  titlePart2: string;
  description: string;
  stats: IHeroStat[];
}

/**
 * Interface for Hero Props
 */
export interface HeroProps {
  subTitle: string;
  titlePart1: string;
  titlePart2: string;
  description: string;
  stats: IHeroStat[];
  image: string;
}

/**
 * Interface for the Benefit items in "Our Benefits" section
 */
export interface IBenefit {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface BenefitsSectionProps {
  header: ISectionHeader;
  benefits: IBenefit[];
}

/**
 * Interface for Testimonial cards in "Our Testimonials" section
 */
export interface ITestimonial {
  id: number;
  name: string;
  avatar: string;
  rating: number;
  content: string;
}

export interface TestimonialCardProps {
  name: string;
  avatar: string;
  rating: number;
  content: string;
}

export interface TestimonialsSectionProps {
  header: ISectionHeader;
  testimonials: ITestimonial[];
}

/**
 * Interface for FAQ items in the "Frequently Asked Questions" section
 */
export interface IFAQ {
  id: number;
  question: string;
  answer: string;
}

export interface FaqCardProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

export interface FAQSectionProps {
  header: ISectionHeader;
  faqData: IFAQ[][];
}

/**
 * Interface for Navigation cards in "Navigate through our Pages" section
 */
export interface INavigationPage {
  id: number;
  title: string;
  description: string;
  link: string;
}

export interface NavigateSectionProps {
  header: ISectionHeader;
  pages: INavigationPage[];
}

/**
 * Interface for the shared section headers
 */
export interface ISectionHeader {
  subTitle: string;
  title: string;
  description: string;
}

/**
 * Interface for footer link groups
 */
export interface IFooterLinkGroup {
  id: number;
  title: string;
  links: { label: string; href: string }[];
}

/**
 * Interface for contact information
 */
export interface IContactInfo {
  email: string;
  phone: string;
  address: string;
}

/**
 * Interface for social media links
 */
export interface ISocialLink {
  platform: "facebook" | "twitter" | "linkedin";
  href: string;
}

export interface IContactItem {
  icon: string;
  text: string;
  type: "email" | "phone" | "address";
}
/**
 * Interface for Props of Footer
 */
export interface FooterProps {
  navData: IFooterLinkGroup[];
  contactItems: IContactItem[];
  socialLinks: ISocialLink[];
  legalLinks: { label: string; href: string }[];
}
