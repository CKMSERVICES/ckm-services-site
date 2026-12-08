import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, Sparkles } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { siteConfig } from "@/lib/constants";
import { locations } from "@/lib/locations";
import { servicePages } from "@/lib/servicePages";

const title = "Entreprise de Nettoyage dans les Hauts-de-Seine (92)";
const description =
  "CKM Services, entreprise de nettoyage basée à Nanterre : bureaux, copropriétés, commerces, fin de chantier et vitres dans tout le 92. Devis gratuit sous 24h.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/nettoyage-hauts-de-seine-92" },
  openGraph: { type: "website", title, description },
  twitter: { card: "summary_large_image", title, description },
};

const hubFaqs = [
  {
    question: "Où êtes-vous basés ?",
    answer:
      "Nous sommes basés à Nanterre, au cœur des Hauts-de-Seine, ce qui nous permet d'intervenir rapidement dans tout le 92 et dans l'ouest parisien.",
  },
  {
    question: "Quels types de locaux entretenez-vous ?",
    answer:
      "Bureaux, commerces, cabinets, parties communes de copropriétés, locaux d'activité et sites en fin de chantier.",
  },
  {
    question: "Faut-il s'engager sur une longue durée ?",
    answer: "Non, nous travaillons sans engagement long : la fréquence s'ajuste à vos besoins.",
  },
  {
    question: "En combien de temps recevrai-je mon devis ?",
    answer: "Sous 24h, gratuitement et sans obligation, après description de votre local.",
  },
  ];

export default function HautsDeSeinePage() {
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
      ],
  };

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: hubFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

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
    dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
    />
  
  <section className="relative overflow-hidden bg-sapphire-gradient pb-16 pt-36">
  <div className="absolute inset-0 bg-sapphire-radial" aria-hidden="true" />
  <div className="relative mx-auto max-w-3xl px-6 text-center lg:px-8">
  <span className="eyebrow inline-flex items-center gap-2">
  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
  Hauts-de-Seine (92)
  </span>
  <h1 className="mt-6 text-balance font-display text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
    {title}
  </h1>
  <p className="mt-6 text-balance text-lg text-white/80">
  Basés à {siteConfig.baseCity}, nous entretenons bureaux, commerces et copropriétés dans {locations.length}{" "}
  villes du 92 et de l&apos;ouest parisien, sans engagement long et avec un devis gratuit sous 24h.
  </p>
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
  
  <section className="bg-white py-20">
  <div className="mx-auto max-w-5xl px-6 lg:px-8">
  <ScrollReveal className="mx-auto max-w-2xl text-center">
  <span className="eyebrow-dark">Nos prestations</span>
  <h2 className="section-heading-dark mt-5">Un service de nettoyage pour chaque type de local.</h2>
  </ScrollReveal>
  <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
    {servicePages.map((service, index) => (
    <ScrollReveal key={service.slug} delay={(index % 4) * 0.1}>
    <Link
      href={`/services/${service.slug}`}
      className="tint-card flex h-full flex-col items-center text-center transition hover:-translate-y-0.5"
      >
    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sapphire-100 text-sapphire-700">
    <Sparkles className="h-6 w-6" aria-hidden="true" />
    </div>
    <h3 className="mt-5 font-display text-lg font-semibold text-slate-900">{service.name}</h3>
    <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-sapphire-700">
    Voir la prestation
    <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </span>
    </Link>
    </ScrollReveal>
    ))}
  </div>
  
  <div className="mt-20">
  <ScrollReveal className="mx-auto max-w-2xl text-center">
  <span className="eyebrow-dark">Zones d&apos;intervention</span>
  <h2 className="section-heading-dark mt-5">Nos villes dans les Hauts-de-Seine et à Paris.</h2>
  </ScrollReveal>
  <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
    {locations.map((location) => (
    <Link
      key={location.slug}
      href={`/nettoyage-bureaux/${location.slug}`}
      className="flex items-center gap-2 rounded-xl border border-sapphire-200 bg-white px-4 py-3 text-sm font-medium text-sapphire-700 shadow-soft hover:bg-sapphire-50"
      >
    <MapPin className="h-4 w-4 flex-none" aria-hidden="true" />
    <span>
      {location.name} <span className="text-slate-400">({location.zip})</span>
    </span>
    </Link>
    ))}
  </div>
  </div>
  
  <div className="mt-20">
  <h2 className="text-center text-2xl font-semibold text-sapphire-900">Questions fréquentes</h2>
  <div className="mt-8 space-y-6">
    {hubFaqs.map((faq) => (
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
  Un devis gratuit et personnalisé sous 24h
  </h2>
  <p className="mx-auto mt-3 max-w-xl text-balance text-white/80">
  Partout dans les Hauts-de-Seine, sans engagement.
  </p>
  <Link href="/#quote" className="btn-primary mt-6 inline-flex">
  Obtenez Votre Devis Gratuit
  <ArrowRight className="h-4 w-4" aria-hidden="true" />
  </Link>
  </div>
  </ScrollReveal>
  </div>
  </section>
  </main>
  <Footer />
  </>
  );
}
