import type { FC } from 'react';
import { Suspense } from 'react';
import type { Metadata } from "next";
import IntroSection from "@/blocks/sections/introSection";
import TopSellingSection from "@/blocks/sections/topSellingSection";
import DefaultLayout from "@/layouts/DefaultLayout";
import TestimonialSection from "@/blocks/sections/testimonialSection";
import BestProductsSection from "@/blocks/sections/bestProductstSection";
import Loading from "@/components/Loading";
import { SITE_URL } from "@/lib/site";
import { languageAlternates, localeUrl } from "@/lib/seo";
import { locales } from "@/config/i18n-config";
import { setRequestLocale } from "next-intl/server";

export const dynamic = "force-static";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const url = localeUrl(SITE_URL, locale);
  return {
    title: "Home | Breath Natural - Premium Indoor Plants",
    description: "Discover our curated collection of air-purifying indoor plants, exotic succulents, and stylish decorative greenery. Free shipping and expert care guides included.",
    openGraph: {
      title: "Home | Breath Natural - Premium Indoor Plants & Decorative Greenery",
      description: "Transform your space with our designer-curated plant collection featuring rare species, air-purifying greens, and complete care solutions.",
      url,
      siteName: "Breath Natural",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Breath Natural - Premium Indoor Plants",
      description: "Discover our curated collection of air-purifying indoor plants with free shipping and expert care guides.",
    },
    alternates: {
      canonical: url,
      languages: languageAlternates(SITE_URL),
    },
  };
}

const Home = async ({ params }: { params: Promise<{ locale: string }> }) => {
  setRequestLocale((await params).locale);
  return (
    <Suspense fallback={
      <Loading />
    }>
      <DefaultLayout>
        <IntroSection />
        <TopSellingSection />
        <TestimonialSection />
        <BestProductsSection />
      </DefaultLayout>
    </Suspense>
  );
}

export default Home;
