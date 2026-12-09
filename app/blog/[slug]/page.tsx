import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Calendar, CheckCircle2, Clock } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { siteConfig } from "@/lib/constants";
import { articles, getArticle } from "@/lib/articles";
import { getServicePage } from "@/lib/servicePages";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const article = getArticle(params.slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: { type: "article", title: article.title, description: article.description },
    twitter: { card: "summary_large_image", title: article.title, description: article.description },
  };
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = getArticle(params.slug);
  if (!article) notFound();

  const pageUrl = `${siteConfig.url}/blog/${article.slug}`;
  const service = getServicePage(article.relatedService);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    dateModified: article.date,
    mainEntityOfPage: pageUrl,
    author: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${siteConfig.url}/blog` },
      { "@type": "ListItem", position: 3, name: article.title, item: pageUrl },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: article.faqs.map((faq) => ({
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        />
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
            <nav aria-label="Fil d'Ariane" className="text-sm text-white/70">
              <Link href="/" className="hover:text-white">
                Accueil
              </Link>
              {" / "}
              <Link href="/blog" className="hover:text-white">
                Blog
              </Link>
            </nav>
            <h1 className="mt-6 text-balance font-display text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl">
              {article.title}
            </h1>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-white/70">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4" aria-hidden="true" />
                {new Date(article.date).toLocaleDateString("fr-FR", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4" aria-hidden="true" />
                {article.readingTime} de lecture
              </span>
            </div>
          </div>
        </section>

        <article className="bg-white py-16">
          <div className="mx-auto max-w-3xl px-6 lg:px-8">
            <p className="text-lg leading-relaxed text-slate-700">{article.intro}</p>

            {article.sections.map((section) => (
              <section key={section.heading} className="mt-12">
                <h2 className="text-2xl font-semibold text-sapphire-900">{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-4 leading-relaxed text-slate-700">
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mt-4 space-y-2">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3 text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-sapphire-600" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <section className="mt-14">
              <h2 className="text-2xl font-semibold text-sapphire-900">Questions fréquentes</h2>
              <div className="mt-6 space-y-6">
                {article.faqs.map((faq) => (
                  <div key={faq.question} className="border-b border-slate-100 pb-6">
                    <h3 className="font-semibold text-slate-900">{faq.question}</h3>
                    <p className="mt-2 leading-relaxed text-slate-600">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            <div className="mt-14 rounded-2xl bg-sapphire-gradient p-8 text-center shadow-soft sm:p-10">
              <h2 className="text-balance text-2xl font-semibold text-white">
                Besoin d&apos;un devis pour votre copropriété ?
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-balance text-white/80">
                {siteConfig.name}, basé à {siteConfig.baseCity}, vous répond sous 24h, sans engagement.
              </p>
              <Link href="/#quote" className="btn-primary mt-6 inline-flex">
                Obtenez Votre Devis Gratuit
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {service && (
              <p className="mt-10 text-center text-sm text-slate-500">
                En savoir plus :{" "}
                <Link href={`/services/${service.slug}`} className="font-semibold text-sapphire-700 hover:underline">
                  {service.name}
                </Link>
                {" · "}
                <Link href="/nettoyage-hauts-de-seine-92" className="font-semibold text-sapphire-700 hover:underline">
                  Nos zones dans le 92
                </Link>
              </p>
            )}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
