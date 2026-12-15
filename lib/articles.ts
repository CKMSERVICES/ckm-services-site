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
  {
    slug: "cahier-des-charges-nettoyage-bureaux",
    title: "Cahier des Charges Nettoyage de Bureaux : Modèle et Points Clés",
    description:
      "Comment rédiger le cahier des charges de l'entretien de vos bureaux : zones, fréquences, horaires, produits, contrôle qualité. Modèle simple à reprendre pour comparer les devis.",
    excerpt:
      "Zones, fréquences, horaires, fournitures et contrôle qualité : la trame simple pour décrire votre besoin et comparer des devis de nettoyage sur la même base.",
    date: "2026-12-16",
    readingTime: "6 min",
    intro:
      "Deux devis de nettoyage de bureaux peuvent varier du simple au double… parce qu'ils ne décrivent pas la même prestation. Le cahier des charges sert à fixer noir sur blanc ce que vous attendez, pour que chaque entreprise chiffre exactement la même chose. Voici la trame que nous recommandons à nos clients des Hauts-de-Seine, avec les points souvent oubliés.",
    sections: [
      {
        heading: "1. Décrire les locaux",
        paragraphs: [
          "Commencez par une description simple de votre site. Pas besoin de plans détaillés : une liste des zones avec leur nombre suffit pour un premier chiffrage.",
        ],
        bullets: [
          "Surface totale à entretenir (et zones exclues, s'il y en a)",
          "Nombre de bureaux individuels, d'open spaces et de salles de réunion",
          "Nombre de sanitaires et de points d'eau",
          "Cuisine, cafétéria ou espace de pause, avec leurs équipements (machine à café, frigo, micro-ondes, lave-vaisselle)",
          "Circulations : sas d'entrée, couloirs, escaliers, ascenseurs",
          "Type de sols (moquette, carrelage, parquet, lino)",
        ],
      },
      {
        heading: "2. Fixer les tâches et leur fréquence",
        paragraphs: [
          "C'est le cœur du cahier des charges. Classez les tâches par fréquence : ce qui doit être fait à chaque passage, chaque semaine et chaque mois.",
        ],
        bullets: [
          "À chaque passage : sanitaires, cafétéria, corbeilles, aspiration des zones de passage",
          "Chaque semaine : lavage complet des sols, dépoussiérage des rebords et radiateurs, poignées et interrupteurs",
          "Chaque mois : frigo, micro-ondes, vitres intérieures accessibles, plinthes",
          "Ponctuel : vitres extérieures, shampooing de moquette, remise en état",
        ],
      },
      {
        heading: "3. Préciser les horaires et l'accès",
        paragraphs: [
          "Indiquez quand l'entreprise peut intervenir (avant l'arrivée des équipes, en soirée, pendant la pause déjeuner) et comment elle accède aux locaux : clés, badges, code d'alarme, accueil de l'immeuble. Dans les tours de La Défense ou de Courbevoie, mentionnez aussi les règles du gestionnaire de l'immeuble.",
        ],
      },
      {
        heading: "4. Dire qui fournit quoi",
        paragraphs: [
          "Un point souvent oublié, qui fausse la comparaison des devis : qui fournit les produits d'entretien, le matériel et les consommables (papier toilette, essuie-mains, savon, sacs poubelle) ? Précisez-le, et demandez si les produits sont écolabellisés si c'est important pour vous.",
        ],
      },
      {
        heading: "5. Prévoir le suivi de la qualité",
        paragraphs: [
          "Enfin, décrivez comment la qualité sera suivie : un interlocuteur unique, un délai de correction en cas de remarque (24 h par exemple), le remplacement de l'agent en cas d'absence, et un point régulier les premiers mois. Demandez aussi l'attestation d'assurance responsabilité civile professionnelle.",
        ],
      },
      {
        heading: "Notre conseil : faire visiter les locaux",
        paragraphs: [
          "Même avec un bon cahier des charges, une visite de 20 à 30 minutes permet à l'entreprise de voir l'état réel des locaux et de chiffrer au plus juste. Chez CKM Services, la visite est gratuite et le devis arrive sous 24h, avec un premier mois à l'essai sans engagement.",
        ],
      },
    ],
    faqs: [
      {
        question: "Faut-il un cahier des charges pour un petit bureau ?",
        answer:
          "Une version courte suffit : la liste des pièces, les tâches à chaque passage et les horaires possibles. Elle évite les malentendus et permet de comparer deux devis sur la même base.",
      },
      {
        question: "Qui doit fournir les consommables ?",
        answer:
          "C'est à fixer avec l'entreprise. Souvent, le client fournit les consommables (papier, savon, sacs) et l'entreprise de nettoyage fournit les produits et le matériel. L'important est que ce soit écrit dans le cahier des charges et dans le devis.",
      },
      {
        question: "CKM Services peut-il m'aider à rédiger le cahier des charges ?",
        answer:
          "Oui. Lors de la visite gratuite, nous faisons le tour des locaux avec vous et nous reprenons dans le devis la liste des tâches, des fréquences et des horaires convenus.",
      },
    ],
    relatedService: "nettoyage-bureaux",
  },
  {
    slug: "frequence-nettoyage-bureaux",
    title: "À Quelle Fréquence Faire Nettoyer ses Bureaux ? Le Guide par Type de Local",
    description:
      "Combien de passages par semaine pour nettoyer vos bureaux ? Recommandations selon la taille de l'équipe, le type de local et les zones (sanitaires, cuisine, open space).",
    excerpt:
      "Une, trois ou cinq fois par semaine ? Nos recommandations selon la taille de votre équipe, le type de local et les zones les plus fréquentées.",
    date: "2026-12-16",
    readingTime: "5 min",
    intro:
      "La fréquence de passage est le premier facteur qui fait varier le prix d'un contrat de nettoyage. Trop peu, et les sanitaires ou la cuisine se dégradent vite. Trop, et vous payez des heures inutiles. Voici les repères que nous utilisons pour conseiller nos clients à Nanterre et dans les Hauts-de-Seine.",
    sections: [
      {
        heading: "Les repères selon la taille de l'équipe",
        paragraphs: [
          "Ces fréquences sont des points de départ, à ajuster selon l'usage réel des locaux :",
        ],
        bullets: [
          "Moins de 10 personnes : 2 à 3 passages par semaine",
          "De 10 à 30 personnes : 3 à 5 passages par semaine",
          "Plus de 30 personnes : un passage chaque jour ouvré",
          "Locaux recevant du public (cabinet, agence, commerce) : un passage chaque jour d'ouverture",
        ],
      },
      {
        heading: "Toutes les zones n'ont pas besoin du même rythme",
        paragraphs: [
          "Plutôt que de tout nettoyer à chaque passage, un bon planning distingue les zones. Les sanitaires, la cuisine et les poubelles sont prioritaires : ce sont eux qui se dégradent le plus vite et qui marquent le plus vos équipes et vos visiteurs. Les bureaux individuels peu occupés peuvent, eux, être traités moins souvent.",
        ],
        bullets: [
          "Sanitaires et cuisine : à chaque passage",
          "Corbeilles : à chaque passage",
          "Sols des zones de passage : à chaque passage",
          "Postes de travail et bureaux individuels : 1 à 2 fois par semaine",
          "Frigo, micro-ondes, vitres intérieures : 1 fois par mois",
        ],
      },
      {
        heading: "Quelle durée pour chaque passage ?",
        paragraphs: [
          "À titre indicatif, un agent entretient en moyenne 150 à 250 m² de bureaux par heure, selon le nombre de sanitaires et l'encombrement. Un plateau de 400 m² avec trois sanitaires et une cafétéria demande donc souvent 2 à 3 heures par passage.",
          "Au tarif de 25 € à 30 € HT de l'heure, cela permet d'estimer rapidement un budget mensuel. Une visite reste le meilleur moyen d'obtenir un chiffre juste.",
        ],
      },
      {
        heading: "Les signes qu'il faut augmenter la fréquence",
        paragraphs: [
          "Des sanitaires qui sentent mauvais en fin de journée, des corbeilles qui débordent, une cuisine encombrée de vaisselle ou des remarques de vos équipes : ce sont les signaux qu'un passage supplémentaire est nécessaire, au moins sur les zones concernées.",
        ],
      },
    ],
    faqs: [
      {
        question: "Un passage par semaine suffit-il ?",
        answer:
          "Pour un très petit bureau peu fréquenté, parfois. Mais dès qu'il y a des sanitaires partagés et une cuisine, deux passages par semaine au minimum sont recommandés pour garder des locaux propres.",
      },
      {
        question: "Peut-on changer la fréquence en cours de contrat ?",
        answer:
          "Chez CKM Services, oui : la fréquence s'ajuste selon vos besoins, par exemple en période de forte activité ou de congés. Le forfait mensuel est simplement recalculé.",
      },
      {
        question: "Combien coûte un nettoyage de bureaux quotidien ?",
        answer:
          "Pour un local de taille moyenne, comptez 1 à 3 heures par jour ouvré, soit environ 22 à 65 heures par mois, à 25 € à 30 € HT de l'heure. Nous établissons un forfait mensuel fixe après une visite gratuite.",
      },
    ],
    relatedService: "nettoyage-bureaux",
  },
  {
    slug: "nettoyage-fin-de-chantier-hauts-de-seine",
    title: "Nettoyage de Fin de Chantier dans le 92 : Étapes, Prix et Délais",
    description:
      "Nettoyage de fin de chantier dans les Hauts-de-Seine : les étapes, les tarifs au m² (4 à 9 € HT), les délais et les points à vérifier avant la livraison des locaux.",
    excerpt:
      "Poussières de plâtre, traces de peinture, résidus de colle : comment se déroule un nettoyage de fin de chantier, combien il coûte et comment le planifier.",
    date: "2026-12-16",
    readingTime: "5 min",
    intro:
      "Après des travaux de rénovation ou d'aménagement, les locaux sont rarement prêts à accueillir des équipes ou des clients : poussière fine partout, traces de peinture, emballages, résidus de colle. Le nettoyage de fin de chantier fait le lien entre la fin des travaux et l'emménagement. Voici comment il se déroule et quel budget prévoir dans les Hauts-de-Seine.",
    sections: [
      {
        heading: "Les étapes d'un nettoyage de fin de chantier",
        paragraphs: ["Un nettoyage de fin de chantier suit toujours le même ordre, du haut vers le bas :"],
        bullets: [
          "Évacuation des déchets légers et des emballages",
          "Dépoussiérage complet : plafonds, luminaires, gaines, rebords, radiateurs",
          "Nettoyage des menuiseries, portes, poignées et interrupteurs",
          "Retrait des traces de peinture, de plâtre et de colle",
          "Nettoyage des vitres et des encadrements",
          "Sanitaires et cuisine remis à neuf",
          "Aspiration puis lavage des sols, adapté à leur nature",
        ],
      },
      {
        heading: "Combien ça coûte ?",
        paragraphs: [
          "Le prix dépend surtout de l'état du chantier. Chez CKM Services, les fourchettes indicatives sont les suivantes :",
        ],
        bullets: [
          "Fin de chantier standard (poussières, résidus légers) : de 4 € à 6 € HT/m²",
          "Fin de chantier intensive (peinture, plâtre, déchets importants) : de 6 € à 9 € HT/m²",
          "En régie horaire : de 30 € à 40 € HT de l'heure",
        ],
      },
      {
        heading: "Quand le planifier ?",
        paragraphs: [
          "Idéalement, le nettoyage intervient une fois tous les corps de métier partis, mais avant l'installation du mobilier. Prévoyez-le dès le planning des travaux : un plateau de 200 m² se traite en général en une journée, un site plus grand peut demander plusieurs jours.",
          "Pour les gros chantiers, un nettoyage intermédiaire entre deux phases de travaux évite que la poussière s'accumule et facilite la réception.",
        ],
      },
      {
        heading: "Les points à vérifier avant la réception",
        paragraphs: ["Avant de signer la fin de la prestation, faites un tour des locaux avec l'entreprise :"],
        bullets: [
          "Aucune poussière sur les surfaces en hauteur et les luminaires",
          "Vitres sans traces ni coulures",
          "Sols sans résidus de plâtre ni taches de peinture",
          "Sanitaires et points d'eau détartrés",
        ],
      },
    ],
    faqs: [
      {
        question: "Le nettoyage de fin de chantier comprend-il l'évacuation des gravats ?",
        answer:
          "Non, l'évacuation des gravats et des déchets de chantier reste à la charge de l'entreprise de travaux. Le nettoyage de fin de chantier prend en charge les déchets légers, les emballages et toutes les salissures.",
      },
      {
        question: "Combien de temps faut-il pour un nettoyage de fin de chantier ?",
        answer:
          "Un plateau de bureaux de 200 m² se traite en général en une journée. Le délai dépend de la surface, de l'état du chantier et du nombre d'agents mobilisés.",
      },
      {
        question: "Intervenez-vous partout dans les Hauts-de-Seine ?",
        answer:
          "Oui, CKM Services intervient à Nanterre et dans tout le 92 pour les nettoyages de fin de chantier, avec un devis gratuit après visite des lieux.",
      },
    ],
    relatedService: "nettoyage-fin-de-chantier",
  },
];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}
