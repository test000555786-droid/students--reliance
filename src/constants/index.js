export const INSTITUTE = {
  name: "Students' Reliance",
  shortName: "SR",
  tagline: "Best CBSE/ICSE Coaching Class in Puri",
  subTagline: "Class IV – X",
  location: "Puri, Odisha",
  address: "RR3J+MR2, Puri, Odisha 752001",
  phone: "098611 44498",
  phoneRaw: "09861144498",
  whatsapp: "919861144498",
  email: "studentsreliance@gmail.com",
  since: 2001,
  googleRating: 4.4,
  totalStudents: "500+",
  yearsExperience: "20+",
  passRate: "95%",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=RR3J+MR2,+Puri,+Odisha+752001&t=&z=15&ie=UTF8&iwloc=&output=embed",
  social: {
    whatsapp: "https://wa.me/919861144498",
    facebook: "#",
    instagram: "#",
    youtube: "#",
  },
}

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Courses", href: "/courses" },
  { label: "About", href: "/about" },
  { label: "Results", href: "/results" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Batches", href: "/batches" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
]

export const MOTION_VARIANTS = {
  fadeInUp: {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.5 },
  },
  slideInLeft: {
    initial: { opacity: 0, x: -50 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
  slideInRight: {
    initial: { opacity: 0, x: 50 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
  scaleIn: {
    initial: { opacity: 0, scale: 0.85 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
  staggerContainer: {
    animate: {
      transition: { staggerChildren: 0.12 },
    },
  },
  staggerItem: {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}
