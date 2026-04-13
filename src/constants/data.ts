import CapIcon from "/assets/imgs/Cap.png";
import BannerArrow from "/assets/imgs/brArrow.png";
import Crown from "/assets/imgs/Crown.png";
import Mask from "/assets/imgs/Mask.png";
import Wheel from "/assets/imgs/Wheel.png";
import Flag from "/assets/imgs/Flag.png";
import Person from "/assets/imgs/Person.png";
import Jennifer from "/assets/imgs/jennifer.png";
import David from "/assets/imgs/david.png";
import Emily from "/assets/imgs/emily.png";
import Jason from "/assets/imgs/emily.png";
import Envlope from "/assets/imgs/Envlope.png";
import Phone from "/assets/imgs/Phone.png";
import Locat from "/assets/imgs/location.png";

import type {
  IBenefit,
  IContactInfo,
  IContactItem,
  IFAQ,
  IFooterLinkGroup,
  IHeroData,
  INavigationPage,
  INavLink,
  ISectionHeader,
  ISocialLink,
  ITestimonial,
  ITopBanner,
} from "../types/index.ts";

/**
 * Data for the Top Header Banner
 */
export const TOP_BANNER_DATA: ITopBanner = {
  text: "Admission is Open, Grab your seat now",
  link: "/",
  icon: BannerArrow,
};

/**
 * Data for the Main Navigation Bar
 */
export const NAV_LINKS: INavLink[] = [
  { id: 1, label: "Home", href: "/" },
  { id: 2, label: "About Us", href: "/about" },
  { id: 3, label: "Academics", href: "/academics" },
  { id: 4, label: "Admissions", href: "/admissions" },
  { id: 5, label: "Student Life", href: "/studentlife" },
  { id: 6, label: "Contact", href: "/contact" },
];

/**
 * Data for the Hero Section
 *
 */
export const HERO_DATA: IHeroData = {
  subTitle: "Welcome to Little Learners Academy",
  titlePart1: "Where Young Minds Blossom and",
  titlePart2: "Dreams Take Flight.",
  description:
    "Our kindergarten school provides a nurturing and stimulating environment, fostering a love for learning that lasts a lifetime. Join us as we embark on an exciting educational journey together!",
  stats: [
    { id: 1, label: "Students Passed Out", value: 7000 },
    { id: 2, label: "Awards & Recognitions", value: 37 },
    { id: 3, label: "Experience Educators", value: 15 },
    // { id: 1, label: "Students Passed Out", value: "+7000" },
    // { id: 2, label: "Awards & Recognitions", value: "+37" },
    // { id: 3, label: "Experience Educators", value: "+15" },
  ],
};

/**
 * Data for "Our Benefits" section
 */
export const BENEFITS_DATA: IBenefit[] = [
  {
    id: 1,
    title: "Holistic Learning Approach",
    description:
      "Our curriculum focuses on nurturing cognitive, social, emotional, and physical development, ensuring a well-rounded education.",
    icon: CapIcon,
  },
  {
    id: 2,
    title: "Experienced Educators",
    description:
      "Our passionate and qualified teachers create a supportive and stimulating learning environment.",
    icon: Crown,
  },
  {
    id: 3,
    title: "Nurturing Environment",
    description:
      "We prioritize safety and provide a warm and caring atmosphere for every child.",
    icon: Mask,
  },
  {
    id: 4,
    title: "Play-Based Learning",
    description:
      "We believe in the power of play to foster creativity, problem-solving skills, and imagination.",
    icon: Flag,
  },
  {
    id: 5,
    title: "Individualized Attention",
    description:
      "Our small class sizes enable personalized attention, catering to each child's unique needs.",
    icon: Wheel,
  },
  {
    id: 6,
    title: "Parent Involvement",
    description:
      "We foster a strong parent-school partnership to ensure seamless communication and collaboration.",
    icon: Person,
  },
];

/**
 * Data for "Our Testimonials" section
 */
export const TESTIMONIALS_DATA: ITestimonial[] = [
  {
    id: 1,
    name: "Jennifer B",
    avatar: Jennifer,
    rating: 5,
    content:
      "Little Learners Academy has been a second home for my child. The caring staff and engaging programs have made her excited to go to school every day!",
  },
  {
    id: 2,
    name: "David K",
    avatar: David,
    rating: 5,
    content:
      "Choosing Little Learners Academy for my daughter was the best decision. She has thrived in their nurturing and stimulating environment.",
  },
  {
    id: 3,
    name: "Emily L",
    avatar: Emily,
    rating: 5,
    content:
      "My son's social and academic growth has been remarkable since joining Little Learners Academy. I am grateful for the supportive and dedicated teachers.",
  },
  {
    id: 4,
    name: "Hayyan",
    avatar: Emily,
    rating: 3,
    content:
      "Choosing Little Learners Academy for my daughter was the best decision. She has thrived in their nurturing and stimulating environment.",
  },
  {
    id: 5,
    name: "Jason",
    avatar: Jason,
    rating: 2,
    content:
      "Little Learners Academy has been a second home for my child. The caring staff and engaging programs have made her excited to go to school every day!",
  },
];

/**
 * Data for FAQ section
 */
export const FAQ_DATA: IFAQ[][] = [
  [
    {
      id: 1,
      question: "What are the school hours at Little Learners Academy?",
      answer:
        "Our school hours are from 8:00 AM to 3:00 PM, Monday to Friday. We also offer extended care options for parents who need early drop-off or late pick-up.",
    },
    {
      id: 3,
      question: "Is there a uniform policy for students?",
      answer:
        "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Enim perferendis impedit eligendi assumenda earum ab laboriosam, magni magnam, laborum adipisci explicabo nemo repellat maiores asperiores?",
    },
    {
      id: 5,
      question: "What extracurricular activities are available for students?",
      answer:
        "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Enim perferendis impedit eligendi assumenda earum ab laboriosam, magni magnam, laborum adipisci explicabo nemo repellat maiores asperiores?",
    },
    {
      id: 7,
      question: "What extracurricular activities are available for students?",
      answer:
        "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Enim perferendis impedit eligendi assumenda earum ab laboriosam, magni magnam, laborum adipisci explicabo nemo repellat maiores asperiores?",
    },
  ],
  [
    {
      id: 2,
      question: "How do you handle food allergies and dietary restrictions?",
      answer:
        "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Enim perferendis impedit eligendi assumenda earum ab laboriosam, magni magnam, laborum adipisci explicabo nemo repellat maiores asperiores?",
    },
    {
      id: 6,
      question:
        "What is the teacher-to-student ratio at Little Learners Academy?",
      answer:
        "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Enim perferendis impedit eligendi assumenda earum ab laboriosam, magni magnam, laborum adipisci explicabo nemo repellat maiores asperiores?",
    },
    {
      id: 4,
      question: "How do you handle discipline and behavior management?",
      answer:
        "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Enim perferendis impedit eligendi assumenda earum ab laboriosam, magni magnam, laborum adipisci explicabo nemo repellat maiores asperiores?",
    },
    {
      id: 8,
      question: "How do I apply for admission to Little Learners Academy?",
      answer:
        "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Enim perferendis impedit eligendi assumenda earum ab laboriosam, magni magnam, laborum adipisci explicabo nemo repellat maiores asperiores?",
    },
  ],
];
/**
 * Data for "Navigate through our Pages" section
 */
export const NAVIGATION_PAGES_DATA: INavigationPage[] = [
  {
    id: 1,
    title: "About Us",
    description:
      "Discover our Mission, Values, and our unwavering commitment to providing the best learning experience for your child. Learn about our passionate educators and our engaging approach to early education.",
    link: "/about",
  },
  {
    id: 2,
    title: "Academics",
    description:
      "Delve into our comprehensive academic programs designed to stimulate young minds, foster creativity, and encourage a love for learning. Explore our well-rounded curriculum that nurtures both intellectual and social development.",
    link: "/academics",
  },
  {
    id: 3,
    title: "Student Life",
    description:
      "Peek into the vibrant and enriching world of Student Life at Little Learners Academy. Discover the array of extracurricular activities, arts and crafts, sports, and social events that make our school experience truly memorable.",
    link: "/studentlife",
  },
  {
    id: 4,
    title: "Admissions",
    description:
      "Learn about our Enrollment Process and how to secure your child's place at Little Learners Academy. Find information about our admission requirements, application deadlines, and available spaces.",
    link: "/admissions",
  },
];

/**
 * Data for Header of sections for (benefits,testimonials,faq,navigation)
 */
export const SECTION_HEADERS: { [key: string]: ISectionHeader } = {
  benefits: {
    subTitle: "Children Deserve Bright Future",
    title: "Our Benefits",
    description:
      "With a dedicated team of experienced educators, state-of-the-art facilities, and a comprehensive curriculum, we aim to lay a strong foundation for your child's future.",
  },
  testimonials: {
    subTitle: "Their Happy Words 🤗",
    title: "Our Testimonials",
    description:
      "Our testimonials are heartfelt reflections of the nurturing environment we provide, where children flourish both academically and emotionally.",
  },
  faq: {
    subTitle: "Solutions For The Doubts",
    title: "Frequently Asked Questions",
    description:
      "Find all the essential information you need in our FAQ section, designed to address the most frequently asked questions and help you make informed decisions for your child's education.",
  },
  navigation: {
    subTitle: "Explore More",
    title: "Navigate through our Pages",
    description:
      "Your gateway to discovering a wealth of valuable information about our kindergarten school, Feel free to explore and learn more about the enriching experiences that await your child at our kindergarten school",
  },
};

/**
 * Data for Footer / Navigation
 */
export const FOOTER_NAV_DATA: IFooterLinkGroup[] = [
  {
    id: 1,
    title: "Home",
    links: [
      { label: "Features", href: "#" },
      { label: "Our Testimonials", href: "#testimonials" },
      { label: "FAQ", href: "#FAQ" },
    ],
  },
  {
    id: 2,
    title: "About Us",
    links: [
      { label: "Our Mission", href: "#" },
      { label: "Our Vision", href: "#" },
      { label: "Awards and Recognitions", href: "#" },
      { label: "History", href: "#" },
      { label: "Teachers", href: "#" },
    ],
  },
  {
    id: 3,
    title: "Academics",
    links: [
      { label: "Special Features", href: "#" },
      { label: "Gallery", href: "#" },
    ],
  },
  {
    id: 4,
    title: "Contact Us",
    links: [
      { label: "Information", href: "#" },
      { label: "Map & Direction", href: "#" },
    ],
  },
];

/**
 *  Data for Footer / Contact Information
 */
export const CONTACT_DATA: IContactInfo = {
  email: "hello@littlelearners.com",
  phone: "+91 91813 23 2309",
  address: "Somewhere in the World",
};

/**
 *  Data for Footer / Social Media Links
 */
export const SOCIAL_LINKS: ISocialLink[] = [
  { platform: "facebook", href: "https://facebook.com" },
  { platform: "twitter", href: "https://twitter.com" },
  { platform: "linkedin", href: "https://linkedin.com" },
];

export const CONTACT_ITEMS: IContactItem[] = [
  {
    icon: Envlope,
    text: "hello@littlelearners.com",
    type: "email",
  },
  { icon: Phone, text: "+91 91813 23 2309", type: "phone" },
  {
    icon: Locat,
    text: "Somewhere in the World",
    type: "address",
  },
];

export const LEGAL_LINKS = [
  { label: "Terms of Service", href: "/" },
  { label: "Privacy Policy", href: "/" },
  { label: "Cookie Policy", href: "/" },
];
