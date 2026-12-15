// Contenu local enrichi pour certaines pages /nettoyage-bureaux/[ville].
// Facultatif : les villes absentes d'ici gardent la page standard.

export type LocationExtras = {
  metaTitle?: string;
  metaDescription?: string;
  sections: { heading: string; text: string }[];
  pricing: string[];
  faqs: { question: string; answer: string }[];
};

// Blocs communs réutilisés par plusieurs villes.
const inclus = {
  heading: "Ce qui est inclus dans un entretien de bureaux",
  text: "Chaque passage : sanitaires désinfectés, cuisine ou cafétéria, machine à café, corbeilles et tri sélectif, dépoussiérage des postes de travail, aspiration et lavage des sols. Chaque semaine : lavage complet des sols, poignées et interrupteurs. Chaque mois : frigo, micro-ondes et vitres intérieures accessibles. Produits et matériel fournis par nos soins.",
};
const tarifs = [
  "Entretien régulier de bureaux : de 25 € à 30 € HT de l'heure selon la surface et la fréquence",
  "Forfait mensuel fixe, identique chaque mois, sans surprise",
  "Premier mois à l'essai, sans engagement, puis préavis d'un mois",
  "Devis gratuit sous 24h après une visite rapide de vos locaux",
];
const faqPrix = (ville: string) => ({
  question: `Combien coûte le nettoyage de bureaux à ${ville} ?`,
  answer: "Pour un entretien régulier, comptez en général de 25 € à 30 € HT de l'heure. Le prix dépend de la surface, du nombre de sanitaires et de la fréquence de passage. Nous fixons un forfait mensuel identique chaque mois après une courte visite gratuite.",
});
const faqEngagement = {
  question: "Faut-il s'engager sur un an ?",
  answer: "Non. Le premier mois est à l'essai, sans engagement. Ensuite, le contrat se reconduit chaque mois et reste résiliable avec un préavis d'un mois.",
};
const meta = (ville: string, zip: string, accroche: string, lieux: string) => ({
  metaTitle: `Nettoyage de Bureaux à ${ville} (${zip}) – ${accroche}`,
  metaDescription: `Nettoyage de bureaux à ${ville}, ${lieux} : dès 25 € HT/h, sans engagement, 1er mois à l'essai. Devis gratuit sous 24h. ☎ 06 82 56 88 44`,
});

const extras: Record<string, LocationExtras> = {
  nanterre: {
    metaTitle: "Nettoyage de Bureaux à Nanterre (92000) – Entreprise Locale",
    metaDescription: "Entreprise de nettoyage basée à Nanterre : entretien de bureaux dès 25 € HT/h, sans engagement, 1er mois à l'essai. Devis gratuit sous 24h. ☎ 06 82 56 88 44",
    sections: [
      {
        heading: "Une entreprise de nettoyage nanterrienne",
        text: "CKM Services est basée avenue de la Liberté, à Nanterre. Nos équipes partent d'ici chaque matin : pas de frais de déplacement, des passages possibles très tôt ou en soirée, et un remplacement rapide en cas d'absence. Vous avez un interlocuteur unique, joignable directement, qui connaît votre site.",
      },
      {
        heading: "Les locaux que nous entretenons à Nanterre",
        text: "Bureaux et open spaces du quartier de La Boule et de la Préfecture, sièges et plateaux tertiaires autour de Seine-Arche et des Groues, commerces du centre-ville, cabinets médicaux et copropriétés. Nous adaptons la fréquence (de 1 à 5 passages par semaine) et les horaires à votre activité, avant l'arrivée ou après le départ de vos équipes.",
      },
      {
        heading: "Ce qui est inclus dans un entretien de bureaux",
        text: "Chaque passage : sanitaires désinfectés, cuisine ou cafétéria, machine à café, corbeilles et tri sélectif, dépoussiérage des postes de travail, aspiration et lavage des sols. Chaque semaine : lavage complet des sols, poignées et interrupteurs. Chaque mois : frigo, micro-ondes et vitres intérieures accessibles. Produits et matériel fournis par nos soins.",
      },
    ],
    pricing: [
      "Entretien régulier de bureaux : de 25 € à 30 € HT de l'heure selon la surface et la fréquence",
      "Forfait mensuel fixe, identique chaque mois, sans surprise",
      "Premier mois à l'essai, sans engagement, puis préavis d'un mois",
      "Devis gratuit sous 24h après une visite rapide de vos locaux",
    ],
    faqs: [
      {
        question: "Combien coûte le nettoyage de bureaux à Nanterre ?",
        answer: "Pour un entretien régulier, comptez en général de 25 € à 30 € HT de l'heure. Le tarif dépend de la surface, du nombre de sanitaires et de la fréquence. Nous établissons un forfait mensuel fixe après une courte visite, gratuite.",
      },
      {
        question: "Faut-il s'engager sur un an ?",
        answer: "Non. Le premier mois est à l'essai, sans engagement. Ensuite, le contrat se reconduit chaque mois et reste résiliable avec un préavis d'un mois.",
      },
      {
        question: "Fournissez-vous les produits et le matériel ?",
        answer: "Oui, les produits d'entretien et le matériel sont fournis par CKM Services. Les consommables (papier, savon, sacs) peuvent être fournis par vous ou par nous, selon votre préférence.",
      },
    ],
  },
  courbevoie: {
    metaTitle: "Nettoyage de Bureaux à Courbevoie (92400) – Bécon & La Défense",
    metaDescription: "Nettoyage de bureaux à Courbevoie, de Bécon au Faubourg de l'Arche : dès 25 € HT/h, sans engagement, 1er mois à l'essai. Devis gratuit sous 24h. ☎ 06 82 56 88 44",
    sections: [
      {
        heading: "Une équipe à 10 minutes de Courbevoie",
        text: "Basés à Nanterre, nous rejoignons Courbevoie en une dizaine de minutes. Résultat : des passages tôt le matin ou en soirée sans frais de déplacement, un remplacement rapide en cas d'absence et un interlocuteur unique qui connaît votre site et vos contraintes d'accès.",
      },
      {
        heading: "Des tours du Faubourg de l'Arche aux commerces de Bécon",
        text: "Courbevoie mêle deux mondes : les plateaux de bureaux et sièges sociaux du Faubourg de l'Arche et des tours côté La Défense, et le tissu de PME, cabinets et commerces de Bécon-les-Bruyères et de Charras. Nous adaptons l'organisation à chacun : badges et créneaux imposés par le gestionnaire de tour, ou passages courts avant l'ouverture d'une boutique.",
      },
      {
        heading: "Ce qui est inclus dans un entretien de bureaux",
        text: "Chaque passage : sanitaires désinfectés, cuisine ou cafétéria, machine à café, corbeilles et tri sélectif, dépoussiérage des postes de travail, aspiration et lavage des sols. Chaque semaine : lavage complet des sols, poignées et interrupteurs. Chaque mois : frigo, micro-ondes et vitres intérieures accessibles. Produits et matériel fournis par nos soins.",
      },
      {
        heading: "Copropriétés à Courbevoie",
        text: "Nous entretenons aussi les parties communes des résidences de Courbevoie : halls, escaliers, ascenseurs, vitres des portes d'entrée et sortie des conteneurs, avec une fréquence fixée avec le syndic ou le conseil syndical.",
      },
    ],
    pricing: [
      "Entretien régulier de bureaux : de 25 € à 30 € HT de l'heure selon la surface et la fréquence",
      "Parties communes de copropriété : forfait mensuel selon le nombre d'étages et d'ascenseurs",
      "Premier mois à l'essai, sans engagement, puis préavis d'un mois",
      "Devis gratuit sous 24h après une visite rapide de vos locaux",
    ],
    faqs: [
      {
        question: "Combien coûte le nettoyage de bureaux à Courbevoie ?",
        answer: "Pour un entretien régulier, comptez en général de 25 € à 30 € HT de l'heure. Le prix dépend de la surface, du nombre de sanitaires et de la fréquence de passage. Nous fixons un forfait mensuel identique chaque mois après une courte visite gratuite.",
      },
      {
        question: "Pouvez-vous intervenir dans une tour avec badge et horaires imposés ?",
        answer: "Oui. Nous nous calons sur les règles du gestionnaire de l'immeuble (badges, créneaux, accès par le parking) et les clés ou badges nous sont remis contre signature.",
      },
      {
        question: "Faut-il s'engager sur un an ?",
        answer: "Non. Le premier mois est à l'essai, sans engagement. Ensuite, le contrat se reconduit chaque mois et reste résiliable avec un préavis d'un mois.",
      },
    ],
  },
  "levallois-perret": {
    ...meta("Levallois-Perret", "92300", "Agences & PME", "du centre-ville au Front de Seine"),
    sections: [
      {
        heading: "Des passages courts, calés avant l'arrivée de vos équipes",
        text: "À Levallois-Perret, les bureaux sont souvent compacts et très occupés : agences, startups, cabinets et sièges de PME. Nous intervenons tôt le matin ou en soirée, sur des créneaux courts et fixes, pour que vos locaux soient propres à 9 h sans croiser vos collaborateurs.",
      },
      {
        heading: "Centre-ville, Front de Seine, Champerret",
        text: "Nous entretenons aussi bien les plateaux de bureaux du Front de Seine que les locaux en rez-de-chaussée du centre-ville et les commerces vers Champerret. Depuis notre base de Nanterre, Levallois est à une vingtaine de minutes : un remplacement peut être organisé rapidement en cas d'absence.",
      },
      inclus,
    ],
    pricing: tarifs,
    faqs: [
      faqPrix("Levallois-Perret"),
      {
        question: "Nos locaux sont petits : est-ce rentable de passer par une entreprise ?",
        answer: "Oui. Nous adaptons la durée et la fréquence à la surface réelle : 1 h, deux ou trois fois par semaine, suffit souvent pour un petit bureau. Le forfait reste fixe chaque mois.",
      },
      faqEngagement,
    ],
  },
  "la-defense": {
    ...meta("La Défense", "92400", "Tours & Plateaux", "de l'Esplanade au CNIT"),
    sections: [
      {
        heading: "Les contraintes des tours, nous les connaissons",
        text: "Badges nominatifs, ascenseurs réservés, accès par le parking, créneaux imposés par le gestionnaire de l'immeuble : à La Défense, l'organisation compte autant que le ménage. Nous calons nos interventions sur le règlement de votre tour et nos agents sont présentés à l'accueil avant le premier passage.",
      },
      {
        heading: "Plateaux de bureaux, salles de réunion, espaces de pause",
        text: "Open spaces, salles de réunion à remettre en ordre entre deux rendez-vous, cafétérias et espaces de pause très fréquentés : nous adaptons le cahier des charges à l'usage réel de vos étages. Basés à Nanterre, nous sommes à quelques minutes de l'Esplanade et de la Grande Arche.",
      },
      inclus,
    ],
    pricing: tarifs,
    faqs: [
      faqPrix("La Défense"),
      {
        question: "Pouvez-vous intervenir en dehors des heures de bureau ?",
        answer: "Oui, la plupart de nos interventions à La Défense ont lieu tôt le matin ou en soirée, dans le respect des horaires de sécurité de l'immeuble.",
      },
      faqEngagement,
    ],
  },
  puteaux: {
    ...meta("Puteaux", "92800", "Côté Défense & Village", "des tours aux Bergères"),
    sections: [
      {
        heading: "Côté Défense comme côté Village",
        text: "Puteaux a deux visages : les immeubles de bureaux côté La Défense, avec leurs badges et leurs créneaux imposés, et les quartiers plus calmes de Puteaux-Village, des Bergères et de République, où l'on trouve cabinets, commerces et copropriétés. Nous adaptons nos horaires à chacun.",
      },
      {
        heading: "Bureaux et parties communes",
        text: "En plus de l'entretien de bureaux, nous prenons en charge les parties communes des résidences de Puteaux : halls, escaliers, ascenseurs, vitres des portes et sortie des conteneurs, avec une fréquence fixée avec le syndic.",
      },
      inclus,
    ],
    pricing: tarifs,
    faqs: [
      faqPrix("Puteaux"),
      {
        question: "Entretenez-vous aussi les copropriétés à Puteaux ?",
        answer: "Oui, nous entretenons les parties communes de résidences à Puteaux, au même titre que les bureaux et commerces, avec un forfait mensuel adapté à l'immeuble.",
      },
      faqEngagement,
    ],
  },
  colombes: {
    ...meta("Colombes", "92700", "PME & Commerces", "du Petit Colombes au Plateau"),
    sections: [
      {
        heading: "Un entretien taillé pour les PME et commerces de Colombes",
        text: "Ateliers avec bureaux, commerces de proximité, cabinets et petites entreprises : à Colombes, chaque site est différent. Plutôt qu'un forfait standard, nous fixons la durée et la fréquence de passage d'après une visite rapide, pour ne payer que ce dont vous avez besoin.",
      },
      {
        heading: "À un quart d'heure de notre base",
        text: "Colombes est voisine de Nanterre : nous intervenons au Petit Colombes, autour du stade Yves-du-Manoir et sur le Plateau, avec des passages tôt le matin ou après la fermeture, et un remplacement rapide en cas d'absence.",
      },
      inclus,
    ],
    pricing: tarifs,
    faqs: [faqPrix("Colombes"), faqEngagement],
  },
  suresnes: {
    ...meta("Suresnes", "92150", "Entreprise de Proximité", "du centre-ville aux bords de Seine"),
    sections: [
      {
        heading: "La proximité avant tout",
        text: "À Suresnes, nos clients sont surtout des PME, des cabinets, des commerces et des copropriétés. Ils attendent un interlocuteur joignable, des agents qui reviennent toujours sur le même site et des horaires respectés. C'est exactement notre façon de travailler.",
      },
      {
        heading: "Bureaux, commerces et copropriétés",
        text: "Du centre-ville aux bords de Seine en passant par le Mont Valérien, nous assurons l'entretien régulier des bureaux et des parties communes de résidences, avec une fréquence adaptée à chaque site.",
      },
      inclus,
    ],
    pricing: tarifs,
    faqs: [faqPrix("Suresnes"), faqEngagement],
  },
  "rueil-malmaison": {
    ...meta("Rueil-Malmaison", "92500", "Sièges & Rueil 2000", "de Rueil 2000 au centre historique"),
    sections: [
      {
        heading: "Sièges sociaux et zones d'activité",
        text: "Rueil-Malmaison accueille de nombreux sièges d'entreprises, notamment à Rueil 2000 et dans les zones d'activité. Nous y entretenons des plateaux de bureaux, des salles de réunion et des espaces de restauration, avec des interventions tôt le matin ou en soirée.",
      },
      {
        heading: "À deux pas de Nanterre",
        text: "Rueil est la ville voisine de notre base. Résultat : des déplacements courts, une grande souplesse sur les horaires et la possibilité d'organiser un remplacement ou un passage supplémentaire rapidement. Nous intervenons aussi dans les copropriétés du centre historique et du quartier du Château.",
      },
      inclus,
    ],
    pricing: tarifs,
    faqs: [faqPrix("Rueil-Malmaison"), faqEngagement],
  },
  "boulogne-billancourt": {
    ...meta("Boulogne-Billancourt", "92100", "Trapèze & Rives de Seine", "du Trapèze aux Rives de Seine"),
    sections: [
      {
        heading: "Des grands sièges aux commerces de centre-ville",
        text: "Boulogne-Billancourt réunit les sièges sociaux des Rives de Seine, les immeubles récents du Trapèze et un centre-ville commerçant autour de Marcel Sembat. Nous adaptons l'organisation à chaque configuration : badges et créneaux imposés dans les immeubles de bureaux, passages courts avant l'ouverture pour les commerces.",
      },
      {
        heading: "Un interlocuteur unique, des agents fixes",
        text: "Les mêmes agents interviennent sur votre site, avec une checklist adaptée à vos locaux. Vous avez un interlocuteur direct pour toute demande, et toute remarque est corrigée sous 24 h.",
      },
      inclus,
    ],
    pricing: tarifs,
    faqs: [faqPrix("Boulogne-Billancourt"), faqEngagement],
  },
};

export function getLocationExtras(slug: string): LocationExtras | undefined {
  return extras[slug];
}
