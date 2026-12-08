// Données locales pour les pages SEO/GEO par ville (/nettoyage-bureaux/[ville]).
// Un slug + un paragraphe local par ville desservie, réutilisés pour générer
// une page dédiée par commune — sur le modèle des pages locales qui
// fonctionnent le mieux pour le référencement local (une page = une ville).

export type Location = {
  slug: string;
  name: string;
  zip: string;
  intro: string;
  quartiers: string[];
  focus: string;
  localFaqQuestion: string;
  localFaqAnswer: string;
  neighbors: string[];
};

export const locations: Location[] = [
  {
    slug: "nanterre",
    name: "Nanterre",
    zip: "92000",
    intro:
      "Basés à Nanterre, nous intervenons chaque jour auprès des bureaux, commerces et copropriétés de la ville, de la préfecture au quartier des Groues.",
    quartiers: ["Préfecture","Quartier d'Affaires (La Boule)","Les Groues","Université Paris Nanterre"],
    focus:
      "Entre la préfecture des Hauts-de-Seine, le quartier d'affaires de La Boule et le futur pôle tertiaire des Groues, Nanterre concentre administrations, sièges sociaux et locaux universitaires — des profils que nous connaissons par cœur, puisque nous y sommes basés.",
    localFaqQuestion: "Intervenez-vous près de la Préfecture ou du quartier de La Boule ?",
    localFaqAnswer:
      "Oui, c'est notre zone de départ : nos équipes partent de Nanterre chaque matin, ce qui permet d'intervenir tôt ou en horaires décalés sans frais de déplacement supplémentaires.",
    neighbors: ["courbevoie", "puteaux", "la-defense"],
  },
  { slug: "asnieres-sur-seine", name: "Asnières-sur-Seine", zip: "92600", intro: "Bureaux, commerces et copropriétés : nous assurons l'entretien de vos locaux à Asnières-sur-Seine, avec un devis gratuit sous 24h et sans engagement long.", quartiers: ["Centre-ville","Les Courtilles","Quatre-Routes","Bords de Seine"], focus: "Ville très résidentielle mais aussi commerçante, Asnières-sur-Seine compte de nombreuses copropriétés, cabinets et commerces de proximité autour du centre-ville et des Quatre-Routes. Nous adaptons la fréquence de passage au volume réel de chaque site, du simple local à l'immeuble complet.", localFaqQuestion: "Entretenez-vous les parties communes de copropriétés à Asnières ?", localFaqAnswer: "Oui, l'entretien des parties communes (halls, escaliers, vitres, sortie des conteneurs) fait partie de nos prestations régulières à Asnières-sur-Seine, au même titre que les bureaux et commerces.", neighbors: ["colombes", "bois-colombes", "clichy"] }, { slug: "clichy", name: "Clichy", zip: "92110", intro: "Nous intervenons à Clichy pour l'entretien régulier de bureaux, commerces et parties communes, avec un interlocuteur unique et un devis sous 24h.", quartiers: ["Centre-ville","Berges de Seine","Entrée de ville","Victor Hugo"], focus: "Aux portes de Paris, Clichy mêle sièges d'entreprises, PME et commerces de centre-ville. Ce tissu dense demande des passages courts et réguliers, souvent en dehors des heures d'ouverture : c'est exactement le format que nous proposons.", localFaqQuestion: "Pouvez-vous intervenir avant l'ouverture de nos bureaux à Clichy ?", localFaqAnswer: "Oui, nous proposons des passages tôt le matin ou en soirée à Clichy, pour que vos locaux soient propres à l'arrivée de vos équipes et de vos clients.", neighbors: ["levallois-perret", "asnieres-sur-seine", "paris"] }, { slug: "issy-les-moulineaux", name: "Issy-les-Moulineaux", zip: "92130", intro: "Entretien de bureaux et locaux professionnels à Issy-les-Moulineaux : équipes formées, produits adaptés et devis clair sous 24h.", quartiers: ["Centre-ville","Bords de Seine","Fort d'Issy","Les Épinettes"], focus: "Pôle tertiaire majeur du sud-ouest parisien, Issy-les-Moulineaux accueille de nombreux sièges, entreprises du numérique et plateaux de bureaux le long de la Seine. Nous adaptons nos horaires et nos protocoles aux contraintes d'accès de ces immeubles.", localFaqQuestion: "Gérez-vous les plateaux de bureaux en bord de Seine à Issy ?", localFaqAnswer: "Oui, nous intervenons sur des plateaux de bureaux de toutes tailles à Issy-les-Moulineaux, avec des horaires calés sur les règles d'accès de votre immeuble.", neighbors: ["boulogne-billancourt", "paris", "saint-cloud"] }, { slug: "neuilly-sur-seine", name: "Neuilly-sur-Seine", zip: "92200", intro: "Cabinets, bureaux, commerces et copropriétés : nous assurons un entretien soigné et discret à Neuilly-sur-Seine, avec un devis gratuit sous 24h.", quartiers: ["Sablons","Saint-James","Avenue Charles-de-Gaulle","Bagatelle"], focus: "À Neuilly-sur-Seine, la clientèle est exigeante : cabinets d'avocats, médicaux, bureaux de direction et immeubles résidentiels de standing. Discrétion, ponctualité et compte-rendu après chaque passage sont au cœur de notre prestation.", localFaqQuestion: "Intervenez-vous dans des cabinets ou bureaux de standing à Neuilly ?", localFaqAnswer: "Oui, nous entretenons cabinets et bureaux à Neuilly-sur-Seine avec des agents formés à la discrétion et un compte-rendu photo après chaque passage.", neighbors: ["levallois-perret", "courbevoie", "paris"] }, { slug: "gennevilliers", name: "Gennevilliers", zip: "92230", intro: "Locaux d'activité, bureaux et sites en fin de chantier : nous intervenons à Gennevilliers pour un entretien régulier ou ponctuel, avec un devis sous 24h.", quartiers: ["Port de Gennevilliers","Centre-ville","Les Agnettes","Le Luth"], focus: "Avec son port et ses grandes zones d'activité, Gennevilliers compte beaucoup d'entrepôts, de locaux mixtes bureaux-ateliers et de chantiers. Nous proposons aussi bien l'entretien courant des bureaux que le nettoyage de fin de chantier et la remise en état.", localFaqQuestion: "Nettoyez-vous des locaux d'activité ou des bureaux en zone portuaire ?", localFaqAnswer: "Oui, nous intervenons dans les locaux mixtes bureaux-ateliers de Gennevilliers, ainsi que pour des nettoyages de fin de chantier.", neighbors: ["asnieres-sur-seine", "colombes", "clichy"] }, { slug: "bois-colombes", name: "Bois-Colombes", zip: "92270", intro: "Nous entretenons bureaux, commerces et copropriétés à Bois-Colombes, à quelques minutes de notre base de Nanterre.", quartiers: ["Centre-ville","Gare de Bois-Colombes","Les Bourguignons"], focus: "Ville résidentielle et commerçante, Bois-Colombes compte surtout des PME, professions libérales et copropriétés. Proches de notre base de Nanterre, nous pouvons y intervenir rapidement, y compris pour un remplacement ou une prestation ponctuelle.", localFaqQuestion: "Pouvez-vous intervenir rapidement à Bois-Colombes ?", localFaqAnswer: "Oui, Bois-Colombes est très proche de notre base de Nanterre : nous pouvons y organiser un premier passage rapidement après validation du devis.", neighbors: ["la-garenne-colombes", "colombes", "asnieres-sur-seine"] }, { slug: "la-garenne-colombes", name: "La Garenne-Colombes", zip: "92250", intro: "Entretien de bureaux, commerces et parties communes à La Garenne-Colombes, ville voisine de notre base de Nanterre.", quartiers: ["Centre-ville","Charlebourg","Les Champs-Philippe"], focus: "Entre le centre-ville commerçant et le secteur de Charlebourg, aux portes de La Défense, La Garenne-Colombes accueille à la fois des bureaux, des commerces et de nombreuses copropriétés. Notre proximité avec Nanterre permet des interventions souples et réactives.", localFaqQuestion: "Intervenez-vous vers Charlebourg et le centre de La Garenne ?", localFaqAnswer: "Oui, nous couvrons toute La Garenne-Colombes, du centre-ville au secteur de Charlebourg, pour les bureaux, commerces et copropriétés.", neighbors: ["nanterre", "bois-colombes", "courbevoie"] }, { slug: "saint-cloud", name: "Saint-Cloud", zip: "92210", intro: "Bureaux, cabinets et copropriétés : nous assurons l'entretien de vos locaux à Saint-Cloud, avec un devis gratuit sous 24h.", quartiers: ["Centre-ville","Val d'Or","Montretout","Les Coteaux"], focus: "Ville résidentielle aux portes de Paris, Saint-Cloud compte de nombreuses copropriétés, cabinets et PME. Nous y proposons un entretien régulier adapté, avec des horaires qui respectent la tranquillité des résidents et l'activité des professionnels.", localFaqQuestion: "Entretenez-vous des copropriétés à Saint-Cloud ?", localFaqAnswer: "Oui, nous entretenons les parties communes de copropriétés à Saint-Cloud, ainsi que les bureaux et cabinets, avec une fréquence adaptée à chaque immeuble.", neighbors: ["suresnes", "rueil-malmaison", "boulogne-billancourt"] },
  {
    slug: "puteaux",
    name: "Puteaux",
    zip: "92800",
    intro:
      "À deux pas de La Défense, nous entretenons bureaux et parties communes à Puteaux avec la même exigence que sur nos sites nanterriens.",
    quartiers: ["Quartier des Bergères","Puteaux-Village","République","La Défense (côté Puteaux)"],
    focus:
      "Puteaux cumule tours de bureaux côté Défense et quartiers plus résidentiels comme Puteaux-Village : nos équipes s'adaptent aussi bien aux badges d'accès des immeubles de grande hauteur qu'aux horaires des commerces de proximité.",
    localFaqQuestion: "Savez-vous gérer les contraintes d'accès des immeubles côté La Défense ?",
    localFaqAnswer:
      "Oui, nos équipes ont l'habitude des badges visiteurs, des horaires de sécurité et des procédures d'accès propres aux tours de bureaux de ce secteur.",
    neighbors: ["la-defense", "courbevoie", "nanterre"],
  },
  {
    slug: "courbevoie",
    name: "Courbevoie",
    zip: "92400",
    intro:
      "De Bécon aux tours de La Défense, nos équipes interviennent à Courbevoie pour l'entretien régulier de bureaux et commerces.",
    quartiers: ["Bécon-les-Bruyères","Faubourg de l'Arche","Charras","La Défense (tours côté Courbevoie)"],
    focus:
      "De Bécon-les-Bruyères, plus résidentiel, aux tours du Faubourg de l'Arche, Courbevoie héberge autant de PME de quartier que de grands sièges sociaux — deux publics que nous servons avec le même niveau d'exigence.",
    localFaqQuestion: "Intervenez-vous aussi bien à Bécon qu'au Faubourg de l'Arche ?",
    localFaqAnswer:
      "Oui, ces deux secteurs de Courbevoie font partie de notre zone régulière, que votre local soit une boutique de quartier ou un plateau de bureaux en tour.",
    neighbors: ["la-defense", "puteaux", "levallois-perret"],
  },
  {
    slug: "la-defense",
    name: "La Défense",
    zip: "92400",
    intro:
      "Premier quartier d'affaires d'Europe : nos équipes s'adaptent aux contraintes d'accès et aux horaires des tours et plateaux de bureaux de La Défense.",
    quartiers: ["Esplanade","CNIT","Grande Arche","Quartier Michelet"],
    focus:
      "Premier quartier d'affaires d'Europe, La Défense impose des contraintes propres : badges, ascenseurs réservés, horaires de sécurité stricts. Nos équipes connaissent ces procédures et interviennent souvent tôt le matin ou en soirée pour ne jamais gêner votre activité.",
    localFaqQuestion: "Pouvez-vous intervenir en dehors des horaires de bureau à La Défense ?",
    localFaqAnswer:
      "Oui, c'est même la norme sur ce secteur : la majorité de nos interventions à La Défense se font tôt le matin ou après le départ des équipes, selon les contraintes d'accès de votre immeuble.",
    neighbors: ["puteaux", "courbevoie", "nanterre"],
  },
  {
    slug: "boulogne-billancourt",
    name: "Boulogne-Billancourt",
    zip: "92100",
    intro:
      "Bureaux, commerces et sièges d'entreprise : nous intervenons à Boulogne-Billancourt avec un devis sous 24h et sans engagement long.",
    quartiers: ["Pont de Sèvres","Rives de Seine","Le Trapèze","Marcel Sembat"],
    focus:
      "Entre les sièges sociaux des Rives de Seine et le quartier du Trapèze, né de la reconversion des anciennes usines Renault, Boulogne-Billancourt mélange grands comptes et commerces de centre-ville — nous adaptons notre offre à chaque configuration.",
    localFaqQuestion: "Intervenez-vous dans le quartier du Trapèze ou vers les Rives de Seine ?",
    localFaqAnswer:
      "Oui, ces deux secteurs de Boulogne-Billancourt sont couverts par nos équipes, qu'il s'agisse d'un siège social ou d'un local commercial récent.",
    neighbors: ["levallois-perret", "nanterre", "colombes"],
  },
  {
    slug: "levallois-perret",
    name: "Levallois-Perret",
    zip: "92300",
    intro:
      "Nos équipes assurent l'entretien courant de bureaux et locaux commerciaux à Levallois-Perret, avec un interlocuteur direct par téléphone ou WhatsApp.",
    quartiers: ["Centre-ville","Front de Seine","Champerret"],
    focus:
      "Ville dense où se concentrent de nombreuses agences, startups et PME, Levallois-Perret demande une grande réactivité : nos équipes interviennent sur des créneaux courts, souvent tôt le matin avant l'arrivée des collaborateurs.",
    localFaqQuestion: "Pouvez-vous intervenir tôt le matin dans le centre de Levallois ?",
    localFaqAnswer:
      "Oui, de nombreux clients à Levallois-Perret nous demandent un passage avant l'ouverture des bureaux — un format que nous proposons sans supplément particulier.",
    neighbors: ["courbevoie", "boulogne-billancourt", "colombes"],
  },
  {
    slug: "colombes",
    name: "Colombes",
    zip: "92700",
    intro:
      "De l'entretien quotidien au nettoyage post-chantier, nous intervenons à Colombes pour les entreprises et commerces de toutes tailles.",
    quartiers: ["Petit Colombes","Stade Yves-du-Manoir","Le Plateau"],
    focus:
      "Entre zones pavillonnaires, commerces de proximité et secteurs d'activité comme celui du Petit Colombes, la ville a un tissu économique varié. Nous adaptons la fréquence de passage à la taille réelle de chaque structure, plutôt que d'appliquer un forfait standard.",
    localFaqQuestion: "Travaillez-vous avec les petites structures du Petit Colombes ?",
    localFaqAnswer:
      "Oui, nous intervenons aussi bien chez de petites entreprises que sur des sites plus grands — la fréquence et le forfait sont ajustés à la taille réelle de vos locaux.",
    neighbors: ["levallois-perret", "boulogne-billancourt", "nanterre"],
  },
  {
    slug: "rueil-malmaison",
    name: "Rueil-Malmaison",
    zip: "92500",
    intro:
      "Bureaux, copropriétés et commerces à Rueil-Malmaison : des équipes formées, des produits écologiques certifiés, et un devis clair sous 24h.",
    quartiers: ["Centre-ville historique","Rueil 2000","Quartier du Château","Zone d'activité de Rueil"],
    focus:
      "Ville marquée par l'implantation de grands sièges et par des zones d'activité denses, Rueil-Malmaison compte aussi de nombreuses copropriétés résidentielles — un double profil que nous retrouvons chaque semaine sur nos plannings.",
    localFaqQuestion: "Intervenez-vous dans la zone d'activité de Rueil ou à Rueil 2000 ?",
    localFaqAnswer:
      "Oui, nous couvrons l'ensemble de Rueil-Malmaison, de la zone d'activité aux copropriétés résidentielles de Rueil 2000 et du centre historique.",
    neighbors: ["suresnes", "nanterre", "courbevoie"],
  },
  {
    slug: "suresnes",
    name: "Suresnes",
    zip: "92150",
    intro:
      "Nous entretenons bureaux et locaux professionnels à Suresnes, avec la même rigueur que sur l'ensemble de notre zone d'intervention en Île-de-France.",
    quartiers: ["Mont Valérien","Centre-ville","Bords de Seine"],
    focus:
      "Plus résidentielle que ses voisines de La Défense, Suresnes compte surtout des PME, commerces et copropriétés en centre-ville et le long des bords de Seine — un cadre où la relation de proximité compte autant que la prestation elle-même.",
    localFaqQuestion: "Intervenez-vous pour des copropriétés dans le centre de Suresnes ?",
    localFaqAnswer:
      "Oui, les parties communes de copropriétés font partie de nos interventions régulières à Suresnes, au même titre que les bureaux et commerces.",
    neighbors: ["rueil-malmaison", "nanterre", "puteaux"],
  },
  {
    slug: "paris",
    name: "Paris",
    zip: "75000",
    intro:
      "Basés à Nanterre, nous intervenons dans tout Paris et sa proche périphérie pour l'entretien de bureaux, commerces et sites en fin de chantier.",
    quartiers: ["Paris 16e","Paris 17e","Paris 8e"],
    focus:
      "Basés à Nanterre, nous intervenons en priorité dans l'ouest parisien — 16e, 17e et 8e arrondissements — pour limiter les temps de trajet et garantir la même réactivité que sur nos communes des Hauts-de-Seine. Pour un autre arrondissement, contactez-nous pour vérifier la faisabilité.",
    localFaqQuestion: "Intervenez-vous dans tout Paris ou seulement certains arrondissements ?",
    localFaqAnswer:
      "Nous intervenons en priorité dans l'ouest parisien (16e, 17e, 8e), proche de notre base à Nanterre. Pour un autre arrondissement, contactez-nous : la faisabilité dépend de la localisation exacte et de la fréquence souhaitée.",
    neighbors: ["nanterre", "la-defense", "boulogne-billancourt"],
  },
];

export function getLocation(slug: string) {
  return locations.find((location) => location.slug === slug);
}
