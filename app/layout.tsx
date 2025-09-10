import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { AuthProvider } from "@/contexts/AuthContext"
import { StructuredData } from "./structured-data"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "FinEx Education - Professional Moliyaviy Ta'lim va Mobilografiya Kurslari",
  description: "Axmedov Quvonchbek - 2 yildan oshiq tajribaga ega professional mobilograf, teacher va content maker. FinEx Education - O'zbekistondagi eng yaxshi moliyaviy ta'lim, investitsiya va mobilografiya kurslari. Online va offline o'quv dasturlari.",
  keywords: [
    "finex edu",
    "finex education",
    "education finex",
    "finex mobilograf",
    "mobilograf kurs",
    "mobilografiya",
    "mobilografiya kurslari",
    "finex mobilografiya",
    "finex mobilograf kurs",
    "finex education mobilograf",
    "finex edu mobilograf",
    "finex mobilografiya kurslari",
    "finex mobilografiya darslari",
    "finex mobilografiya o'quv kursi",
    "finex mobilografiya ta'lim",
    "finex mobilografiya education",
    "finex mobilografiya edu",
    "finex mobilografiya o'qituvchi",
    "finex mobilografiya teacher",
    "finex mobilografiya content maker",
    "finex mobilografiya content",
    "finex mobilografiya maker",
    "finex mobilografiya pro",
    "finex mobilografiya professional",
    "finex mobilografiya tajriba",
    "finex mobilografiya 2 yil",
    "finex mobilografiya 2 yildan oshiq",
    "finex mobilografiya axmedov",
    "finex mobilografiya quvonchbek",
    "finex mobilografiya axmedov quvonchbek",
    "finex mobilografiya quvonchbek axmedov",
    "finex mobilografiya pro.axmedov",
    "finex mobilografiya o'zbekiston",
    "finex mobilografiya uzbekistan",
    "finex mobilografiya tashkent",
    "finex mobilografiya online",
    "finex mobilografiya offline",
    "finex mobilografiya o'quv dasturi",
    "finex mobilografiya o'quv programmi",
    "finex mobilografiya o'quv kursi",
    "finex mobilografiya o'quv markazi",
    "finex mobilografiya o'quv markaz",
    "finex mobilografiya o'quv akademiya",
    "finex mobilografiya o'quv akademiyasi",
    "finex mobilografiya o'quv maktab",
    "finex mobilografiya o'quv maktabi",
    "finex mobilografiya o'quv institut",
    "finex mobilografiya o'quv instituti",
    "finex mobilografiya o'quv universitet",
    "finex mobilografiya o'quv universiteti",
    "finex mobilografiya o'quv kollej",
    "finex mobilografiya o'quv kolleji",
    "finex mobilografiya o'quv litsey",
    "finex mobilografiya o'quv litseyi",
    "finex mobilografiya o'quv gimnaziya",
    "finex mobilografiya o'quv gimnaziyasi",
    "finex mobilografiya o'quv o'quv yurt",
    "finex mobilografiya o'quv o'quv yurti",
    "finex mobilografiya o'quv o'quv markaz",
    "finex mobilografiya o'quv o'quv markazi",
    "finex mobilografiya o'quv o'quv akademiya",
    "finex mobilografiya o'quv o'quv akademiyasi",
    "finex mobilografiya o'quv o'quv maktab",
    "finex mobilografiya o'quv o'quv maktabi",
    "finex mobilografiya o'quv o'quv institut",
    "finex mobilografiya o'quv o'quv instituti",
    "finex mobilografiya o'quv o'quv universitet",
    "finex mobilografiya o'quv o'quv universiteti",
    "finex mobilografiya o'quv o'quv kollej",
    "finex mobilografiya o'quv o'quv kolleji",
    "finex mobilografiya o'quv o'quv litsey",
    "finex mobilografiya o'quv o'quv litseyi",
    "finex mobilografiya o'quv o'quv gimnaziya",
    "finex mobilografiya o'quv o'quv gimnaziyasi",
    "finex mobilografiya o'quv o'quv o'quv yurt",
    "finex mobilografiya o'quv o'quv o'quv yurti",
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
    "o'zbek finex education",
    "o'zbek mobilograf",
    "o'zbek mobilografiya",
    "o'zbek mobilografiya kurslari",
    "o'zbek mobilografiya darslari",
    "o'zbek mobilografiya o'quv kursi",
    "o'zbek mobilografiya ta'lim",
    "o'zbek mobilografiya education",
    "o'zbek mobilografiya edu",
    "o'zbek mobilografiya o'qituvchi",
    "o'zbek mobilografiya teacher",
    "o'zbek mobilografiya content maker",
    "o'zbek mobilografiya content",
    "o'zbek mobilografiya maker",
    "o'zbek mobilografiya pro",
    "o'zbek mobilografiya professional",
    "o'zbek mobilografiya tajriba",
    "o'zbek mobilografiya 2 yil",
    "o'zbek mobilografiya 2 yildan oshiq",
    "o'zbek mobilografiya axmedov",
    "o'zbek mobilografiya quvonchbek",
    "o'zbek mobilografiya axmedov quvonchbek",
    "o'zbek mobilografiya quvonchbek axmedov",
    "o'zbek mobilografiya pro.axmedov",
    "o'zbek mobilografiya o'zbekiston",
    "o'zbek mobilografiya uzbekistan",
    "o'zbek mobilografiya tashkent",
    "o'zbek mobilografiya online",
    "o'zbek mobilografiya offline",
    "o'zbek mobilografiya o'quv dasturi",
    "o'zbek mobilografiya o'quv programmi",
    "o'zbek mobilografiya o'quv kursi",
    "o'zbek mobilografiya o'quv markazi",
    "o'zbek mobilografiya o'quv markaz",
    "o'zbek mobilografiya o'quv akademiya",
    "o'zbek mobilografiya o'quv akademiyasi",
    "o'zbek mobilografiya o'quv maktab",
    "o'zbek mobilografiya o'quv maktabi",
    "o'zbek mobilografiya o'quv institut",
    "o'zbek mobilografiya o'quv instituti",
    "o'zbek mobilografiya o'quv universitet",
    "o'zbek mobilografiya o'quv universiteti",
    "o'zbek mobilografiya o'quv kollej",
    "o'zbek mobilografiya o'quv kolleji",
    "o'zbek mobilografiya o'quv litsey",
    "o'zbek mobilografiya o'quv litseyi",
    "o'zbek mobilografiya o'quv gimnaziya",
    "o'zbek mobilografiya o'quv gimnaziyasi",
    "o'zbek mobilografiya o'quv o'quv yurt",
    "o'zbek mobilografiya o'quv o'quv yurti",
    "o'zbek mobilografiya o'quv o'quv markaz",
    "o'zbek mobilografiya o'quv o'quv markazi",
    "o'zbek mobilografiya o'quv o'quv akademiya",
    "o'zbek mobilografiya o'quv o'quv akademiyasi",
    "o'zbek mobilografiya o'quv o'quv maktab",
    "o'zbek mobilografiya o'quv o'quv maktabi",
    "o'zbek mobilografiya o'quv o'quv institut",
    "o'zbek mobilografiya o'quv o'quv instituti",
    "o'zbek mobilografiya o'quv o'quv universitet",
    "o'zbek mobilografiya o'quv o'quv universiteti",
    "o'zbek mobilografiya o'quv o'quv kollej",
    "o'zbek mobilografiya o'quv o'quv kolleji",
    "o'zbek mobilografiya o'quv o'quv litsey",
    "o'zbek mobilografiya o'quv o'quv litseyi",
    "o'zbek mobilografiya o'quv o'quv gimnaziya",
    "o'zbek mobilografiya o'quv o'quv gimnaziyasi",
    "o'zbek mobilografiya o'quv o'quv o'quv yurt",
    "o'zbek mobilografiya o'quv o'quv o'quv yurti"
  ],
  authors: [{ name: "Axmedov Quvonchbek", url: "https://pro.axmedov" }],
  creator: "Axmedov Quvonchbek",
  openGraph: {
    title: "FinEx Education - Professional Moliyaviy Ta'lim va Mobilografiya Kurslari",
    description: "Axmedov Quvonchbek - 2 yildan oshiq tajribaga ega professional mobilograf, teacher va content maker. FinEx Education - O'zbekistondagi eng yaxshi moliyaviy ta'lim, investitsiya va mobilografiya kurslari. Online va offline o'quv dasturlari.",
    url: "https://finex-edu.uz/",
    siteName: "FinEx Education",
    images: [
      {
        url: "/logo.png",
        width: 400,
        height: 400,
        alt: "FinEx Education - Professional Moliyaviy Ta'lim va Mobilografiya Kurslari"
      }
    ],
    locale: "uz_UZ",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "FinEx Education - Professional Moliyaviy Ta'lim va Mobilografiya Kurslari",
    description: "Axmedov Quvonchbek - 2 yildan oshiq tajribaga ega professional mobilograf, teacher va content maker. FinEx Education - O'zbekistondagi eng yaxshi moliyaviy ta'lim, investitsiya va mobilografiya kurslari.",
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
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
      <head>
        <meta name="facebook-domain-verification" content="bbegv3os7osljfeof8y6ses7m7w1w8" />
        {/* Meta Pixel Code */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '1501430464367057');
              fbq('track', 'PageView');
            `,
          }}
        />
        <noscript>
          <img 
            height="1" 
            width="1" 
            style={{display: 'none'}}
            src="https://www.facebook.com/tr?id=1501430464367057&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        {/* End Meta Pixel Code */}
      </head>
      <body className={inter.className}>
        <StructuredData />
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <AuthProvider>
            {children}
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
