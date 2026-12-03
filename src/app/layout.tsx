import type { Metadata } from "next"
import { Instrument_Serif, Manrope } from "next/font/google"
import "./globals.css"

const display = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
})

const sans = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://lotusnetwork.dev"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Lotus Network | Done-for-you AI for enterprise & mid-market",
    template: "%s | Lotus Network",
  },
  description:
    "Lotus Network designs, builds, and operates practical AI systems for enterprise and mid-tier businesses—so your teams get results without hiring an AI department.",
  keywords: [
    "Lotus Network",
    "AI as a service",
    "done for you AI",
    "enterprise AI",
    "mid-market AI solutions",
    "AI consulting",
    "AI operations",
  ],
  authors: [{ name: "Lotus Network" }],
  creator: "Lotus Network",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Lotus Network",
    title: "Lotus Network | Done-for-you AI solutions",
    description:
      "Practical AI systems for enterprise and mid-tier businesses—designed, built, and operated for you.",
    images: [
      {
        url: "/images/hero-lotus.jpg",
        width: 1200,
        height: 675,
        alt: "Quiet modern conference room with forest-green light — Lotus Network",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lotus Network | Done-for-you AI solutions",
    description:
      "Practical AI systems for enterprise and mid-tier businesses—designed, built, and operated for you.",
    images: ["/images/hero-lotus.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  )
}
