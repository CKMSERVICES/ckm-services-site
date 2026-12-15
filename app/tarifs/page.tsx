import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Euro } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { siteConfig } from "@/lib/constants";
import { servicePages } from "@/lib/servicePages";

const title = "Tarifs Nettoyage de Bureaux et Locaux Professionnels (92) – Prix 2026";
const description =
  "Prix du nettoyage de bureaux à Nanterre et dans le 92 : de 25 € à 30 € HT de l'heure, exemples de forfaits mensuels, tarifs vitres, fin de chantier et copropriété. Devis gratuit sous 24h.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/tarifs" },
  openGraph: { type: "website", title, description },
  twitter: { card: "summary_large_image", title, description },
};

const exemples = [
  {
    local: "Petit bureau (5 à 10 personnes, environ 120 m²)",
    rythme: "1 h, 3 fois par semaine",
    heures: "environ 13 h par mois",
    budget: "de 325 € à 390 € HT par mois",
  },
  {
    local: "Plateau de bureaux (20 à 30 personnes, environ 400 m²)",
    rythme: "3 h chaque jour ouvré",
    heures: "environ 65 h par mois",
    budget: "de 1 625 € à 1 950 € HT par mois",
  },
  {
    local: "Commerce ou cabinet (environ 80 m²)",
    rythme: "1 h chaque jour d'ouverture",
    heures: "environ 22 h par mois",
    budget: "de 550 € à 660 € HT par mois",
  },
];

const facteurs = [
  "La surface à entretenir et le nombre de pièces",
  "Le nombre de sanitaires, de cuisines et de points d'eau",
  "La fréquence de passage (de 1 à 5 fois par semaine)",
  "Les horaires (tôt le matin, en soirée, le week-end)",
  "Les prestations en plus : vitres, frigo, vaisselle, shampooing de moquette",
  "Qui fournit les consommables (papier, savon, sacs)",
];

const tarifFaqs = [
  {
    question: "Combien coûte le nettoyage de bureaux par heure ?",
    answer:
      "Chez CKM Services, l'entretien régulier de bureaux se facture de 25 € à 30 € HT de l'heure, selon la surface, le nombre de sanitaires et la fréquence. Le prix horaire baisse généralement quand le volume d'heures augmente.",
  },
  {
    question: "Le prix est-il fixe chaque mois ?",
    answer:
      "Oui. Nous établissons un forfait mensuel calculé sur une moyenne de 4,33 semaines par mois : vous payez le même montant chaque mois, y compris les mois courts.",
  },
  {
    question: "Faut-il s'engager sur un an ?",
    answer:
      "Non. Le premier mois est à l'essai, sans engagement. Ensuite, le contrat se reconduit chaque mois et reste résiliable avec un préavis d'un mois.",
  },
  {
    question: "La TVA s'ajoute-t-elle aux prix affichés ?",
    answer:
      "Les prix sont indiqués hors taxes. Le montant exact à payer figure sur le devis, qui précise si la TVA s'applique.",
  },
  {
    question: "Comment obtenir un prix exact ?",
    answer:
      "Décrivez votre local par téléphone, WhatsApp ou via le formulaire. Nous organisons si besoin une visite rapide et gratuite, puis vous recevez un devis détaillé sous 24h.",
  },
];

export default function TarifsPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Tarifs", item: `${siteConfig.url}/tarifs` },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: tarifFaqs.map((faq) => ({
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
              <Euro className="h-3.5 w-3.5" aria-hidden="true" />
              Prix 2026 — Hauts-de-Seine (92)
            </span>
            <h1 className="mt-6 text-balance font-display text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
              Nos Tarifs de Nettoyage Professionnel
            </h1>
            <p className="mt-6 text-balance text-lg text-white/80">
              Entretien de bureaux de 25 € à 30 € HT de l&apos;heure, forfait mensuel fixe, premier mois à
              l&apos;essai sans engagement. Voici nos prix indicatifs pour chaque prestation.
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
              <span className="eyebrow-dark">Prix par prestation</span>
              <h2 className="section-heading-dark mt-5">Des tarifs clairs, affichés.</h2>
            </ScrollReveal>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
              {servicePages.map((service) => (
                <div key={service.slug} className="rounded-2xl border border-sapphire-100 bg-sapphire-50/50 p-6">
                  <h3 className="font-display text-lg font-semibold text-sapphire-900">{service.name}</h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-700">
                    {service.pricing.map((line) => (
                      <li key={line} className="flex gap-3">
                        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-orange-400" aria-hidden="true" />
                        {line}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/services/${service.slug}`}
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-sapphire-700 hover:underline"
                  >
                    Voir la prestation
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              ))}
            </div>

            <div className="mt-20">
              <ScrollReveal className="mx-auto max-w-2xl text-center">
                <span className="eyebrow-dark">Exemples de budgets</span>
                <h2 className="section-heading-dark mt-5">Combien pour vos bureaux ?</h2>
                <p className="mt-4 text-slate-600">
                  Exemples indicatifs sur la base de 25 € à 30 € HT de l&apos;heure. Votre devis dépend de vos
                  locaux réels.
                </p>
              </ScrollReveal>
              <div className="mt-10 overflow-x-auto">
                <table className="w-full min-w-[640px] border-separate border-spacing-0 text-left text-sm">
                  <thead>
                    <tr className="text-white">
                      <th className="rounded-l-xl bg-sapphire-900 px-4 py-3 font-semibold">Type de local</th>
                      <th className="bg-sapphire-900 px-4 py-3 font-semibold">Fréquence</th>
                      <th className="bg-sapphire-900 px-4 py-3 font-semibold">Volume</th>
                      <th className="rounded-r-xl bg-sapphire-900 px-4 py-3 font-semibold">Budget mensuel</th>
                    </tr>
                  </thead>
                  <tbody>
                    {exemples.map((e) => (
                      <tr key={e.local} className="align-top">
                        <td className="border-b border-slate-100 px-4 py-4 font-medium text-slate-900">{e.local}</td>
                        <td className="border-b border-slate-100 px-4 py-4 text-slate-600">{e.rythme}</td>
                        <td className="border-b border-slate-100 px-4 py-4 text-slate-600">{e.heures}</td>
                        <td className="border-b border-slate-100 px-4 py-4 font-semibold text-sapphire-900">{e.budget}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-20 grid gap-10 md:grid-cols-2">
              <div>
                <h2 className="font-display text-2xl font-semibold text-sapphire-900">Ce qui fait varier le prix</h2>
                <ul className="mt-5 space-y-3 text-slate-700">
                  {facteurs.map((f) => (
                    <li key={f} className="flex gap-3">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-orange-400" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-sapphire-50/70 p-6 sm:p-8">
                <h2 className="font-display text-2xl font-semibold text-sapphire-900">Inclus dans nos prix</h2>
                <ul className="mt-5 space-y-3 text-slate-700">
                  <li>✓ Produits et matériel d&apos;entretien fournis</li>
                  <li>✓ Agents formés, déclarés et assurés (RC Pro)</li>
                  <li>✓ Interlocuteur unique, joignable directement</li>
                  <li>✓ Remplacement assuré en cas d&apos;absence</li>
                  <li>✓ Toute remarque corrigée sous 24 h</li>
                  <li>✓ Premier mois à l&apos;essai, sans engagement</li>
                </ul>
              </div>
            </div>

            <div className="mt-20">
              <h2 className="text-center text-2xl font-semibold text-sapphire-900">Questions fréquentes sur nos tarifs</h2>
              <div className="mt-8 space-y-6">
                {tarifFaqs.map((faq) => (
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
                  À Nanterre et dans tout le 92, sans engagement.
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
