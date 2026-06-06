import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import FloatingWhatsApp from '@/components/sections/FloatingWhatsApp'
import StickyMobileCTA from '@/components/sections/StickyMobileCTA'

export const metadata = {
  title: {
    default: "Students' Reliance | Best CBSE/ICSE Coaching in Puri",
    template: "%s | Students' Reliance, Puri",
  },
  description:
    "Puri's most trusted coaching institute since 2001. Expert CBSE & ICSE coaching for Class IV–X. 4.4★ rated, 500+ students, 95% board pass rate.",
  keywords: [
    'coaching class Puri', 'CBSE coaching Puri', 'ICSE coaching Puri',
    'tuition Puri Odisha', 'best coaching Puri', "Students Reliance Puri",
    'Class 10 coaching Puri', 'board exam coaching Odisha',
  ],
  authors: [{ name: "Students' Reliance" }],
  openGraph: {
    title: "Students' Reliance | Best CBSE/ICSE Coaching in Puri",
    description:
      "Trusted coaching institute in Puri since 2001. CBSE & ICSE coaching for Class IV–X.",
    type: 'website',
    locale: 'en_IN',
  },
  robots: { index: true, follow: true },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1e2d6e',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,800;1,400&family=Nunito:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <StickyMobileCTA />
      </body>
    </html>
  )
}
