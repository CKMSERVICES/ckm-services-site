// Pages SEO dédiées par prestation (/services/[service]).
// Une page = un service, sur le modèle des concurrents les mieux référencés
// (une page par prestation régulière ou ponctuelle).

export type ServicePage = {
  slug: string;
  name: string;
  title: string;
  metaDescription: string;
  intro: string;
  forWho: string[];
  includes: string[];
  pricing: string[];
  faqs: { question: string; answer: string }[];
  related: string[];
};

export const servicePages: ServicePage[] = [
  {
    slug: "nettoyage-bureaux",
    name: "Nettoyage de bureaux",
    title: "Nettoyage de Bureaux dans les Hauts-de-Seine (92)",
    metaDescription:
      "Entretien régulier de bureaux à Nanterre et dans le 92 : passages adaptés à vos horaires, sans engagement long, devis gratuit sous 24h.",
    intro:
      "Des bureaux propres à l'arrivée de vos équipes, sans gêner votre activité : nous assurons l'entretien régulier de vos locaux, tôt le matin, en soirée ou pendant la journée, avec un planning et une checklist adaptés à votre site.",
    forWho: [
      "PME, startups et sièges sociaux",
      "Cabinets d'avocats, comptables et agences",
      "Plateaux de bureaux à La Défense et dans les tours",
      "Espaces de coworking et centres d'affaires",
      ],
    includes: [
      "Vidage des corbeilles et tri des déchets",
      "Dépoussiérage des bureaux, écrans et surfaces de contact",
      "Aspiration et lavage des sols",
      "Nettoyage et désinfection des sanitaires",
      "Entretien de la cuisine et de l'espace pause",
      "Réassort des consommables (papier, savon) si fournis",
      ],
    pricing: [
      "Entretien régulier : de 1,80 € à 2,80 € HT/m² par passage, dégressif au-delà de 150-200 m²",
      "En régie horaire : de 25 € à 30 € HT/h",
      "Fréquence conseillée : 1 à 3 passages par semaine selon votre activité",
      ],
    faqs: [
      {
        question: "Faut-il signer un contrat longue durée ?",
        answer:
          "Non. Nous travaillons sans engagement long : vous pouvez ajuster la fréquence ou arrêter la prestation avec un simple préavis.",
      },
      {
        question: "Pouvez-vous intervenir en dehors des heures de bureau ?",
        answer:
          "Oui, la majorité de nos passages se font tôt le matin ou en soirée, pour que vos locaux soient prêts sans déranger vos équipes.",
      },
      {
        question: "Fournissez-vous les produits et le matériel ?",
        answer:
          "Oui, nos équipes viennent avec leur matériel et des produits adaptés. Les consommables (papier, savon) peuvent être fournis sur devis.",
      },
      ],
    related: ["nettoyage-vitres", "nettoyage-moquettes-textiles", "nettoyage-commerces"],
  },
  {
    slug: "nettoyage-copropriete",
    name: "Nettoyage de copropriété",
    title: "Nettoyage de Copropriété et Parties Communes (92)",
    metaDescription:
      "Entretien des parties communes de copropriétés à Nanterre et dans le 92 : halls, escaliers, vitres, conteneurs. Devis gratuit sous 24h pour syndics.",
    intro:
      "Des parties communes propres et entretenues toute l'année : nous intervenons pour les syndics, conseils syndicaux et gestionnaires d'immeubles, avec une fréquence fixée selon la taille et l'usage de la résidence.",
    forWho: [
      "Syndics professionnels et bénévoles",
      "Conseils syndicaux",
      "Gestionnaires de résidences et bailleurs",
      "Immeubles mixtes bureaux / logements",
      ],
    includes: [
      "Halls d'entrée, paliers et escaliers",
      "Ascenseurs (cabine, portes, miroirs)",
      "Vitres des portes d'entrée et des parties communes",
      "Sortie et rentrée des conteneurs selon le calendrier de collecte",
      "Entretien des locaux poubelles et caves",
      "Nettoyage ponctuel des parkings et extérieurs (sur devis)",
      ],
    pricing: [
      "Entretien régulier : de 1,80 € à 2,80 € HT/m² par passage",
      "En régie horaire : de 25 € à 30 € HT/h",
      "Forfait mensuel établi après description de l'immeuble (nombre d'étages, ascenseurs, fréquence)",
      ],
    faqs: [
      {
        question: "Pouvez-vous fournir un devis comparatif pour l'assemblée générale ?",
        answer:
          "Oui, nous établissons un devis détaillé poste par poste, que le syndic peut présenter en AG à côté des autres propositions.",
      },
      {
        question: "Comment suivez-vous la qualité des passages ?",
        answer:
          "Un compte-rendu avec photos peut être envoyé après chaque passage, pour que le syndic et le conseil syndical voient le travail réalisé.",
      },
      {
        question: "Gérez-vous la sortie des poubelles ?",
        answer:
          "Oui, la sortie et la rentrée des conteneurs peuvent être incluses dans le contrat, selon le calendrier de collecte de votre commune.",
      },
      ],
    related: ["nettoyage-vitres", "nettoyage-exterieur-terrasses", "remise-en-etat"],
  },
  {
    slug: "nettoyage-commerces",
    name: "Nettoyage de commerces",
    title: "Nettoyage de Locaux Commerciaux à Nanterre et dans le 92",
    metaDescription:
      "Nettoyage de locaux commerciaux, boutiques et cabinets à Nanterre et dans le 92 : avant ouverture ou après fermeture, vitrines impeccables. Devis gratuit sous 24h.",
    intro:
      "Une vitrine qui brille et une surface de vente propre donnent envie d'entrer : nous entretenons vos commerces avant l'ouverture ou après la fermeture, pour ne jamais gêner vos clients.",
    forWho: [
      "Boutiques et commerces de proximité",
      "Agences immobilières et bancaires",
      "Cabinets médicaux et paramédicaux",
      "Salons, instituts et showrooms",
      ],
    includes: [
      "Lavage des sols de la surface de vente",
      "Vitrines et portes vitrées",
      "Dépoussiérage des présentoirs et comptoirs",
      "Sanitaires et espaces du personnel",
      "Réserves et arrière-boutique",
      "Entrée et devanture (sur devis)",
      ],
    pricing: [
      "Entretien régulier : de 1,80 € à 2,80 € HT/m² par passage",
      "En régie horaire : de 25 € à 30 € HT/h",
      "Vitrines : à partir de 3 € HT/m², minimum d'intervention conseillé de 60 à 80 €",
      ],
    faqs: [
      {
        question: "Pouvez-vous passer avant l'ouverture de ma boutique ?",
        answer:
          "Oui, nous adaptons nos horaires à ceux de votre commerce : avant l'ouverture, après la fermeture ou pendant un jour de fermeture.",
      },
      {
        question: "Intervenez-vous dans les cabinets médicaux ?",
        answer:
          "Oui, nous entretenons cabinets et salles d'attente avec une attention particulière aux surfaces de contact et aux sanitaires.",
      },
      {
        question: "Proposez-vous uniquement le lavage des vitrines ?",
        answer:
          "Oui, le lavage de vitrines peut être commandé seul, en ponctuel ou à fréquence fixe (par exemple toutes les deux semaines).",
      },
      ],
    related: ["nettoyage-vitres", "nettoyage-exterieur-terrasses", "nettoyage-bureaux"],
  },
  {
    slug: "nettoyage-fin-de-chantier",
    name: "Nettoyage de fin de chantier",
    title: "Nettoyage de Fin de Chantier (92 et Paris Ouest)",
    metaDescription:
      "Nettoyage de fin de chantier dans le 92 : poussières, résidus de plâtre et peinture, vitres, sols. Livrez vos travaux à l'heure. Devis gratuit sous 24h.",
    intro:
      "Les travaux sont finis, il reste la poussière : nous remettons les lieux en état de livraison pour les artisans, entreprises du BTP, promoteurs et particuliers professionnels, afin que le client récupère un local prêt à l'emploi.",
    forWho: [
      "Artisans et entreprises du bâtiment",
      "Promoteurs et maîtres d'œuvre",
      "Entreprises qui réaménagent leurs bureaux",
      "Commerces avant ouverture",
      ],
    includes: [
      "Évacuation des résidus légers et dépoussiérage complet",
      "Retrait des traces de plâtre, peinture et colle",
      "Lavage des vitres, menuiseries et encadrements",
      "Nettoyage des sols (carrelage, parquet, PVC, béton ciré)",
      "Sanitaires et cuisines remis en état",
      "Contrôle final avant remise des clés",
      ],
    pricing: [
      "Fin de chantier standard (poussières, résidus légers) : de 4 € à 6 € HT/m²",
      "Fin de chantier intensive (peinture, plâtre, déchets importants) : de 6 € à 9 € HT/m²",
      "En régie horaire : de 30 € à 40 € HT/h — visite conseillée avant chiffrage",
      ],
    faqs: [
      {
        question: "Faut-il une visite avant le devis ?",
        answer:
          "Elle est conseillée : l'état réel du chantier fait varier le temps nécessaire. Des photos envoyées par WhatsApp suffisent parfois pour un premier chiffrage.",
      },
      {
        question: "Évacuez-vous les gravats ?",
        answer:
          "Nous évacuons les résidus légers liés au nettoyage. Pour des gravats en volume, l'évacuation se prévoit à part avec l'entreprise de travaux.",
      },
      {
        question: "Travaillez-vous en partenariat avec les artisans ?",
        answer:
          "Oui, nous intervenons régulièrement en fin de chantier pour le compte d'artisans, afin qu'ils livrent leurs travaux dans les délais.",
      },
      ],
    related: ["remise-en-etat", "nettoyage-vitres", "nettoyage-moquettes-textiles"],
  },
  {
    slug: "remise-en-etat",
    name: "Remise en état de locaux",
    title: "Remise en État de Locaux et Grand Ménage (92)",
    metaDescription:
      "Remise en état de bureaux, commerces et logements entre deux locataires ou avant une vente, dans le 92. Grand ménage complet, devis gratuit sous 24h.",
    intro:
      "Un local à relouer, à vendre ou à réinvestir après des mois sans entretien : nous réalisons un grand ménage complet pour le rendre présentable et prêt à l'usage, rapidement.",
    forWho: [
      "Agences immobilières entre deux locataires",
      "Propriétaires et gestionnaires de biens",
      "Entreprises qui emménagent ou déménagent",
      "Locaux restés fermés longtemps",
      ],
    includes: [
      "Nettoyage complet de toutes les pièces",
      "Dégraissage de la cuisine et des équipements",
      "Détartrage et désinfection des sanitaires",
      "Vitres, plinthes, portes et interrupteurs",
      "Lavage approfondi des sols",
      "Shampouinage des moquettes (en option)",
      ],
    pricing: [
      "Grand ménage / remise en état : de 2,50 € à 3,80 € HT/m²",
      "En régie horaire : de 25 € à 30 € HT/h",
      "Majoration possible en cas d'urgence ou d'intervention le week-end",
      ],
    faqs: [
      {
        question: "Pouvez-vous intervenir rapidement entre deux locataires ?",
        answer:
          "Oui, nous savons que chaque jour de vacance compte : nous planifions l'intervention au plus près de l'état des lieux de sortie.",
      },
      {
        question: "Travaillez-vous avec les agences immobilières ?",
        answer:
          "Oui, nous proposons aux agences un fonctionnement simple : une demande, un devis rapide, et un local remis en état pour la relocation.",
      },
      {
        question: "Le nettoyage des moquettes est-il compris ?",
        answer:
          "Il est proposé en option, par shampouinage ou nettoyage vapeur, selon l'état des revêtements.",
      },
      ],
    related: ["nettoyage-fin-de-chantier", "nettoyage-moquettes-textiles", "nettoyage-vitres"],
  },
  {
    slug: "nettoyage-vitres",
    name: "Nettoyage de vitres",
    title: "Nettoyage de Vitres et Vitrines Professionnelles (92)",
    metaDescription:
      "Nettoyage de vitres, vitrines et baies vitrées de bureaux, commerces et copropriétés dans le 92. Intérieur et extérieur, devis gratuit sous 24h.",
    intro:
      "Des vitres nettes changent l'image d'un local : nous nettoyons vitres, vitrines, baies et cloisons vitrées, à l'intérieur comme à l'extérieur, en ponctuel ou à fréquence régulière.",
    forWho: [
      "Commerces et vitrines",
      "Bureaux et cloisons vitrées",
      "Halls de copropriétés",
      "Cabinets et agences",
      ],
    includes: [
      "Vitres intérieures et extérieures accessibles",
      "Vitrines et portes vitrées",
      "Cloisons et séparations vitrées",
      "Encadrements, rebords et joints",
      "Miroirs des parties communes",
      ],
    pricing: [
      "Au m² : de 3 € à 5 € HT/m²",
      "En régie horaire : de 25 € à 35 € HT/h",
      "Minimum d'intervention conseillé : de 60 € à 80 €",
      ],
    faqs: [
      {
        question: "Nettoyez-vous les vitres en hauteur ?",
        answer:
          "Nous intervenons sur les vitres accessibles depuis le sol, depuis l'intérieur ou avec perche. Les façades nécessitant une nacelle se traitent sur devis spécifique.",
      },
      {
        question: "Quelle fréquence pour une vitrine ?",
        answer:
          "Pour un commerce, un passage toutes les une à deux semaines garde une vitrine impeccable. Pour des bureaux, un passage mensuel ou trimestriel suffit souvent.",
      },
      {
        question: "Peut-on commander les vitres seules ?",
        answer: "Oui, le nettoyage de vitres peut être commandé seul, sans contrat d'entretien.",
      },
      ],
    related: ["nettoyage-commerces", "nettoyage-bureaux", "nettoyage-copropriete"],
  },
  {
    slug: "nettoyage-moquettes-textiles",
    name: "Nettoyage de moquettes et textiles",
    title: "Nettoyage de Moquettes, Fauteuils et Textiles (92)",
    metaDescription:
      "Shampouinage de moquettes, nettoyage vapeur de fauteuils et canapés d'accueil pour bureaux, commerces et salles d'attente dans le 92. Devis sous 24h.",
    intro:
      "Moquettes tachées, fauteuils d'accueil ternis : nous les remettons à neuf sur place, par shampouinage et nettoyage vapeur, sans rien décrocher ni déménager.",
    forWho: [
      "Bureaux et open spaces moquettés",
      "Salles d'attente et accueils",
      "Salles de réunion",
      "Hôtels, cabinets et commerces",
      ],
    includes: [
      "Shampouinage et extraction des moquettes",
      "Détachage ciblé",
      "Nettoyage vapeur des fauteuils et chaises",
      "Canapés d'accueil et de salle d'attente",
      "Tapis et paillassons d'entrée",
      ],
    pricing: [
      "Moquette / tapis : de 4 € à 7 € HT/m²",
      "Fauteuil ou chaise : de 15 € à 30 € HT/pièce",
      "Canapé : de 40 € à 80 € HT selon le nombre de places — minimum d'intervention de 60 à 80 €",
      ],
    faqs: [
      {
        question: "Combien de temps pour sécher ?",
        answer:
          "En général quelques heures, selon l'aération du local. Nous planifions l'intervention en fin de journée ou avant un week-end.",
      },
      {
        question: "Intervenez-vous chez les particuliers ?",
        answer:
          "Cette prestation est réservée aux locaux professionnels : bureaux, commerces, accueils, salles d'attente.",
      },
      {
        question: "Peut-on combiner avec un grand ménage ?",
        answer:
          "Oui, c'est souvent le bon moment : le nettoyage des textiles complète idéalement une remise en état ou une fin de chantier.",
      },
      ],
    related: ["remise-en-etat", "nettoyage-bureaux", "nettoyage-fin-de-chantier"],
  },
  {
    slug: "nettoyage-exterieur-terrasses",
    name: "Nettoyage extérieur et terrasses",
    title: "Nettoyage Haute Pression d'Extérieurs et Terrasses (92)",
    metaDescription:
      "Nettoyage haute pression de terrasses, entrées, cours et parkings pour commerces et copropriétés dans le 92. Mousses et traces éliminées, devis sous 24h.",
    intro:
      "Mousses, traces noires, chewing-gums : nous redonnons un aspect net aux extérieurs de vos commerces et immeubles grâce au nettoyage haute pression, en ponctuel ou en contrat saisonnier.",
    forWho: [
      "Commerces, bars et restaurants avec terrasse",
      "Copropriétés (cours, entrées, allées)",
      "Parkings et accès d'entreprises",
      "Locaux d'activité",
      ],
    includes: [
      "Terrasses et dallages",
      "Entrées, perrons et allées",
      "Cours intérieures",
      "Parkings et rampes accessibles",
      "Démoussage des surfaces au sol",
      ],
    pricing: [
      "Au m² : de 3 € à 6 € HT/m² selon le niveau de salissure",
      "En régie horaire : de 25 € à 35 € HT/h",
      "Minimum d'intervention conseillé : de 70 € à 90 €",
      ],
    faqs: [
      {
        question: "À quelle fréquence nettoyer une terrasse ?",
        answer:
          "Une à deux fois par an suffit souvent, idéalement avant et après l'hiver. Les terrasses très fréquentées peuvent nécessiter un passage plus régulier.",
      },
      {
        question: "Avez-vous besoin d'un point d'eau ?",
        answer: "Oui, un point d'eau et une prise électrique accessibles sont nécessaires pour le matériel haute pression.",
      },
      {
        question: "Intervenez-vous pour les copropriétés ?",
        answer:
          "Oui, le nettoyage des cours, entrées et allées s'ajoute facilement à un contrat d'entretien des parties communes.",
      },
      ],
    related: ["nettoyage-copropriete", "nettoyage-commerces", "nettoyage-vitres"],
  },
  ];

export function getServicePage(slug: string) {
  return servicePages.find((service) => service.slug === slug);
}
