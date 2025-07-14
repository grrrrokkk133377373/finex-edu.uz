import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "FinEx Education - Moliyaviy Ta'lim",
  description: "Axmedov Quvonchbek - 2 yildan oshiq mobilograf, teacher va content maker. Hozirda u o'quv kursi uchun ushbu formni ishlab chiqdi. FinEx Education - professional moliyaviy ta'lim va investitsiya kurslari.",
  keywords: [
    "axmedov quvonchbek",
    "quvonchbek axmedov",
    "pro.axmedov",
    "finex",
    "finex edu",
    "finex education",
    "education finex",
    "edu finex",
    "edu axmedov",
    "finex o'quv kursi",
    "moliyaviy ta'lim",
    "investitsiya kurslari",
    "mobilograf",
    "content maker",
    "teacher",
    "axmedov",
    "quvonchbek",
    "o'quv kursi",
    "finex form",
    "finex registration",
    "finex uz",
    "finex uzb",
    "finex education uz",
    "finex academy",
    "finex content",
    "finex teacher",
    "axmedov edu",
    "axmedov education",
    "axmedov finex",
    "axmedov kurs",
    "axmedov content",
    "axmedov teacher",
    "quvonchbek edu",
    "quvonchbek education",
    "quvonchbek finex",
    "quvonchbek kurs",
    "quvonchbek content",
    "quvonchbek teacher",
    "moliyaviy savodxonlik",
    "uzbek education",
    "uzbek finex",
    "uzbek teacher",
    "uzbek content maker",
    "o'zbek kurslari",
    "o'zbek ta'lim",
    "o'zbek investitsiya",
    "o'zbek finex education"
  ],
  authors: [{ name: "Axmedov Quvonchbek", url: "https://pro.axmedov" }],
  creator: "Axmedov Quvonchbek",
  openGraph: {
    title: "FinEx Education - Moliyaviy Ta'lim",
    description: "Axmedov Quvonchbek tomonidan ishlab chiqilgan professional moliyaviy ta'lim va investitsiya kurslari.",
    url: "https://finex-edu.uz/",
    siteName: "FinEx Education",
    images: [
      {
        url: "/logo.png",
        width: 400,
        height: 400,
        alt: "FinEx Education Logo"
      }
    ],
    locale: "uz_UZ",
    type: "website"
  },
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
    other: {
      rel: "mask-icon",
      url: "/logo.png"
    }
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="uz" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
