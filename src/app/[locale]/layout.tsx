import { SITE_URL } from '@/lib/site'
import type { Metadata } from "next";
import { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import ogImage from "@/assets/images/android-launchericon-512-512.png";
import { AnalyticsScripts } from "@/components/AnalyticsScripts";
import IntroWarningModal from "@/blocks/IntroWarningModal";
import { Analytics } from "@/components/Analytics";
import ScrollToTop from "@/components/ScrollToTop";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { PortfolioShortcut } from "@/blocks/portfolioShortcut";
import { getDirection, Locale, localeLanguageTags } from "@/config/i18n-config";
import { Toaster } from 'sonner';
import "@/assets/styles/globals.css";
import "@/assets/styles/pageTransition.css";
import "@/assets/styles/animatedUnderline.css";
import "@/assets/styles/scrollDriven.css";
import "@/assets/styles/checkbox.css";
import { AmbientSound } from "@/components/AmbientSound";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Breath Natural | Premium Indoor Plants & Decorative Greenery",
  description:
    "Transform your space with our curated collection of air-purifying indoor plants, exotic succulents, and stylish decorative greenery. Expert care guides, free shipping, and sustainable packaging included.",
  keywords: [
    "indoor plants",
    "decorative plants",
    "air-purifying plants",
    "low maintenance indoor plants",
    "office plants",
    "modern houseplants",
    "succulents delivery",
    "rare indoor plants",
    "plant decor",
    "urban gardening",
    "pet-safe plants",
    "vertical garden kits",
    "plant accessories",
    "botanical home decor",
    "plant care essentials",
    "indoor gardening supplies",
    "luxury plant pots",
    "biophilic design plants",
    "plant subscription box",
    "indoor plant consultation"
  ],
  openGraph: {
    title: "Breath Natural | Premium Indoor Plants & Modern Plant Decor",
    description:
      "Create your urban jungle with our designer-curated plant collection. Shop rare species, air-purifying greens, and complete plant care solutions for homes and offices.",
    url: "https://breath-natural-nextjs-chronicles.netlify.app/",
    siteName: "Breath Natural",
    images: [
      {
        url: ogImage.src,
        width: 1200,
        height: 630,
        alt: "Breath Natural's curated indoor plant collection in modern home setting"
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Breath Natural | Premium Plants",
    description: "Transform your space with our designer-curated plant collection featuring rare species and air-purifying greens.",
    site: "@ricardo_camilo",
    creator: "@ricardo_camilo"
  },
};

export default async function RootLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const messages = (await import(`@/messages/${locale}.json`)).default;

  return (
    <html lang={localeLanguageTags[locale as Locale]} dir={getDirection(locale as Locale) ? "rtl" : "ltr"}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5, user-scalable=yes" />
      </head>
      <body
        className={`scroll-smooth relative ${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <NextIntlClientProvider locale={locale} messages={messages}>
          <IntroWarningModal
            linkedinUrl={"https://www.linkedin.com/in/ricardo-camilo-programador-frontend-web-developer"}
            portfolioUrl={"https://ricardo-camilo-dev-frontend-web.netlify.app"}
          />
          {children}
        </NextIntlClientProvider>
        <Analytics />
        <ScrollToTop />

        <div
          className="scroll-indicator"
          role="progressbar"
          aria-label="Page scroll progress"
        ></div>

        <PortfolioShortcut
          portfolioUrl={"https://ricardo-camilo-dev-frontend-web.netlify.app"}
          customClassName="fixed bottom-4 left-4 hover:bg-gray-500 hover:text-white transition-all ease-in-out duration-300 z-[9999 md:bottom-6 md:left-6 lg:bottom-8 lg:left-8"
          showText={false}
        />

        <div className="fixed bottom-[5rem] left-4 transition-all ease-in-out duration-300 z-[9999] md:bottom-[6.5rem] md:left-6 lg:bottom-[7.5rem] lg:left-8">
          <AmbientSound />
        </div>

        <Toaster
          position="bottom-right"
          expand={true}
          richColors
          theme="dark"
        />
        <AnalyticsScripts />
      </body>
    </html>
  );
}
