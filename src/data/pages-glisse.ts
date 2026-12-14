import type { Discipline } from "./tarifs";

/**
 * Pages par discipline et page du spot — contenu.
 *
 * Pourquoi ces pages. L'audit du 12/11/2026 a montre que le site n'avait que
 * trois pages editoriales (/, /ecole, /shop) : rien ne pouvait se classer sur
 * "wingfoil martinique", et Google montrait /shop sur la location. Les ecoles
 * qui passent devant ont une page par discipline.
 *
 * Regle de redaction, la meme que pour la FAQ : rien n'est invente. Ce qui
 * est propre a Airfly (spot, vent, saison, encadrement, materiel fourni,
 * tarifs) vient d'une page deja publiee ou de la grille officielle de l'ecole.
 * Le reste decrit la discipline en general. Aucune duree de progression,
 * aucun age, aucun diplome precis n'est avance : l'ecole ne l'a pas fourni.
 *
 * Les prix ne sont jamais ecrits ici : la page les lit dans tarifs.ts.
 */

export type Section = {
  titre: string;
  paragraphes: string[];
  /** Liens internes affiches sous le texte. */
  liens?: { href: string; label: string }[];
};
export type Question = { question: string; reponse: string };

export type PageGlisse = {
  slug: string;
  /** Onglet de tarifs.ts affiche sur la page, s'il y en a un. */
  discipline?: Discipline;
  /** Balise <title>, sans le suffixe " — Airfly Martinique" du gabarit. */
  titre: string;
  description: string;
  /** Titre principal. Rendu en Mirloanne : sans accents. */
  h1: string;
  surtitre: string;
  accroche: string;
  image: string;
  alt: string;
  sections: Section[];
  questions: Question[];
  /** Nom du service pour le JSON-LD. */
  service?: string;
};

const ENCADREMENT =
  "Chaque session est encadrée par un moniteur diplômé, avec un bateau de sécurité sur l'eau. Casque radio, gilet, chaussons, planche et aile sont fournis : vous n'avez rien à apporter.";

export const pagesGlisse: PageGlisse[] = [
  {
    slug: "kitesurf-martinique",
    discipline: "Kitesurf",
    service: "Cours de kitesurf",
    titre: "Cours de kitesurf en Martinique, Pointe Faula",
    description:
      "Cours de kitesurf au Vauclin, sur le spot de Pointe Faula : eau plate, pied sur le banc de sable, 3 élèves maximum, bateau de sécurité, matériel fourni.",
    h1: "Cours de kitesurf en Martinique",
    surtitre: "Pointe Faula — Le Vauclin",
    accroche:
      "Apprendre le kitesurf sur un lagon d'eau plate, avec pied sur une grande partie de la zone école et des alizés réguliers.",
    image: "/hero_materiel.jpg",
    alt: "Saut en kitesurf devant une plage bordée de cocotiers",
    sections: [
      {
        titre: "Le kitesurf, en quelques mots",
        paragraphes: [
          "Le kitesurf se pratique avec une aile de traction pilotée à la barre et une planche, le plus souvent une twin tip pour apprendre. Tout passe par le pilotage de l'aile : c'est un sport de finesse et de technique bien plus que de force.",
          "L'apprentissage suit des étapes bien identifiées : piloter l'aile hors de l'eau, se laisser tracter dans l'eau sans planche (le body drag), puis le départ sur la planche, appelé waterstart, et enfin la navigation et la remontée au vent.",
        ],
      },
      {
        titre: "Pourquoi apprendre à Pointe Faula",
        paragraphes: [
          "L'école navigue sur les hauts fonds de Massy Massy, au large de la plage de Pointe Faula. La barrière de corail casse la houle : l'eau est plate, sans vague, et le banc de sable permet d'avoir pied sur une grande partie de la zone école. Pour un débutant, c'est ce qui change tout : on se relève, on récupère sa planche, on recommence.",
          "Le vent souffle régulièrement entre 12 et 20 nœuds, avec une saison forte de novembre à mai portée par les alizés. L'eau est chaude toute l'année : on navigue en short et lycra, sans combinaison. Les zones de navigation sont balisées par arrêté préfectoral.",
        ],
      },
      {
        titre: "Comment se passent les cours",
        paragraphes: [
          "Le cours collectif dure 3 heures, avec trois élèves au maximum. Pour un suivi exclusif, le cours solo dure 2 heures ; le cours duo, également de 2 heures, est réservé à un groupe déjà constitué. " +
            ENCADREMENT,
          "Une fois autonome, vous pouvez continuer avec l'école : navigation encadrée, départ de plage pour gagner en autonomie, coaching pour travailler les tricks. Les séances tractées derrière bateau permettent aussi de progresser quand le vent manque.",
        ],
      },
    ],
    questions: [
      {
        question: "Faut-il savoir nager pour apprendre le kitesurf ?",
        reponse:
          "Oui, c'est la seule condition posée par l'école : savoir nager. Airfly n'impose pas d'âge minimum, et la condition physique n'est pas un prérequis : le moniteur adapte son enseignement à chaque élève.",
      },
      {
        question: "Que faire après le cours collectif ?",
        reponse:
          "Après quatre séances pleines, le cours collectif passe au tarif fidélité. Une fois capable de remonter au vent, vous pouvez enchaîner avec la navigation encadrée, le départ de plage ou le coaching perfectionnement, puis louer votre matériel sur le spot.",
      },
    ],
  },
  {
    slug: "wingfoil-martinique",
    discipline: "Wingfoil",
    service: "Cours de wingfoil",
    titre: "Wingfoil en Martinique : cours et initiation",
    description:
      "Wingfoil en Martinique, sur le lagon de Pointe Faula au Vauclin : initiation sur paddle, cours de 2 h à 2 élèves maximum, location de wing et foil sur place.",
    h1: "Cours de wingfoil en Martinique",
    surtitre: "Pointe Faula — Le Vauclin",
    accroche:
      "Une aile tenue à la main, une planche équipée d'un foil : le wingfoil se découvre sur le lagon de Pointe Faula, en eau plate.",
    image: "/about.jpg",
    alt: "Moniteur Airfly sur l'eau à Pointe Faula",
    sections: [
      {
        titre: "Le wingfoil, en quelques mots",
        paragraphes: [
          "En wingfoil, on tient à la main une aile gonflable, la wing, sans lignes ni barre. Sous la planche, un foil — un mât prolongé d'ailerons immergés — soulève la planche au-dessus de l'eau dès que la vitesse suffit. On glisse alors sans bruit et sans frottement.",
          "L'aile se manie directement, sans gréement à lancer depuis la plage : c'est ce qui rend la discipline accessible. Les premières séances se font souvent sur une planche volumineuse ou un paddle, pour apprendre à gérer l'aile avant de voler sur le foil.",
        ],
      },
      {
        titre: "Pourquoi le wingfoil à Pointe Faula",
        paragraphes: [
          "Le lagon protégé par la barrière de corail offre une eau plate, sans vague, et le banc de sable permet d'avoir pied sur une grande partie de la zone école. Le vent y souffle régulièrement entre 12 et 20 nœuds, avec une saison forte de novembre à mai.",
          "L'eau est chaude toute l'année : on navigue en short et lycra. Les zones de navigation sont balisées par arrêté préfectoral, et un bateau de sécurité accompagne chaque session.",
        ],
      },
      {
        titre: "Comment on apprend",
        paragraphes: [
          "La progression suit en général quatre temps. On apprend d'abord à tenir l'aile, à la lever et à doser sa puissance. On la reprend ensuite sur un support stable, à genoux puis debout, pour avancer, s'arrêter et changer de direction.",
          "Vient alors le foil : la planche accélère, se soulève, et il faut trouver l'équilibre pour la garder à hauteur. Les virages et les changements de bord en vol se travaillent en dernier.",
          "Venir du kitesurf, de la planche à voile ou du surf aide à sentir le vent ou l'équilibre, mais ce n'est pas nécessaire : l'initiation est ouverte à tous les niveaux.",
        ],
      },
      {
        titre: "Quelle formule choisir",
        paragraphes: [
          "L'initiation de 1 h 30 se fait sur un paddle avec une aile de wing : la bonne porte d'entrée, tous niveaux. Le cours de 2 heures accueille deux élèves au maximum, et vous pouvez venir seul : les places sont ouvertes à tous. Le cours trio de 3 heures est réservé à un groupe de trois personnes déjà constitué. " +
            ENCADREMENT,
          "Pour travailler l'équilibre sur le foil sans gérer l'aile, le foil tracté derrière bateau est proposé à part.",
        ],
      },
      {
        titre: "Louer une wing et un foil",
        paragraphes: [
          "Les pratiquants autonomes peuvent louer une wing, un foil ou l'ensemble directement sur le spot, à la demi-journée, à la journée ou à la semaine, sous réserve de matériel disponible.",
        ],
        liens: [{ href: "/location-kitesurf-wingfoil-martinique", label: "Tarifs de location de wing et de foil" }],
      },
    ],
    questions: [
      {
        question: "Quelle est la différence entre le wingfoil et le kitesurf ?",
        reponse:
          "En wingfoil, l'aile se tient directement à la main et la planche porte un foil. En kitesurf, l'aile vole au bout de lignes et se pilote avec une barre, reliée à un harnais. Le wingfoil demande moins de mise en place ; le kitesurf donne plus de traction.",
      },
      {
        question: "Quand faire du wingfoil en Martinique ?",
        reponse:
          "À Pointe Faula, le vent souffle régulièrement entre 12 et 20 nœuds, avec une saison forte de novembre à mai portée par les alizés. L'école enseigne toute l'année, et le foil tracté derrière bateau permet de progresser quand le vent manque.",
      },
      {
        question: "Peut-on réserver un cours de wingfoil seul ?",
        reponse:
          "Oui. Le cours de wingfoil de 2 heures accueille deux élèves au maximum, et les places sont ouvertes à tous : pas besoin de venir à deux. Seul le cours trio de 3 heures est réservé à un groupe déjà constitué de trois personnes.",
      },
      {
        question: "Par quoi commencer en wingfoil ?",
        reponse:
          "L'initiation de 1 h 30 sur paddle permet d'apprendre à manier l'aile de wing avant de passer sur le foil. Le foil tracté derrière bateau, de son côté, fait travailler l'équilibre sur le foil sans avoir à gérer l'aile.",
      },
    ],
  },
  {
    slug: "kitefoil-martinique",
    discipline: "Kitefoil",
    service: "Cours de kitefoil",
    titre: "Cours de kitefoil en Martinique, Pointe Faula",
    description:
      "Cours de kitefoil au Vauclin, à Pointe Faula : cours solo ou duo de 2 h, foil tracté derrière bateau, eau plate, bateau de sécurité et matériel fourni.",
    h1: "Cours de kitefoil en Martinique",
    surtitre: "Pointe Faula — Le Vauclin",
    accroche:
      "Voler au-dessus de l'eau avec une aile de kite : le kitefoil se travaille en cours solo ou duo, sur l'eau plate du lagon.",
    image: "/shop/entry-materiel.jpg",
    alt: "Moniteur et élève près du bateau de sécurité, une aile posée sur l'eau",
    sections: [
      {
        titre: "Le kitefoil, en quelques mots",
        paragraphes: [
          "Le kitefoil associe une aile de kite à une planche équipée d'un foil. Une fois en vitesse, la planche s'élève au-dessus de l'eau : on navigue avec moins de vent, dans un silence et une fluidité qu'aucune autre planche ne donne.",
          "La discipline s'adresse en général aux kitesurfeurs qui savent déjà piloter leur aile : tout l'enjeu est d'apprendre l'équilibre sur le foil.",
        ],
      },
      {
        titre: "Les formules",
        paragraphes: [
          "Le cours solo de 2 heures donne un encadrement exclusif. Le cours duo, également de 2 heures, se fait à deux élèves. " +
            ENCADREMENT,
          "Le foil tracté derrière bateau permet de se concentrer uniquement sur l'équilibre et le pilotage du foil, sans gérer l'aile, et de progresser même quand le vent manque.",
        ],
      },
      {
        titre: "Pourquoi Pointe Faula",
        paragraphes: [
          "L'eau plate du lagon, protégé par la barrière de corail, et le vent régulier de 12 à 20 nœuds offrent des conditions stables pour découvrir le vol. L'eau est chaude toute l'année, et les zones de navigation sont balisées par arrêté préfectoral.",
        ],
      },
    ],
    questions: [
      {
        question: "Faut-il savoir faire du kitesurf pour le kitefoil ?",
        reponse:
          "Le kitefoil demande de savoir piloter une aile de kite : c'est en général la suite logique du kitesurf. Pour travailler l'équilibre sur le foil sans gérer l'aile, l'école propose aussi le foil tracté derrière bateau.",
      },
    ],
  },
  {
    slug: "spot-pointe-faula",
    titre: "Spot de kitesurf de Pointe Faula, Le Vauclin",
    description:
      "Le spot de Pointe Faula au Vauclin : hauts fonds de Massy Massy, eau plate derrière la barrière de corail, alizés de 12 à 20 nœuds, saison forte de novembre à mai.",
    h1: "Le spot de Pointe Faula",
    surtitre: "Le Vauclin — Martinique",
    accroche:
      "Un lagon d'eau plate sur la côte atlantique de la Martinique, l'un des spots d'apprentissage les plus réputés de l'île.",
    image: "/hero_ecole.jpg",
    alt: "Cours de kitesurf sur le spot de Pointe Faula",
    sections: [
      {
        titre: "Où se trouve le spot",
        paragraphes: [
          "La plage de Pointe Faula se trouve au Vauclin (97280), sur la côte atlantique de la Martinique. L'école Airfly et son surf shop sont installés sur la plage. On navigue sur les hauts fonds de Massy Massy, au large.",
        ],
      },
      {
        titre: "L'eau et le fond",
        paragraphes: [
          "La barrière de corail au large casse la houle : l'eau du lagon est plate, sans vague. Le banc de sable permet d'avoir pied sur une grande partie de la zone école, ce qui fait de Pointe Faula un spot d'apprentissage reconnu.",
          "L'eau est chaude toute l'année : on navigue en short et lycra, sans combinaison néoprène.",
        ],
      },
      {
        titre: "Le vent et la saison",
        paragraphes: [
          "Le vent souffle régulièrement entre 12 et 20 nœuds. La saison forte va de novembre à mai, portée par les alizés. L'école enseigne toute l'année, et les séances tractées derrière bateau permettent de progresser même quand le vent manque.",
        ],
      },
      {
        titre: "Sécurité",
        paragraphes: [
          "Les zones de navigation sont balisées par arrêté préfectoral. Un bateau de sécurité accompagne chaque session de l'école.",
        ],
      },
    ],
    questions: [],
  },
  // Guide de l'ile. Spots, niveaux et dangers : uniquement ce que plusieurs
  // guides publies recoupent (releve du 14/12/2026). Ce qui est contradictoire
  // ou a source unique n'y figure pas. A faire relire par l'ecole.
  {
    slug: "guide-kitesurf-martinique",
    titre: "Spots de kitesurf en Martinique : le guide",
    description:
      "Où faire du kitesurf en Martinique ? Les spots de l'île, du lagon de Pointe Faula aux vagues de Grand'Rivière : niveau demandé, dangers, saison et vent.",
    h1: "Kitesurf en Martinique, le guide des spots",
    surtitre: "Spots, saison, niveaux",
    accroche:
      "Lagon d'eau plate, vagues du large ou baie ventée : où naviguer en Martinique selon votre niveau, et à quelle période venir.",
    image: "/hero_materiel.jpg",
    alt: "Saut en kitesurf devant une plage bordée de cocotiers",
    sections: [
      {
        titre: "Où faire du kitesurf en Martinique",
        paragraphes: [
          "La plupart des spots se trouvent sur la côte atlantique et dans le sud de l'île, exposés aux alizés. Pour débuter, le choix le plus simple est Pointe Faula, au Vauclin : un lagon peu profond et sans vague. Cap Chevalier convient aux riders intermédiaires. Anse Trabaud, Le Diamant et Grand'Rivière sont réservés aux pratiquants confirmés.",
        ],
      },
      {
        titre: "Pointe Faula, Le Vauclin : tous niveaux",
        paragraphes: [
          "C'est le spot le plus connu de l'île, et celui où Airfly enseigne. La barrière de corail arrête la houle, l'eau est plate et l'on a pied sur une grande partie de la zone école. Plusieurs écoles y sont installées, et les zones de navigation sont balisées.",
          "Les débutants y apprennent sans vague ; les autres disposent d'un long lagon pour naviguer et travailler leurs figures.",
        ],
        liens: [{ href: "/spot-pointe-faula", label: "Le spot de Pointe Faula en détail" }],
      },
      {
        titre: "Cap Chevalier et Anse Michel, Sainte-Anne : intermédiaire",
        paragraphes: [
          "Au sud-est, l'Anse Michel est un spot très venté, bordé par un récif de corail. Les hauts-fonds demandent de l'attention, surtout avec un foil. Il vaut mieux savoir remonter au vent et maîtriser sa trajectoire avant d'y aller.",
        ],
      },
      {
        titre: "Anse Trabaud, Sainte-Anne : confirmé, vagues",
        paragraphes: [
          "Sans barrière de corail, l'anse reçoit la houle : c'est un spot de vagues et de sauts, réputé plus venté le matin. Le départ est difficile et le courant pousse vers les falaises. Il est réservé aux kitesurfeurs expérimentés, jamais seuls.",
        ],
      },
      {
        titre: "Pointe du Bout, Les Trois-Îlets : la baie de Fort-de-France",
        paragraphes: [
          "Le vent accélère dans la baie de Fort-de-France, ce qui permet de naviguer sur un vaste plan d'eau. La mise à l'eau depuis le ponton est technique, et beaucoup de riders se font déposer en bateau sur un haut-fond. Les avis divergent sur le niveau demandé : renseignez-vous sur place avant d'y aller.",
        ],
      },
      {
        titre: "Le Diamant et Grand'Rivière : experts",
        paragraphes: [
          "Au Diamant, les vagues et un courant puissant réservent le spot aux très bons riders. À Grand'Rivière, à la pointe nord, le vent se renforce entre la Martinique et la Dominique, la mer est souvent dure et la mise à l'eau délicate.",
        ],
      },
      {
        titre: "Quand venir : la saison et le vent",
        paragraphes: [
          "La période la plus favorable va de décembre à juin, avec les alizés. À Pointe Faula, le vent souffle régulièrement entre 12 et 20 nœuds et la saison forte commence dès novembre. En été et au début de l'automne, il est moins régulier.",
          "L'eau reste entre 25 et 30 °C toute l'année : un short et un lycra suffisent, sans combinaison.",
        ],
      },
      {
        titre: "Apprendre ou louer sur place",
        paragraphes: [
          "Pour une première fois, mieux vaut un cours sur un spot peu profond, avec un moniteur et un bateau de sécurité. Les pratiquants autonomes peuvent louer leur matériel sur le spot plutôt que de voyager avec.",
          "Avant de naviguer seul, vérifiez que votre assurance en responsabilité civile couvre le kitesurf, et demandez aux écoles locales les zones autorisées et les conditions du jour.",
        ],
        liens: [
          { href: "/kitesurf-martinique", label: "Cours de kitesurf en Martinique" },
          { href: "/wingfoil-martinique", label: "Cours de wingfoil en Martinique" },
          { href: "/location-kitesurf-wingfoil-martinique", label: "Location de matériel à Pointe Faula" },
        ],
      },
    ],
    questions: [
      {
        question: "Quel est le meilleur spot de kitesurf en Martinique pour débuter ?",
        reponse:
          "Pointe Faula, au Vauclin. La barrière de corail y casse la houle, l'eau est plate et l'on a pied sur une grande partie de la zone école. C'est aussi là que sont installées plusieurs écoles de kitesurf, dont Airfly.",
      },
      {
        question: "Quel est le meilleur mois pour faire du kitesurf en Martinique ?",
        reponse:
          "La saison la plus favorable s'étend de décembre à juin, portée par les alizés. À Pointe Faula, la saison forte va de novembre à mai, avec un vent régulier de 12 à 20 nœuds.",
      },
      {
        question: "Faut-il une combinaison pour le kitesurf en Martinique ?",
        reponse:
          "Non. L'eau reste entre 25 et 30 °C toute l'année : on navigue en short et lycra, sans combinaison néoprène.",
      },
    ],
  },
];

export const pageGlisse = (slug: string) => pagesGlisse.find((p) => p.slug === slug);
