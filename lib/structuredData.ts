import { siteConfig, services, faqs, googleRating } from "./constants";
import { locations } from "./locations";

export function localBusinessSchema() {
return {
"@context": "https://schema.org",
"@type": "LocalBusiness",
"@id": `${siteConfig.url}/#business`,
name: siteConfig.name,
image: `${siteConfig.url}/og-image.jpg`,
url: siteConfig.url,
sameAs: ["https://www.facebook.com/profile.php?id=61561096117419"],
telephone: siteConfig.phone,
email: siteConfig.email,
priceRange: "$$",
address: {
"@type": "PostalAddress",
streetAddress: siteConfig.address.street,
addressLocality: siteConfig.address.city,
addressRegion: siteConfig.address.state,
postalCode: siteConfig.address.zip,
addressCountry: siteConfig.address.country,
},
areaServed: locations.map((l) => ({ "@type": "City", name: l.name })),
openingHoursSpecification: {
"@type": "OpeningHoursSpecification",
dayOfWeek: [
"Monday",
"Tuesday",
"Wednesday",
"Thursday",
"Friday",
"Saturday",
],
opens: "07:00",
closes: "19:00",
},
aggregateRating: {
"@type": "AggregateRating",
ratingValue: googleRating.value.toString(),
reviewCount: googleRating.count.toString(),
bestRating: "5",
},
};
}

export function servicesSchema() {
return {
"@context": "https://schema.org",
"@type": "Service",
serviceType: "Services de Nettoyage Commercial",
provider: {
"@type": "LocalBusiness",
name: siteConfig.name,
"@id": `${siteConfig.url}/#business`,
},
areaServed: siteConfig.serviceAreas.join(", "),
hasOfferCatalog: {
"@type": "OfferCatalog",
name: "Services de Nettoyage Commercial",
itemListElement: services.map((service) => ({
"@type": "Offer",
itemOffered: {
"@type": "Service",
name: service.title,
description: service.description,
},
})),
},
};
}

export function faqSchema() {
return {
"@context": "https://schema.org",
"@type": "FAQPage",
mainEntity: faqs.map((faq) => ({
"@type": "Question",
name: faq.question,
acceptedAnswer: {
"@type": "Answer",
text: faq.answer,
},
})),
};
}
