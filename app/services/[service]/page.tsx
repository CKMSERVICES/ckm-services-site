import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Euro, MapPin, Users } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { siteConfig } from "@/lib/constants";
import { locations } from "@/lib/locations";
import { servicePages, getServicePage } from "@/lib/servicePages";

export function generateStaticParams() {
  return servicePages.map((service) => ({ service: service.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { service: string };
}): Metadata {
  const service = getServicePage(params.service);
  if (!service) return {};

return {
  title: service.title,
  description: service.metaDescription,
  alternates: { canonical: `/services/${service.slug}` },
  openGraph: { type: "website", title: service.title, description: service.metaDescription },
  twitter: { card: "summary_large_image", title: service.title, description: service.metaDescription },
};
}

const steps = [
  {
    title: "Vous décrivez votre besoin",
    text: "Par téléphone, WhatsApp ou via le formulaire : type de local, surface, fréquence souhaitée.",
  },
  {
    title: "Devis gratuit sous 24h",
    text: "Vous recevez un chiffrage clair, sans engagement. Une visite peut être organisée si nécessaire.",
  },
  {
    title: "Intervention et compte-rendu",
    text: "Nos équipes interviennent aux horaires convenus, avec un compte-rendu photo après le passage.",
  },
  ];

export default function ServicePageRoute({ params }: { params: { service: string } }) {
  const service = getServicePage(params.service);
  if (!service) notFound();

const pageUrl = `${siteConfig.url}/services/${service.slug}`;

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Accueil", item: siteConfig.url },
    {
      "@type": "ListItem",
      position: 2,
      name: "Services et zones (92)",
      item: `${siteConfig.url}/nettoyage-hauts-de-seine-92`,
    },
    { "@type": "ListItem", position: 3, name: service.name, item: pageUrl },
    ],
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: service.name,
  serviceType: service.name,
  description: service.metaDescription,
  url: pageUrl,
  provider: {
    "@type": "LocalBusiness",
    name: siteConfig.name,
    "@id": `${siteConfig.url}/#business`,
  },
  areaServed: locations.map((location) => ({ "@type": "City", name: location.name })),
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: service.faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

const relatedServices = service.related
  .map((slug) => getServicePage(slug))
  .filter((related): related is NonNullable<typeof related> => Boolean(related));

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
  </Link>Link>
    {" / "}
  <Link href="/nettoyage-hauts-de-seine-92" className="hover:text-white">
  Services et zones (92)
  </Link>Link>
    {" / "}
  <span className="text-white">{service.name}</span>span>
  </nav>nav>
  <h1 className="mt-6 text-balance font-display text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
    {service.title}
  </h1>h1>
  <p className="mt-6 text-balance text-lg text-white/80">{service.intro}</p>p>
  <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
  <Link href="/#quote" className="btn-primary">
  Obtenez Votre Devis Gratuit
  <ArrowRight className="h-4 w-4" aria-hidden="true" />
  </Link>Link>
  <a href={`tel:${siteConfig.phoneHref}`} className="btn-secondary-dark">
    {siteConfig.phone}
  </a>a>
  </div>div>
  </div>div>
  </section>section>
  
  <section className="bg-white py-20">
  <div className="mx-auto max-w-5xl px-6 lg:px-8">
  <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
  <ScrollReveal>
  <div className="tint-card h-full">
  <div className="flex items-center gap-3">
  <Users className="h-6 w-6 text-sapphire-700" aria-hidden="true" />
  <h2 className="font-display text-xl font-semibold text-slate-900">Pour qui ?</h2>h2>
  </div>div>
  <ul className="mt-5 space-y-3">
    {service.forWho.map((item) => (
    <li key={item} className="flex items-start gap-3 text-slate-600">
    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-sapphire-600" aria-hidden="true" />
    <span>{item}</span>span>
    </li>li>
    ))}
  </ul>ul>
  </div>div>
  </ScrollReveal>ScrollReveal>
  <ScrollReveal delay={0.1}>
  <div className="tint-card h-full">
  <div className="flex items-center gap-3">
  <CheckCircle2 className="h-6 w-6 text-sapphire-700" aria-hidden="true" />
  <h2 className="font-display text-xl font-semibold text-slate-900">Ce qui est inclus</h2>h2>
  </div>div>
  <ul className="mt-5 space-y-3">
    {service.includes.map((item) => (
    <li key={item} className="flex items-start gap-3 text-slate-600">
    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-sapphire-600" aria-hidden="true" />
    <span>{item}</span>span>
    </li>li>
    ))}
  </ul>ul>
  </div>div>
  </ScrollReveal>ScrollReveal>
  </div>div>
  
  <ScrollReveal>
  <div className="mt-16 rounded-2xl bg-sapphire-50/70 px-6 py-10 sm:px-10">
  <div className="flex items-center justify-center gap-3">
  <Euro className="h-6 w-6 text-sapphire-700" aria-hidden="true" />
  <h2 className="text-center text-2xl font-semibold text-sapphire-900">
  Tarifs indicatifs — {service.name}
  </h2>h2>
  </div>div>
  <ul className="mx-auto mt-6 max-w-2xl space-y-3">
    {service.pricing.map((line) => (
    <li key={line} className="flex items-start gap-3 text-slate-700">
    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-sapphire-600" aria-hidden="true" />
    <span>{line}</span>span>
    </li>li>
    ))}
  </ul>ul>
  <p className="mx-auto mt-6 max-w-2xl text-center text-sm text-slate-500">
  Tarifs donnés à titre indicatif, hors taxes. Le prix final dépend de la surface, de l&apos;état
  des locaux, de la fréquence et des horaires : il est confirmé dans votre devis gratuit.
  </p>p>
  </div>div>
  </ScrollReveal>ScrollReveal>
  
  <div className="mt-16">
  <h2 className="text-center text-2xl font-semibold text-sapphire-900">Comment ça se passe ?</h2>h2>
  <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
    {steps.map((step, index) => (
    <ScrollReveal key={step.title} delay={index * 0.1}>
    <div className="tint-card flex h-full flex-col items-center text-center">
    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sapphire-100 font-semibold text-sapphire-700">
      {index + 1}
    </div>div>
    <h3 className="mt-4 font-display text-lg font-semibold text-slate-900">{step.title}</h3>h3>
    <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.text}</p>p>
    </div>div>
    </ScrollReveal>ScrollReveal>
    ))}
  </div>div>
  </div>div>
  
  <div className="mt-16">
  <h2 className="text-center text-2xl font-semibold text-sapphire-900">
  Questions fréquentes — {service.name}
  </h2>h2>
  <div className="mt-8 space-y-6">
    {service.faqs.map((faq) => (
    <ScrollReveal key={faq.question}>
    <div className="border-b border-slate-100 pb-6">
    <h3 className="font-semibold text-slate-900">{faq.question}</h3>h3>
    <p className="mt-2 leading-relaxed text-slate-600">{faq.answer}</p>p>
    </div>div>
    </ScrollReveal>ScrollReveal>
    ))}
  </div>div>
  </div>div>
  
  <ScrollReveal>
  <div className="mt-16 rounded-2xl bg-sapphire-gradient p-8 text-center shadow-soft sm:p-10">
  <Clock className="mx-auto h-6 w-6 text-white" aria-hidden="true" />
  <h2 className="mt-3 text-balance text-2xl font-semibold text-white sm:text-3xl">
  Un devis gratuit et personnalisé sous 24h
  </h2>h2>
  <p className="mx-auto mt-3 max-w-xl text-balance text-white/80">
    {service.name} à {siteConfig.baseCity} et dans tout le 92, sans engagement long.
  </p>p>
  <Link href="/#quote" className="btn-primary mt-6 inline-flex">
  Obtenez Votre Devis Gratuit
  <ArrowRight className="h-4 w-4" aria-hidden="true" />
  </Link>Link>
  </div>div>
  </ScrollReveal>ScrollReveal>
  
  <div className="mt-16">
  <div className="flex items-center justify-center gap-3">
  <MapPin className="h-5 w-5 text-sapphire-700" aria-hidden="true" />
  <h2 className="text-center text-xl font-semibold text-sapphire-900">Zones d&apos;intervention</h2>h2>
  </div>div>
  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
    {locations.map((location) => (
    <Link
      key={location.slug}
      href={`/nettoyage-bureaux/${location.slug}`}
      className="rounded-full border border-sapphire-200 bg-white px-4 py-2 text-sm font-medium text-sapphire-700 shadow-soft hover:bg-sapphire-50"
      >
      {location.name}
    </Link>Link>
    ))}
  </div>div>
  </div>div>
  
    {relatedServices.length > 0 && (
    <p className="mt-14 text-center text-sm text-slate-500">
    Voir aussi :{" "}
      {relatedServices.map((related, index) => (
      <span key={related.slug}>
      <Link href={`/services/${related.slug}`} className="font-semibold text-sapphire-700 hover:underline">
        {related.name}
      </Link>Link>
        {index < relatedServices.length - 1 ? ", " : ""}
      </span>span>
      ))}
    </p>p>
  )}
  </div>div>
  </section>section>
  </main>main>
  <Footer />
  </>>
  );
}
</>
