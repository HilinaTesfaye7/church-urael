import type React from "react"
import type { Metadata } from "next"
import { Noto_Sans_Ethiopic, Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const notoSansEthiopic = Noto_Sans_Ethiopic({
  subsets: ["latin"],
  variable: "--font-ethiopic",
  weight: ["400", "500", "600", "700"],
})

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "መራሔ ብርሀናት ሰ/ት/ቤት - Merahe Birhanat Sunday School",
  description: "Ethiopian Orthodox Church Sunday School - መራሔ ብርሀናት ሰንበት ትምህርት ቤት",
  generator: "v0.app",
  keywords: ["Ethiopian Orthodox", "Sunday School", "መራሔ ብርሀናት", "Church Education", "Amharic"],
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="am" dir="ltr">
      <body className={`${notoSansEthiopic.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
