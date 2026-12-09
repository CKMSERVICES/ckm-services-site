// Articles de blog générés à partir de données (/blog/[slug]).
// Les deux premiers articles du blog restent des pages dédiées dans app/blog/.

export type ArticleSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type Article = {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  date: string;
  readingTime: string;
  intro: string;
  sections: ArticleSection[];
  faqs: { question: string; answer: string }[];
  relatedService: string;
};

export const articles: Article[] = [
  {
    slug: "prix-nettoyage-copropriete-hauts-de-seine",
    title: "Combien Coûte le Nettoyage d'une Copropriété dans les Hauts-de-Seine (92) ?",
    description:
      "Prix du nettoyage des parties communes d'une copropriété dans le 92 : tarifs au m² et à l'heure, exemple de budget mensuel, et ce qui fait varier un devis.",
    excerpt:
      "Tarifs au m² et à l'heure, exemple de budget mensuel pour un immeuble type, et les critères qui font varier le devis d'entretien des parties communes.",
    date: "2026-12-09",
    readingTime: "6 min",
    intro:
      "Syndics et conseils syndicaux nous posent souvent la même question : quel budget prévoir pour l'entretien des parties communes d'une copropriété dans les Hauts-de-Seine ? La réponse dépend surtout de la taille de l'immeuble et de la fréquence de passage. Voici les fourchettes que nous pratiquons, un exemple chiffré et les points à vérifier pour comparer des devis.",
    sections: [
      {
        heading: "Les tarifs pratiqués pour l'entretien d'une copropriété",
        paragraphs: [
          "Le nettoyage des parties communes est facturé soit au m² par passage, soit à l'heure, soit sous forme de forfait mensuel calculé à partir du temps nécessaire. Chez CKM Services, les fourchettes indicatives sont les suivantes :",
        ],
        bullets: [
          "Entretien régulier au m² : de 1,80 € à 2,80 € HT par m² et par passage",
          "Entretien en régie horaire : de 20 € à 26 € HT de l'heure",
          "Lavage des vitres des parties communes : de 3 € à 5 € HT par m²",
          "Nettoyage ponctuel des extérieurs au nettoyeur haute pression : de 3 € à 6 € HT par m²",
        ],
      },
      {
        heading: "Exemple de budget pour un immeuble type",
        paragraphs: [
          "Prenons un immeuble avec un hall, un ascenseur et cinq étages, entretenu deux fois par semaine, avec un passage d'environ 1h30 à chaque fois. Cela représente environ 13 heures par mois.",
          "Sur la base de 20 € à 26 € HT de l'heure, le budget se situe donc autour de 260 € à 340 € HT par mois, hors options comme la sortie des conteneurs ou le lavage des vitres. Un immeuble plus grand, avec plusieurs halls ou un parking, demandera naturellement plus de temps.",
        ],
      },
      {
        heading: "Ce qui fait varier le prix",
        paragraphs: ["Pour un même nombre de logements, deux devis peuvent être très différents. Les principaux facteurs sont :"],
        bullets: [
          "La fréquence de passage (une, deux, trois fois par semaine ou plus)",
          "Le nombre d'étages, de halls et d'ascenseurs",
          "Les revêtements (carrelage, moquette, parquet) et l'état général",
          "La sortie et la rentrée des conteneurs selon le calendrier de collecte",
          "Les prestations ponctuelles : vitres, parkings, caves, remise en état",
        ],
      },
      {
        heading: "Comment comparer des devis de nettoyage de copropriété",
        paragraphs: [
          "Pour comparer des propositions, demandez à chaque société le même cahier des charges : liste des tâches, zones concernées, fréquence et durée de passage. Un devis détaillé poste par poste se présente aussi plus facilement en assemblée générale.",
          "Vérifiez également qui remplace l'agent en cas d'absence, comment la qualité est contrôlée (un compte-rendu photo après chaque passage est un bon indicateur) et la durée d'engagement demandée.",
        ],
      },
    ],
    faqs: [
      {
        question: "Quel est le prix moyen du nettoyage d'une copropriété dans le 92 ?",
        answer:
          "Chez CKM Services, l'entretien régulier se facture de 1,80 € à 2,80 € HT par m² et par passage, ou de 20 € à 26 € HT de l'heure. Pour un immeuble de cinq étages entretenu deux fois par semaine, comptez environ 260 € à 340 € HT par mois, hors options.",
      },
      {
        question: "Le devis est-il gratuit ?",
        answer:
          "Oui, CKM Services établit un devis gratuit sous 24h, à partir de la description de l'immeuble et de la fréquence souhaitée.",
      },
      {
        question: "Faut-il s'engager sur plusieurs années ?",
        answer: "Non, CKM Services travaille sans engagement long : la fréquence peut être ajustée selon les besoins de la copropriété.",
      },
    ],
    relatedService: "nettoyage-copropriete",
  },
  {
    slug: "choisir-societe-nettoyage-copropriete",
    title: "Comment Choisir sa Société de Nettoyage de Copropriété : 7 Critères",
    description:
      "Syndic ou conseil syndical : les 7 critères pour choisir une société de nettoyage de copropriété fiable dans les Hauts-de-Seine, et les questions à poser avant de signer.",
    excerpt:
      "Cahier des charges, remplacement des agents, contrôle qualité, réactivité : les critères à vérifier avant de confier l'entretien des parties communes à un prestataire.",
    date: "2026-12-09",
    readingTime: "6 min",
    intro:
      "Changer de société de nettoyage est souvent décidé après des mois de réclamations : passages oubliés, agents non remplacés, manque de suivi. Pour éviter de reproduire le problème, voici les sept critères à vérifier avant de confier l'entretien des parties communes d'une copropriété.",
    sections: [
      {
        heading: "1. Un cahier des charges clair",
        paragraphs: [
          "Le devis doit détailler les tâches (halls, escaliers, ascenseurs, vitres, conteneurs), les zones concernées et la fréquence de chaque tâche. Sans cahier des charges précis, impossible de vérifier que la prestation est réalisée.",
        ],
      },
      {
        heading: "2. Le remplacement en cas d'absence",
        paragraphs: [
          "Demandez comment l'absence d'un agent est gérée. Une société sérieuse prévoit un remplaçant, pour que l'immeuble ne reste pas sans entretien pendant les congés ou les arrêts maladie.",
        ],
      },
      {
        heading: "3. Un contrôle qualité visible",
        paragraphs: [
          "Le conseil syndical doit pouvoir constater le travail réalisé. Un compte-rendu avec photos après chaque passage est un moyen simple de suivre la qualité sans se déplacer.",
        ],
      },
      {
        heading: "4. Un interlocuteur joignable",
        paragraphs: [
          "En cas de réclamation, il faut pouvoir joindre rapidement un responsable, par téléphone, e-mail ou WhatsApp, et obtenir une correction dans des délais courts.",
        ],
      },
      {
        heading: "5. La proximité géographique",
        paragraphs: [
          "Une société implantée près de l'immeuble intervient plus facilement tôt le matin, organise plus vite un remplacement et connaît le calendrier de collecte des déchets de la commune.",
        ],
      },
      {
        heading: "6. Des conditions d'engagement souples",
        paragraphs: [
          "Méfiez-vous des contrats longs difficiles à résilier. Un prestataire confiant dans sa qualité accepte un engagement court ou un préavis raisonnable.",
        ],
      },
      {
        heading: "7. Un devis comparable et présentable en AG",
        paragraphs: [
          "Un devis détaillé poste par poste permet de comparer plusieurs propositions et de les présenter en assemblée générale. Demandez le même cahier des charges à chaque société consultée.",
        ],
      },
      {
        heading: "Les questions à poser avant de signer",
        paragraphs: ["Avant de choisir, posez ces questions à chaque prestataire :"],
        bullets: [
          "Qui remplace l'agent en cas d'absence, et sous quel délai ?",
          "Comment le travail est-il contrôlé et communiqué au syndic ?",
          "Quelle est la durée d'engagement et le préavis de résiliation ?",
          "La sortie des conteneurs est-elle incluse ?",
          "Le prix est-il garanti sur la durée du contrat ?",
        ],
      },
    ],
    faqs: [
      {
        question: "Comment changer de société de nettoyage de copropriété ?",
        answer:
          "Vérifiez le préavis du contrat en cours, demandez plusieurs devis sur un même cahier des charges, puis faites valider le choix selon les règles de la copropriété (syndic, conseil syndical ou assemblée générale).",
      },
      {
        question: "CKM Services intervient-il pour les copropriétés ?",
        answer:
          "Oui, CKM Services entretient les parties communes de copropriétés à Nanterre et dans les Hauts-de-Seine : halls, escaliers, ascenseurs, vitres et sortie des conteneurs, avec un devis gratuit sous 24h.",
      },
    ],
    relatedService: "nettoyage-copropriete",
  },
];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}
