// Tout le contenu du portfolio est ici, en français (fr) et en anglais (en).
// All the portfolio content lives here, in French (fr) and English (en).

const base = import.meta.env.BASE_URL

export const profile = {
  name: 'Victor',
  email: 'victor.anclin@epitech.eu',
  photo: `${base}assets/photo-pro.jpg`,
  cv: `${base}assets/CV-VAZ-Epitech.pdf`,
  portal: `${base}assets/portal.jpg`,
}

// Adresse de chaque page dans chaque langue
export const paths = {
  fr: { home: '/fr', projects: '/fr/projets', journey: '/fr/parcours', experiences: '/fr/experiences', contact: '/fr/contact' },
  en: { home: '/en', projects: '/en/projects', journey: '/en/journey', experiences: '/en/experience', contact: '/en/contact' },
}

export const content = {
  // ───────────── Version française · thème Zalem ─────────────
  fr: {
    theme: 'zalem',
    brandTag: '// Zalem',
    pages: { home: 'Accueil', projects: 'Projets', journey: 'Parcours', experiences: 'Expériences', contact: 'Contact' },
    switchLabel: 'English',
    switchTitle: 'Voir la version anglaise',
    portal: 'Retour au portail',
    menu: 'Menu',
    close: 'Fermer',
    footer: 'assemblé à la main, pièce par pièce.',

    home: {
      eyebrow: 'Fragment récupéré · 2026-2027',
      // Phrase d'accroche : la partie du milieu est mise en valeur
      title: ['L’intelligence sans capacité d’action est impuissante,', 'la force sans intelligence', 'est dangereuse.'],
      intro: "Pendant plus de 10 années en restauration, j'ai travaillé à de nombreux postes et dans différents établissements, en France et à l'étranger. Cette expérience, qui suppose un fort engagement physique et mental, m'a amené à développer mon adaptabilité, ma créativité et mon autonomie.",
      cta: 'Fouiller mes projets',
      contact: 'Me contacter',
      next: 'Où creuser ensuite ?',
      caption: 'Victor, en état de marche',
      notes: {
        projects: (n) => `${n} trouvailles à fouiller`,
        journey: () => 'Les pièces que j’ai assemblées',
        experiences: (n) => `${n} chantiers hors programme`,
        contact: () => 'Signal ouvert, réponds-moi',
      },
    },
    projectsPage: {
      eyebrow: 'Étape 01 · Trouvailles',
      title: 'Projets réalisés',
      intro: 'Chaque projet est une pièce que j’ai récupérée, réparée et fait tourner.',
      kicker: 'Pièce n°',
      context: 'Contexte',
      objective: 'Objectif',
      skills: 'Compétences',
      reflection: 'Mon retour',
      code: 'Code source',
      demo: 'Démo',
      codeMissing: 'Lien du code à ajouter',
      demoMissing: 'Lien de démo à ajouter',
    },
    journeyPage: {
      eyebrow: 'Étape 02 · Évolution des compétences',
      title: 'Mon parcours cette année',
      next: 'Prochaine étape',
    },
    experiencesPage: {
      eyebrow: 'Étape 03 · Activités hors programme',
      title: 'Autres expériences',
      intro: 'Le code n’est pas le seul atelier : ces expériences m’ont appris à organiser, à m’adapter et à travailler avec les autres.',
    },
    contactPage: {
      eyebrow: 'Étape 04 · Canal de contact',
      title: 'Entrer en communication',
      intro: 'Une question, un projet, un stage ? Envoie un signal, je réponds.',
      emailLabel: 'E-mail',
      cv: 'Télécharger mon CV (PDF)',
      formEmail: 'Ton adresse e-mail',
      formMessage: 'Message',
      submit: 'Préparer un e-mail',
      subject: 'Message depuis mon portfolio',
      bodyPrefix: 'Mon adresse : ',
    },

    projects: [
      {
        title: "Eclat d'art",
        context: "Projet full stack de fin d'étude",
        objective: "Créer un full-stack validant les aquis de la formation",
        skills: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Symphony', 'Travail en équipe', 'Autonomie', 'Réssilience'],
        reflection: "Cela m'a permit de découvir et partager avec des collaborateurs éxceptionnels mais aussi de surmonter des challenges qui, quelques mois plus tot, me paraissaient hors de porter. Et tout ça grâce à la force de l'amitier",
        code: 'https://github.com/WildCodeSchool/2023-09-PHP-LYON-P3-eclat-d-art',
        demo: '',
      },
      {
        title: 'BS Folio Race — édition speedrun',
        context: "Version jouable hors ligne, pour Linux et Windows, de la course du portfolio 2025 de Bruno Simon (projet open source sous licence MIT).",
        objective: "Rendre le jeu entièrement déterministe pour y intégrer un éditeur TAS (speedrun assisté par outil) qui permet de construire une course image par image, et créer une nouvelle épreuve : le Grand tour, avec 20 portes sur l'île.",
        skills: ['JavaScript', 'Python', 'Tests de déterminisme', 'Lecture de code existant'],
        reflection: "Travailler sur le code d'un autre développeur m'a appris à comprendre un projet existant avant de le modifier. Le plus difficile a été le déterminisme : temps virtuel, hasard à graine fixe et moteur physique déterministe, pour que les mêmes entrées donnent toujours exactement la même course, sur Windows comme sur Linux.",
        code: 'https://github.com/victorzanotelli/BSRace-remake-for-speedRun',
        demo: '',
      },
      {
        title: 'Rabbit Hell Survivor',
        context: "Jeu d'équipe développé avec le studio 15yearsbetween : un survivor-like en pixel art où une carotte et ses prédateurs apprivoisés affrontent des hordes de lapins sanguinaires.",
        objective: "Créer un jeu complet et jouable : 11 compagnons répartis en 4 éléments qui évoluent et fusionnent, 7 types de lapins dont 3 boss, une carte de 8192 × 8192 px, et un environnement de développement identique pour toute l'équipe, sous Windows comme sous Linux.",
        skills: ['Java 21', 'libGDX', 'Gradle', 'Docker', 'Git', 'Travail en équipe', 'Game design'],
        reflection: "Développer un jeu à plusieurs m'a appris à organiser le code et les outils pour que chacun puisse travailler sur la même base. Mettre en place un conteneur Docker commun a demandé du temps au départ, mais il a évité les problèmes du type « ça marche sur ma machine ».",
        code: 'https://github.com/15yearsbetween/RabbitsHellSurvivor',
        demo: '',
      },
    ],

    // Le texte peut contenir des balises <strong>
    journey: [
      "Depuis ma rentrée à Epitech, je découvre de nombreux langages et technologies. Conscient qu'il faut du temps pour maîtriser ne serait-ce qu'un de ces domaines, je cherche toujours à en apprendre et à en tester de nouveaux. La diversité des compétences apporte une meilleure vision d'ensemble et une plus grande ouverture d'esprit sur différents projets.",
    ],
    journeyNext: "À côté de mes études, je commence à travailler sur un projet qui me tient à cœur : développer des assistants virtuels ultraspécialisés, entraînés sur des données open source. Le but est de créer des « IA » utilisées pour des tâches précises, qui tournent en local afin de limiter au maximum l'impact environnemental ainsi que le partage et la circulation des données.",

    experiences: [
      {
        date: '20–22 nov. 2026',
        place: 'Hackathon',
        title: 'Bioecocamp',
        detail: 'Hackathon de trois jours sur le thème de la valorisation de la biomasse.',
      },
      {
        date: '2024',
        place: 'Association',
        title: 'Atipik',
        detail: "Organisation d'évènement musicaux comprennant choix du line-up, acheminement des artistes, mise en place de des postes de ventes et services en temps réels",
      },
      {
        date: '2021',
        place: 'Mama Shelter',
        title: 'Bar rooftop au Mama Shelter de Lyon',
        detail: 'Mise en place du poste de vente : carte, équipement, matière première et personnel',
      },
    ],
  },

  // ───────────── English version · Brave New World theme ─────────────
  en: {
    theme: 'brave',
    brandTag: 'Personal file',
    pages: { home: 'Home', projects: 'Projects', journey: 'Journey', experiences: 'Experience', contact: 'Contact' },
    switchLabel: 'Français',
    switchTitle: 'See the French version',
    portal: 'Back to the portal',
    menu: 'Menu',
    close: 'Close',
    footer: 'everything in its place.',

    home: {
      eyebrow: 'Personal file · 2026–2027',
      title: ['Intelligence without the power to act is helpless;', 'strength without intelligence', 'is dangerous.'],
      intro: 'Over more than 10 years in the restaurant industry, I held many positions in different establishments, in France and abroad. This experience, which demands strong physical and mental commitment, helped me develop my adaptability, creativity and autonomy.',
      cta: 'View my projects',
      contact: 'Get in touch',
      next: 'Where to next?',
      caption: 'Victor',
      notes: {
        projects: (n) => `${n} projects, carefully filed`,
        journey: () => 'What I learned this year',
        experiences: (n) => `${n} experiences beyond the curriculum`,
        contact: () => 'One clear channel',
      },
    },
    projectsPage: {
      eyebrow: 'Section 01 · Completed work',
      title: 'Projects',
      intro: 'Each project, documented in the same way: where it started, what it aimed for, and what it taught me.',
      kicker: 'Unit ',
      context: 'Context',
      objective: 'Goal',
      skills: 'Skills',
      reflection: 'What I learned',
      code: 'Source code',
      demo: 'Demo',
      codeMissing: 'Code link coming soon',
      demoMissing: 'Demo link coming soon',
    },
    journeyPage: {
      eyebrow: 'Section 02 · Skills progress',
      title: 'My journey this year',
      next: 'Next objective',
    },
    experiencesPage: {
      eyebrow: 'Section 03 · Beyond the curriculum',
      title: 'Other experience',
      intro: 'Code is not the only place to learn. These experiences taught me to organize, adapt and work with others.',
    },
    contactPage: {
      eyebrow: 'Section 04 · Contact',
      title: 'Get in touch',
      intro: 'A question, a project, an internship? Send me a message and I will reply.',
      emailLabel: 'Email',
      cv: 'Download my CV (PDF)',
      formEmail: 'Your email address',
      formMessage: 'Message',
      submit: 'Write an email',
      subject: 'Message from my portfolio',
      bodyPrefix: 'My address: ',
    },

    projects: [
      {
        title: "Eclat d'art",
        context: 'Full-stack final project of my training',
        objective: 'Build a full-stack application that proves the skills learned during the course',
        skills: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Symfony', 'Teamwork', 'Autonomy', 'Resilience'],
        reflection: 'It let me discover new things and share them with exceptional teammates, and overcome challenges that, a few months earlier, seemed out of reach. All thanks to the power of friendship.',
        code: 'https://github.com/WildCodeSchool/2023-09-PHP-LYON-P3-eclat-d-art',
        demo: '',
      },
      {
        title: 'BS Folio Race — speedrun edition',
        context: "An offline, playable version for Linux and Windows of the race from Bruno Simon's 2025 portfolio (an open-source project under the MIT license).",
        objective: 'Make the game fully deterministic in order to add a TAS (tool-assisted speedrun) editor for building a race frame by frame, and create a new event: the Grand Tour, with 20 gates across the island.',
        skills: ['JavaScript', 'Python', 'Determinism testing', 'Working with existing code'],
        reflection: "Working on another developer's code taught me to understand an existing project before changing it. The hardest part was determinism: virtual time, seeded randomness and a deterministic physics engine, so that the same inputs always give exactly the same race, on Windows as well as on Linux.",
        code: 'https://github.com/victorzanotelli/BSRace-remake-for-speedRun',
        demo: '',
      },
      {
        title: 'Rabbit Hell Survivor',
        context: 'A team game made with the 15yearsbetween studio: a pixel-art survivor-like in which a carrot and its tamed predators fight off hordes of bloodthirsty rabbits.',
        objective: 'Build a complete, playable game: 11 companions across 4 elements that evolve and fuse, 7 kinds of rabbits including 3 bosses, an 8192 × 8192 px map, and an identical development environment for the whole team, on Windows and Linux alike.',
        skills: ['Java 21', 'libGDX', 'Gradle', 'Docker', 'Git', 'Teamwork', 'Game design'],
        reflection: 'Making a game as a team taught me to organize the code and the tools so that everyone can work on the same base. Setting up a shared Docker container took time at first, but it avoided “it works on my machine” problems.',
        code: 'https://github.com/15yearsbetween/RabbitsHellSurvivor',
        demo: '',
      },
    ],

    journey: [
      'Since starting at Epitech, I have been discovering many languages and technologies. I know it takes time to master even one of these fields, so I am always looking to learn and try new ones. A diverse set of skills gives a better overall view and a more open mind when approaching different projects.',
    ],
    journeyNext: 'Alongside my studies, I am starting to work on a project close to my heart: building highly specialized virtual assistants trained on open-source data. The goal is to create “AIs” for specific tasks that run locally, to keep their environmental impact, and the sharing and circulation of data, as low as possible.',

    experiences: [
      {
        date: 'Nov 20–22, 2026',
        place: 'Hackathon',
        title: 'Bioecocamp',
        detail: 'A three-day hackathon on biomass valorization: finding new ways to turn biomass into useful resources.',
      },
      {
        date: '2024',
        place: 'Non-profit',
        title: 'Atipik',
        detail: 'Organizing music events: choosing the line-up, bringing the artists to the venue, and setting up the sales points and live service.',
      },
      {
        date: '2021',
        place: 'Mama Shelter',
        title: 'Rooftop bar at Mama Shelter Lyon',
        detail: 'Set up the sales point: menu, equipment, supplies and staff.',
      },
    ],
  },
}
