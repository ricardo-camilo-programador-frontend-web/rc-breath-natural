import type { FC } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Script from "next/script";
import { Link } from "@/i18n/routing";
import DefaultLayout from "@/layouts/DefaultLayout";
import { SITE_URL } from "@/lib/site";
import { languageAlternates, localeUrl } from "@/lib/seo";
import { findHomePlantBySlug } from "@/lib/plants/find-home-plant";

type Params = { locale: string; slug: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const plant = findHomePlantBySlug(slug);
  if (!plant) return { title: "Plant not found | Breath Natural" };

  const name = plant.common_name ?? plant.scientific_name;
  const page = `plants/${slug}`;
  const url = localeUrl(SITE_URL, locale, page);
  const description = `${name} (${plant.scientific_name}), a ${plant.family} plant. Learn about it and browse the Breath Natural collection.`;

  return {
    title: `${name} | Breath Natural`,
    description,
    openGraph: { title: `${name} | Breath Natural`, description, url, siteName: "Breath Natural", type: "website" },
    alternates: { canonical: url, languages: languageAlternates(SITE_URL, page) },
  };
}

const PlantDetailPage: FC<{ params: Promise<Params> }> = async ({ params }) => {
  const { slug } = await params;
  const plant = findHomePlantBySlug(slug);
  if (!plant) notFound();

  const name = plant.common_name ?? plant.scientific_name;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    image: plant.image_url,
    description: `${plant.scientific_name}, family ${plant.family}`,
    brand: "Breath Natural",
    additionalProperty: [
      { "@type": "PropertyValue", name: "Scientific Name", value: plant.scientific_name },
      { "@type": "PropertyValue", name: "Family", value: plant.family },
      { "@type": "PropertyValue", name: "Genus", value: plant.genus },
    ],
  };

  return (
    <DefaultLayout>
      <Script id="structured-data-plant" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="py-8 px-4 max-w-4xl mx-auto grid gap-8 md:grid-cols-2 items-start">
        <div className="relative aspect-square w-full overflow-hidden rounded-3xl">
          <Image src={plant.image_url} alt={name} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="space-y-4 text-white">
          <h1 className="text-3xl font-bold">{name}</h1>
          <p className="italic text-gray-300">{plant.scientific_name}</p>
          <dl className="space-y-2">
            <div><dt className="font-semibold">Family</dt><dd>{plant.family}</dd></div>
            <div><dt className="font-semibold">Genus</dt><dd>{plant.genus}</dd></div>
            {plant.synonyms.length > 0 && (
              <div><dt className="font-semibold">Synonyms</dt><dd>{plant.synonyms.join(", ")}</dd></div>
            )}
          </dl>
          <Link href="/plants" className="inline-block underline underline-offset-4">Back to the collection</Link>
        </div>
      </article>
    </DefaultLayout>
  );
};

export default PlantDetailPage;
