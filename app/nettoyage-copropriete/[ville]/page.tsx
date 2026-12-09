import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Euro, MapPin } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { siteConfig } from "@/lib/constants";
import { getLocation } from "@/lib/locations";
import { getServicePage } from "@/lib/servicePages";
import { coproCities, getCoproCity } from "@/lib/coproCities";

export function generateStaticParams() {
  return coproCities.map((city) => ({ ville: city.slug }));
}

export function generateMetadata({ params }: { params: { ville: string } }): Metadata {
  const location = getLocation(params.ville);
  if (!location || !getCoproCity(params.ville)) return {};
  const title = `Nettoyage de Copropriété à ${location.name} (${location.zip})`;
  const description = `Entretien des parties communes de copropriétés à ${location.name} : halls, escaliers, ascenseurs, vitres, conteneurs. Devis gratuit sous 24h pour syndics.`;
  return {
    title,
    description,
    alternates: { canonical: `/nettoyage-copropriete/${location.slug}` },
    openGraph: { type: "website", title, description },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default function CoproVillePage({ params }: { params: { ville: string } }) {
  const location = getLocation(params.ville);
  const city = getCoproCity(params.ville);
  const service = getServicePage("nettoyage-copropriete");
  if (!location || !city || !service) notFound();

  const title = `Nettoyage de Copropriété à ${location.name}`;
  const pageUrl = `${siteConfig.url}/nettoyage-copropriete/${location.slug}`;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: siteConfig.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Nettoyage de copropriété",
        item: `${siteConfig.url}/services/nettoyage-copropriete`,
      },
      { "@type": "ListItem", position: 3, name: location.name, item: pageUrl },
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: title,
    serviceType: "Nettoyage de copropriété",
    url: pageUrl,
    provider: {
      "@type": "LocalBusiness",
      name: siteConfig.name,
      "@id": `${siteConfig.url}/#business`,
    },
    areaServed: { "@type": "City", name: location.name },
  };

  const faqs = [...city.faqs, ...service.faqs];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  const otherCities = coproCities
    .filter((other) => other.slug !== location.slug)
    .map((other) => getLocation(other.slug))
    .filter((other): other is NonNullable<typeof other> => Boolean(other));

  return (
    <>
      <Header />
      <main id="main-content">
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        />
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />

        <section className="relative overflow-hidden bg-sapphire-gradient pb-16 pt-36">
          <div className="absolute inset-0 bg-sapphire-radial" aria-hidden="true" />
          <div className="relative mx-auto max-w-3xl px-6 text-center lg:px-8">
            <nav aria-label="Fil d'Ariane" className="text-sm text-white/70">
              <Link href="/" className="hover:text-white">
                Accueil
              </Link>
              {" / "}
              <Link href="/services/nettoyage-copropriete" className="hover:text-white">
                Nettoyage de copropriété
              </Link>
              {" / "}
              <span className="text-white">{location.name}</span>
            </nav>
            <h1 className="mt-6 text-balance font-display text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
              {title}
            </h1>
            <p className="mt-6 text-balance text-lg text-white/80">{city.intro}</p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/#quote" className="btn-primary">
                Obtenez Votre Devis Gratuit
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a href={`tel:${siteConfig.phoneHref}`} className="btn-secondary-dark">
                {siteConfig.phone}
              </a>
            </div>
          </div>
        </section>

        <section className="bg-sapphire-50/40 py-16">
          <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
            <span className="eyebrow-dark">Copropriétés à {location.name}</span>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">{city.focus}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {location.quartiers.map((quartier) => (
                <span
                  key={quartier}
                  className="rounded-full border border-sapphire-200 bg-white px-4 py-2 text-sm font-medium text-sapphire-700 shadow-soft"
                >
                  {quartier}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="mx-auto max-w-5xl px-6 lg:px-8">
            <ScrollReveal>
              <div className="tint-card">
                <h2 className="font-display text-xl font-semibold text-slate-900">
                  Ce qui est inclus dans l&apos;entretien de votre copropriété
                </h2>
                <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {service.includes.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-slate-600">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-sapphire-600" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div className="mt-12 rounded-2xl bg-sapphire-50/70 px-6 py-10 sm:px-10">
                <div className="flex items-center justify-center gap-3">
                  <Euro className="h-6 w-6 text-sapphire-700" aria-hidden="true" />
                  <h2 className="text-center text-2xl font-semibold text-sapphire-900">
                    Tarifs indicatifs à {location.name}
                  </h2>
                </div>
                <ul className="mx-auto mt-6 max-w-2xl space-y-3">
                  {service.pricing.map((line) => (
                    <li key={line} className="flex items-start gap-3 text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-sapphire-600" aria-hidden="true" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
                <p className="mx-auto mt-6 max-w-2xl text-center text-sm text-slate-500">
                  Tarifs indicatifs hors taxes, confirmés dans votre devis gratuit sous 24h selon la taille de
                  l&apos;immeuble et la fréquence de passage.
                </p>
              </div>
            </ScrollReveal>

            <div className="mt-16">
              <h2 className="text-center text-2xl font-semibold text-sapphire-900">
                Questions fréquentes — copropriétés à {location.name}
              </h2>
              <div className="mt-8 space-y-6">
                {faqs.map((faq) => (
                  <ScrollReveal key={faq.question}>
                    <div className="border-b border-slate-100 pb-6">
                      <h3 className="font-semibold text-slate-900">{faq.question}</h3>
                      <p className="mt-2 leading-relaxed text-slate-600">{faq.answer}</p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>

            <ScrollReveal>
              <div className="mt-16 rounded-2xl bg-sapphire-gradient p-8 text-center shadow-soft sm:p-10">
                <h2 className="text-balance text-2xl font-semibold text-white sm:text-3xl">
                  Un devis pour votre copropriété sous 24h
                </h2>
                <p className="mx-auto mt-3 max-w-xl text-balance text-white/80">
                  Syndic ou conseil syndical à {location.name} : devis détaillé, présentable en assemblée générale.
                </p>
                <Link href="/#quote" className="btn-primary mt-6 inline-flex">
                  Obtenez Votre Devis Gratuit
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </ScrollReveal>

            <div className="mt-14 text-center text-sm text-slate-500">
              <p>
                <MapPin className="mr-1 inline h-4 w-4 text-sapphire-700" aria-hidden="true" />
                Copropriétés également à :{" "}
                {otherCities.map((other, index) => (
                  <span key={other.slug}>
                    <Link
                      href={`/nettoyage-copropriete/${other.slug}`}
                      className="font-semibold text-sapphire-700 hover:underline"
                    >
                      {other.name}
                    </Link>
                    {index < otherCities.length - 1 ? ", " : ""}
                  </span>
                ))}
              </p>
              <p className="mt-3">
                Voir aussi :{" "}
                <Link href={`/nettoyage-bureaux/${location.slug}`} className="font-semibold text-sapphire-700 hover:underline">
                  Nettoyage de bureaux à {location.name}
                </Link>
                {", "}
                <Link href="/services/nettoyage-copropriete" className="font-semibold text-sapphire-700 hover:underline">
                  Nettoyage de copropriété dans le 92
                </Link>
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
