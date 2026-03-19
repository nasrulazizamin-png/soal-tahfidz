import type { Metadata, Viewport } from "next"
import { Playfair_Display, Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Soal Tahfidz | Platform Ujian Hafalan Al-Quran Premium",
  description:
    "Platform digital premium untuk ujian dan evaluasi hafalan Al-Quran. Solusi modern untuk sekolah Islam, pondok pesantren, dan lembaga tahfidz.",
  keywords: [
    "tahfidz",
    "hafalan quran",
    "ujian tahfidz",
    "soal tahfidz",
    "islamic education",
    "quran memorization",
  ],
  authors: [{ name: "Soal Tahfidz" }],
  openGraph: {
    title: "Soal Tahfidz | Platform Ujian Hafalan Al-Quran Premium",
    description:
      "Platform digital premium untuk ujian dan evaluasi hafalan Al-Quran",
    type: "website",
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#1e4d3d" },
    { media: "(prefers-color-scheme: dark)", color: "#0d1f19" },
  ],
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={`${playfair.variable} ${inter.variable} font-sans`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
