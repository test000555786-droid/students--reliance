# 🎓 Students' Reliance — Official Website

**Premium coaching institute website** built with Next.js 14 (App Router), Tailwind CSS, and Framer Motion.

📍 Institute: Students' Reliance, Puri, Odisha — Est. 2001
📞 Phone: 098611 44498

---

## ✨ Features

- **8 Full Pages** — Home, Courses, About, Results, Testimonials, Batches, Contact, Gallery
- **Framer Motion Animations** — Scroll reveals, stagger effects, animated counters
- **Lead Capture Forms** — React Hook Form + Zod validation on Contact page
- **SEO Optimized** — Metadata, Open Graph tags on every page
- **Fully Responsive** — Mobile-first, works on all screen sizes
- **Conversion Elements** — Floating WhatsApp button, sticky mobile CTA bar
- **Static Site Generation** — All 8 pages pre-rendered at build time

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run dev server
npm run dev
# → Visit http://localhost:3000

# Build for production
npm run build && npm start
```

---

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.jsx          # Root layout (Navbar + Footer + Global elements)
│   ├── page.jsx            # Home page (Hero, WhyChooseUs, Courses, Stats, Testimonials, CTA)
│   ├── courses/page.jsx    # Full course details with FAQ
│   ├── about/page.jsx      # Institute story, mission, faculty, timeline
│   ├── results/page.jsx    # Board toppers, stats, achievements
│   ├── testimonials/page.jsx  # All reviews with rating breakdown
│   ├── batches/page.jsx    # Batch schedule and timetable
│   ├── contact/page.jsx    # Enquiry form + contact info
│   └── gallery/page.jsx   # Filterable photo gallery with lightbox
│
├── components/
│   ├── animations/         # FadeIn.jsx, StaggerContainer.jsx, AnimatedCounter.jsx
│   ├── ui/                 # Button.jsx, SectionHeader.jsx, Badge.jsx, StarRating.jsx
│   ├── layout/             # Navbar.jsx, Footer.jsx
│   └── sections/           # Hero, WhyChooseUs, CoursesPreview, StatsSection,
│                           # TestimonialsPreview, CTABanner, FloatingWhatsApp,
│                           # StickyMobileCTA, ContactForm
│
├── data/                   # Static data
│   ├── courses.js, testimonials.js, stats.js, batches.js
│
├── constants/index.js      # Institute config, nav links
└── lib/utils.js            # cn(), getWhatsAppLink()
```

---

## 🎨 Design System

| Token          | Value                         |
|----------------|-------------------------------|
| Navy Primary   | #1e2d6e / #0d1638             |
| Teal Secondary | #0d9488 / #14b8a6             |
| Gold Accent    | #f59e0b / #fbbf24             |
| Display Font   | Playfair Display (serif)      |
| Body Font      | Nunito (sans-serif)           |

---

## 🔧 Key Customizations

### Update Institute Details
Edit `src/constants/index.js` — name, phone, WhatsApp, address, Google rating.

### Connect Form to EmailJS
In `src/components/sections/ContactForm.jsx`:

```bash
npm install @emailjs/browser
```

```js
import emailjs from '@emailjs/browser'
// Replace the mock timeout with:
await emailjs.send(SERVICE_ID, TEMPLATE_ID, formData, PUBLIC_KEY)
```

### Add Google Analytics
In `src/app/layout.jsx`, add your GA4 script tag.

---

## 🌐 Deploy to Vercel

```bash
# Option 1: CLI
npm i -g vercel && vercel

# Option 2: Connect GitHub repo at vercel.com/new
# Next.js is auto-detected. Click Deploy.
```

---

## 📦 Tech Stack

| Package          | Purpose                  |
|-----------------|--------------------------|
| next 14          | App Router framework     |
| tailwindcss 3    | Utility CSS              |
| framer-motion 11 | Animations               |
| react-hook-form  | Form management          |
| zod              | Validation schemas       |
| clsx + tw-merge  | Class utilities          |

---

*Built for Students' Reliance, Puri, Odisha*
