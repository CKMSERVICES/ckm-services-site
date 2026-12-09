// Pages locales « nettoyage de copropriété + ville » (/nettoyage-copropriete/[ville]).
// Le slug correspond à celui de lib/locations.ts (nom, code postal, quartiers).

export type CoproCity = {
  slug: string;
  intro: string;
  focus: string;
  faqs: { question: string; answer: string }[];
};

export const coproCities: CoproCity[] = [
  {
    slug: "nanterre",
    intro:
      "Basés à Nanterre, nous entretenons les parties communes des copropriétés de la ville : halls, escaliers, ascenseurs, vitres et locaux poubelles, avec une fréquence adaptée à chaque immeuble.",
    focus:
      "Entre les résidences du centre, les immeubles récents des Groues et les copropriétés proches de la Préfecture, Nanterre compte des profils d'immeubles très différents. Comme nos équipes partent de Nanterre, nous pouvons intervenir tôt le matin et organiser un remplacement rapidement en cas d'absence.",
    faqs: [
      {
        question: "Intervenez-vous dans toutes les copropriétés de Nanterre ?",
        answer:
          "Oui, Nanterre est notre ville de base : nous intervenons dans tous les quartiers, du centre-ville aux Groues, sans frais de déplacement supplémentaires.",
      },
      {
        question: "Pouvez-vous reprendre le contrat d'un autre prestataire en cours d'année ?",
        answer:
          "Oui. Nous établissons un devis sur la base du cahier des charges actuel de la copropriété, et organisons le démarrage à la date convenue avec le syndic.",
      },
      ],
  },
  {
    slug: "rueil-malmaison",
    intro:
      "Nous assurons l'entretien des parties communes des copropriétés de Rueil-Malmaison : halls, cages d'escalier, vitres, ascenseurs et sortie des conteneurs.",
    focus:
      "Rueil-Malmaison compte de nombreuses résidences, du centre historique à Rueil 2000 et au quartier du Château. Nous adaptons la fréquence à la taille de chaque immeuble et au calendrier de collecte des déchets de la ville.",
    faqs: [
      {
        question: "Gérez-vous la sortie des conteneurs à Rueil-Malmaison ?",
        answer:
          "Oui, la sortie et la rentrée des conteneurs peuvent être intégrées au contrat, en suivant le calendrier de collecte de votre secteur.",
      },
      {
        question: "Intervenez-vous pour les petites copropriétés ?",
        answer:
          "Oui, nous intervenons aussi bien dans de petits immeubles que dans des résidences plus importantes, avec un forfait ajusté au nombre d'étages et à la fréquence.",
      },
      ],
  },
  {
    slug: "courbevoie",
    intro:
      "Entretien des parties communes des copropriétés de Courbevoie, de Bécon-les-Bruyères au Faubourg de l'Arche : halls, escaliers, ascenseurs, vitres et locaux techniques.",
    focus:
      "À Courbevoie, les copropriétés vont des immeubles résidentiels de Bécon aux ensembles plus récents proches de La Défense. Nous proposons des passages réguliers, avec un compte-rendu photo qui permet au syndic de suivre le travail réalisé.",
    faqs: [
      {
        question: "Intervenez-vous dans les grands ensembles proches de La Défense ?",
        answer:
          "Oui, nous intervenons dans les résidences de toutes tailles à Courbevoie, y compris les immeubles avec plusieurs halls et ascenseurs.",
      },
      {
        question: "Le syndic peut-il suivre les passages ?",
        answer:
          "Oui, un compte-rendu avec photos peut être envoyé après chaque passage au syndic et au conseil syndical.",
      },
      ],
  },
  {
    slug: "puteaux",
    intro:
      "Nous entretenons les parties communes des copropriétés de Puteaux, de Puteaux-Village aux Bergères : halls, escaliers, ascenseurs, vitres et locaux poubelles.",
    focus:
      "Puteaux mélange immeubles anciens et résidences plus récentes. Chaque immeuble a ses contraintes d'accès et de revêtements : nous établissons un cahier des charges adapté avant de démarrer.",
    faqs: [
      {
        question: "Établissez-vous un cahier des charges pour la copropriété ?",
        answer:
          "Oui, le devis détaille les tâches, les zones et la fréquence de passage, pour que le syndic et le conseil syndical sachent exactement ce qui est inclus.",
      },
      {
        question: "Pouvez-vous nettoyer aussi les parkings et les extérieurs ?",
        answer:
          "Oui, en complément de l'entretien régulier, nous proposons le nettoyage ponctuel des parkings, cours et entrées, y compris au nettoyeur haute pression.",
      },
      ],
  },
  {
    slug: "suresnes",
    intro:
      "Entretien régulier des parties communes des copropriétés de Suresnes, du centre-ville aux bords de Seine et au Mont Valérien.",
    focus:
      "Suresnes compte surtout des immeubles résidentiels de taille moyenne, où la relation de proximité compte. Nous intervenons à fréquence fixe, avec un interlocuteur unique joignable par téléphone ou WhatsApp.",
    faqs: [
      {
        question: "Avez-vous un interlocuteur unique pour la copropriété ?",
        answer:
          "Oui, le syndic et le conseil syndical ont un contact direct, joignable par téléphone, e-mail ou WhatsApp.",
      },
      {
        question: "Quelle fréquence pour un immeuble de taille moyenne ?",
        answer:
          "Souvent un à deux passages par semaine pour les halls et escaliers, avec un lavage des vitres plus espacé. La fréquence est ajustée selon le nombre de logements et le passage.",
      },
      ],
  },
  ];

export function getCoproCity(slug: string) {
  return coproCities.find((city) => city.slug === slug);
}
