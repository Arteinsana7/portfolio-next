export type Category = "identite" | "ux-ui" | "developpement";

export const categoryLabels: Record<Category, string> = {
  identite: "Identité",
  "ux-ui": "Design UX/UI",
  developpement: "Développement",
};

// Flat intro color of the detail page, one per category
export const categoryColors: Record<Category, string> = {
  identite: "#E8FF59",
  "ux-ui": "#B8F0A8",
  developpement: "#8EC9FF",
};

export type Project = {
  id: number;
  slug: string;
  title: string;
  des: string; // résumé court
  body?: string; // description complète (sinon on affiche `des`)
  img?: string;
  video?: string;
  iconLists: string[];
  link?: string; // lien externe, affiché sur la page projet
  year?: number;
  context?: string; //  école, agence, freelance...
  categories: Category[];
  imgMobile?: string; // portrait version, used below 768px
  videoMobile?: string; // portrait video, used below 768px
};

export const projects: Project[] = [
  {
    id: 1,
    slug: "betc-website",
    title: "BETC Website",
    des: "Refonte du site de l'agence publicitaire BETC",
    // TODO: /betc.png does not exist in public/ yet (poster image of the video)
    img: "/betc.png",
    video: "/Betc_intro-web.mp4",
    iconLists: ["/next.svg", "/tailwind.svg", "/anime-js.png", "/storybook-icon.png"],
    link: "https://www.betc.com/fr",
    categories: ["developpement"],
     year: 2025, // TODO: the real year
    context: "TODO: school, agency, freelance...",
    body: "TODO: longer description of the project.\n\nA blank line makes a new paragraph.",
    // year: , context:
  },
  {
    id: 2,
    slug: "appear",
    title: "Appear",
    des: "Design d'interface UI - Design System",
    img: "/appear-design.png",
    iconLists: ["/figma.svg"],
    link: "https://www.figma.com/design/il0CFFxBenj0oDFi8L9ZmL/Design-d-interface-ecv?node-id=52-1175&t=BdZestxBdHU7spLh-1",
    categories: ["ux-ui"],
  },
  {
    id: 3,
    slug: "la-synthese",
    title: "La synthèse",
    des: "Blog sur les Synths Modulaires. Architecture MERN",
    video: "/synthese-web.mp4",
    iconLists: ["/dock.svg", "/expressjs-icon_w.png", "/typescript-.svg", "/re.svg"],
    link: "https://github.com/Arteinsana7/la-synthese/tree/frontend",
    categories: ["developpement"],
  },
  {
    id: 4,
    slug: "louis-donders",
    title: "Louis Donders",
    des: "Site web pour l'artiste peintre et illustrateur néerlandais",
    video: "/donders-web.mp4",
    iconLists: ["/re.svg", "/contentful.png"],
    link: "https://louisdonders.com",
    categories: ["developpement"],
  },
  {
    id: 5,
    slug: "youtube-clone",
    title: "YouTube Clone",
    des: "Plateforme de streaming. Appel API avec RapidAPI",
    img: "/YouTubeClone.png",
    iconLists: ["/re.svg", "/rapidapi-icon.svg", "/material-ui-1.svg"],
    link: "https://youtubeclone55.netlify.app",
    categories: ["developpement"],
  },
  {
    id: 6,
    slug: "orka-tax",
    title: "Orka.tax",
    des: "Study case : proposition d'un nouveau user flow pour l'application Orka.tax",
    img: "/Orka.png",
    iconLists: ["/figma.svg"],
    link: "https://www.figma.com/design/HlbDcM2eurxoTsYNoZmVjb/Orka-User-Flow?node-id=0-1&t=e9B9TeP8vapFhsQ1-1",
    categories: ["ux-ui"],
  },
  {
    id: 7,
    slug: "internal-project",
    title: "Internal project",
    des: "Loader interactif (vidéo disponible uniquement)",
    video: "/Internal_Projet_betc-web.mp4",
    iconLists: ["/re.svg"],
    categories: ["developpement"],
  },
  {
    id: 8,
    slug: "the-daily-space",
    title: "The Daily Space",
    des: "Site web sur l'actualité de l'espace. Appel API de la NASA",
    img: "/Daily_space.png",
    iconLists: ["/file-type-js-official.svg", "/html5.svg", "/file-type-css.svg"],
    link: "https://arteinsana7.github.io/Dataviz/",
    categories: ["developpement"],
  },
  {
    id: 9,
    slug: "d-reader",
    title: "D-reader",
    des: "Extension navigateur pour Chrome. Modification de la typographie dans le navigateur",
    img: "/D-reader.png",
    iconLists: ["/file-type-js-official.svg", "/html5.svg", "/file-type-css.svg"],
    link: "https://github.com/Arteinsana7/D-Reader/tree/Eliana",
    categories: ["developpement"],
  },
  {
    id: 10,
    slug: "onmeuble",
    title: "OnMeuble",
    des: "Site e-commerce : création d'une API REST",
    img: "/OnMeuble.png",
    iconLists: ["/re.svg", "/expressjs-icon_w.png", "/node-js.svg", "/supabase-logo-icon.svg"],
    link: "https://github.com/adatechschool/onmeuble",
    categories: ["developpement"],
  },
  {
    id: 11,
    slug: "loop",
    title: "Loop",
    des: "Progressive Web App pour parcours culturel urbain. Slow Tourism.",
    video: "/Loop_final-web.mp4",
    iconLists: ["/dock.svg", "/expressjs-icon_w.png", "/typescript-.svg", "/re.svg"],
    link: "https://github.com/adatechschool/loop-app",
    categories: ["developpement"],
  },
  {
    id: 12,
    slug: "mea-pulpa",
    title: "Mea Pulpa",
    des: "Logo et identité visuelle pour une agente commerciale de vins naturels",
    img: "/Mea-Pulpa.jpg",
    iconLists: [],
    categories: ["identite"],
  },
  {
    id: 13,
    slug: "atelier-meemosa",
    title: "Atelier Meemosa",
    des: "Création d'une identité pour une créatrice de bijoux",
    img: "/Meemosa.jpg",
    iconLists: [],
    link: "https://cargocollective.com/Arteinsana",
    categories: ["identite"],
  },
  {
    id: 14,
    slug: "hazy",
    title: "Hazy",
    des: "Création d'une identité visuelle pour une cave à bière artisanale",
    img: "/hazy-2.jpg",
    iconLists: [],
    categories: ["identite"],
  },
];