import type { Metadata, Viewport } from "next"
import { GeistMono } from "geist/font/mono"
import { GeistSans } from "geist/font/sans"
import { Footer } from "@/components/footer"
import { MotionProvider } from "@/components/motion"
import { Nav } from "@/components/nav"
import { profile } from "@/content/portfolio"
import "./globals.css"

// Vercel sets this to the production domain, including a custom one.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL
const siteUrl = host ? `https://${host}` : "http://localhost:3000"
const title = `${profile.name}, AI/ML Engineer and Software Developer`

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${profile.name}` },
  description: profile.description,
  alternates: { canonical: "/" },
  openGraph: { title, description: profile.description, url: "/", siteName: profile.name, type: "website" },
  twitter: { card: "summary_large_image", title, description: profile.description },
}

export const viewport: Viewport = { themeColor: "#fafaf9" }

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "AI/ML Engineer",
  url: siteUrl,
  sameAs: [profile.github, profile.linkedin],
}

// Applies a saved theme before first paint.
const themeScript = `try{if(localStorage.theme==="dark")document.documentElement.dataset.theme="dark"}catch{}`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans text-[1.0625rem] leading-relaxed">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        <noscript><style>{`.reveal{opacity:1!important;transform:none!important}`}</style></noscript>
        <a href="#main" className="sr-only z-50 bg-bg px-4 py-2 focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <MotionProvider>
          <Nav />
          {children}
          <Footer />
        </MotionProvider>
      </body>
    </html>
  )
}
