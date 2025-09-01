import type React from "react"
import type { Metadata } from "next"
import { Montserrat, Open_Sans, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import { Suspense } from "react"
import { ScrollToTop } from "@/components/scroll-to-top"
import "./globals.css"

const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
  weight: ["400", "600", "700", "900"],
})

const openSans = Open_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-open-sans",
  weight: ["400", "500", "600"],
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-mono",
})

export const metadata: Metadata = {
  title: "Habiba Sheraz - Security Analyst & Web Developer",
  description:
    "Personal blog and portfolio of Habiba Sheraz, showcasing expertise in cybersecurity and web development.",
  keywords: ["Security Analyst", "Web Developer", "Cybersecurity", "Portfolio", "Blog"],
  authors: [{ name: "Habiba Sheraz" }],
  creator: "Habiba Sheraz",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://habiba-sheraz.com",
    title: "Habiba Sheraz - Security Analyst & Web Developer",
    description: "Personal blog and portfolio showcasing expertise in cybersecurity and web development.",
    siteName: "Habiba Sheraz Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Habiba Sheraz - Security Analyst & Web Developer",
    description: "Personal blog and portfolio showcasing expertise in cybersecurity and web development.",
  },
  robots: {
    index: true,
    follow: true,
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans ${openSans.variable} ${montserrat.variable} ${geistMono.variable} antialiased`}>
        <Suspense fallback={null}>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
            {children}
            <ScrollToTop />
          </ThemeProvider>
          <Analytics />
        </Suspense>
      </body>
    </html>
  )
}
