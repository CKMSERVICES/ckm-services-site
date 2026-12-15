// Contenu local enrichi pour certaines pages /nettoyage-bureaux/[ville].
// Facultatif : les villes absentes d'ici gardent la page standard.

export type LocationExtras = {
  metaTitle?: string;
  metaDescription?: string;
  sections: { heading: string; text: string }[];
  pricing: string[];
  faqs: { question: string; answer: string }[];
};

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
};

export function getLocationExtras(slug: string): LocationExtras | undefined {
  return extras[slug];
}
