
export const navItems = [
    { name: "About", link: "/a-propos" },
    { name: "Projets", link: "#projects" },
    // "as const": the type of the bar only accepts "left" or "right", not any string
    { name: "Contact", link: "#contact", side: "right" as const },
  ];
  
  export const gridItems = [
    {
      id: 1,
      title: "Curieuse, Créative \net Persévérante",
      // description: "et persévérance",
      className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
      imgClassName: "w-full h-full",
      titleClassName: "justify-end ",
      video: "/corail-2-web.mp4",
      // link : "https://cargocollective.com/Arteinsana",
      spareImg: "",
    },
    {
      id: 2,
      title: "Ouverte à l'international",
      description: "Je suis Polyglotte",
      className: "lg:col-span-2 md:col-span-3 md:row-span-2",
      imgClassName: "",
      titleClassName: "justify-start",
      img: "",
      spareImg: "",
    },
    {
      id: 3,
      title: "Mes Stacks",
      description: "En apprentissage Continu",
      className: "lg:col-span-2 md:col-span-3 md:row-span-2",
      imgClassName: "",
      titleClassName: "justify-center",
      img: "",
      spareImg: "Background.png",
    },
    {
      id: 4,
      title: "Riche d'expériences",
      description: "en Communication & Marketing",
      className: "lg:col-span-2 md:col-span-3 md:row-span-1",
     imgClassName: "translate-x-4 -translate-y-2",
      titleClassName: "justify-start",
      img: "/grid.svg",
     
      spareImg: "/b4.svg",
    },
  
    {
      id: 5,
      title: "Formée chez\nAda Tech School",
      description: "École Inclusive & Apprentissage par Projets",
      className: "md:col-span-3 md:row-span-2",
      imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
      titleClassName: "justify-center md:justify-start lg:justify-center",
      img: "/image_Ada_purple.png",
      spareImg: "/grid.svg",
    },
    {
      id: 6,
      title: "Contactez-Moi",
      className: "lg:col-span-2 md:col-span-3 md:row-span-1",
      imgClassName: "",
      titleClassName: "justify-center md:max-w-full max-w-60 text-center",
      img: "",
      spareImg: "",
    },
  ];
  
//   export const projects = [
//     {
//       id: 1,
//       title: "BETC Website",
//       des: "Refonte du site de l'agence publicitaire BETC ",
//       img: "/betc.png",
//       video: "/Betc_intro-web.mp4",
//       iconLists: ["/next.svg" ,"/tailwind.svg","/anime-js.png", "/storybook-icon.png" ],
//       link: "https://www.betc.com/fr",
//     },
//      {
//       id: 2,
//       title: "Appear",
//       des: "Design d'interface UI - Design System",
//       img: "/appear-design.png",
//       iconLists: ["/figma.svg"],
//       link: "https://www.figma.com/design/il0CFFxBenj0oDFi8L9ZmL/Design-d-interface-ecv?node-id=52-1175&t=BdZestxBdHU7spLh-1",
//     },
//     {
//       id: 3,
//       title: "La synthèse",
//       des: "Blog sur les Synths Modulaires. Architecture MERN",
//       video: "/synthese-web.mp4",
//       iconLists: ["/dock.svg","/expressjs-icon_w.png","/typescript-.svg","/re.svg"],
//       link: "https://github.com/Arteinsana7/la-synthese/tree/frontend",
//     },
//     {
//       id: 4,
//       title: "Louis Donders",
//       des: "Site web pour l'artiste peintre et illustrateur néerlandais",
//       video: "/donders-web.mp4",
//       iconLists: ["/re.svg", "/contentful.png" ],
//       link: "https://louisdonders.com",
//     },
     
//     {
//       id: 5,
//       title: "YouTube Clone",
//       des: "Plateforme de streaming. Appel API avec RapidAPI",
//       img: "/YouTubeClone.png",
//       iconLists: ["/re.svg","rapidapi-icon.svg", "material-ui-1.svg" ],
//       link: "https://youtubeclone55.netlify.app",
//     },
  
   
//     {
//       id: 6,
//       title: "Orka.tax ",
//       des: "StudyCase : proposition d'un nouveau user flow pour l'application Orka.tax",
//       img: "/Orka.png",
//       iconLists: ["/figma.svg"],
//       link: "https://www.figma.com/design/HlbDcM2eurxoTsYNoZmVjb/Orka-User-Flow?node-id=0-1&t=e9B9TeP8vapFhsQ1-1",
//     },
//        {
//       id: 7,
//       title: "internal project ",
//       des: "Loader interactif (Vidéo disponible uniquement)",
//       // img: "/Internal_Projet.mov",
//       video: "/Internal_Projet_betc-web.mp4",
//       // mobile: true,
//       iconLists: ["/re.svg"],
//       // link: "https://github.com/adatechschool/onmeuble",
//     },
   
//      {
//       id: 8,
//       title: "The Daily Space",
//       des: "Site web sur l'actualité de l'espace. Appel API de la NASA",
//       img: "/Daily_space.png",
//       iconLists: ["/file-type-js-official.svg","/html5.svg","/file-type-css.svg"],
//       link: "https://arteinsana7.github.io/Dataviz/",
//     },
//      {
//       id: 9,
//       title: "D-reader",
//       des: "Extension Navigateur pour Chrome. Modification de Typo dans le navigateur",
//       img: "/D-reader.png",
//       iconLists: ["/file-type-js-official.svg","/html5.svg","/file-type-css.svg"],
//       link: "https://github.com/Arteinsana7/D-Reader/tree/Eliana",
//     },
//     {
//       id: 10,
//       title: "OnMeuble",
//       des: "Site e-commerce : Création d'une API REST",
//       img: "/OnMeuble.png",
//       iconLists: ["/re.svg", "/expressjs-icon_w.png","/node-js.svg","/supabase-logo-icon.svg"],
//       link: "https://github.com/adatechschool/onmeuble",
//     },
//    {
//       id: 11,
//       title: "Loop",
//       des: "Progressive Web App pour parcours culturel urbain. Slow Tourism.",
//       video: "/Loop_final-web.mp4",
//       iconLists: ["/dock.svg","/expressjs-icon_w.png","/typescript-.svg","/re.svg"],
//       link: "https://github.com/adatechschool/loop-app",
//     },

  
//   ];


//   export const graphicProjects = [
//   {
//     id: 1,
//     title: "Mea Pulpa",
//     des: "Logo et identité visuelle pour une agente commerciale de vins naturels",
//     img: "/Mea-Pulpa.jpg", 
//     iconLists: [], 
//     // link: "",
//   },
//   {
//     id: 2,
//     title: "Atelier Meemosa",
//     des: "Création d'une identité pour une créatrice de bijoux",
//     img: "/Meemosa.jpg", 
//     iconLists: [], 
//     link: "https://cargocollective.com/Arteinsana",
//   },
//   {
//     id: 3,
//     title: "Hazy",
//     des: "Création d'une identité visuelle pour une cave à bière artisanale",
//     img: "/hazy-2.jpg", 
//     iconLists: [], 
//     // link: "",
//   },
 
// ];
  
  
  
  export const workExperience = [
    {
      id: 1,
      title: "Développeuse Full Stack / Créative",
      desc: "Création de sites web et applications mobiles. Intégrations, animations, interactions, Design Systems, middleware, SEO/GEO & accessibilité",
      className: "md:col-span-2",
      thumbnail: "/icons_comm_violet.png",
    },
    {
      id: 2,
      title: "Chargée de Communication Digitale & Événementielle",
      desc: "Gestion de projet pour la mise en avant des produits à travers l'événementiel, les réseaux sociaux et les newsletters",
      className: "md:col-span-2",
      thumbnail: "/icons_comm_violet.png",
    },
    {
      id: 3,
      title: "Responsable de Ventes et Marketing Digital",
      desc: "Vendeuse de produits Spécialisés. Analyse de données de vente, stratégies & campagnes en ligne",
      className: "md:col-span-2", 
      thumbnail: "/icons-LOOP_V.png",
    },
    {
      id:4,
      title: "Assistante à la Réalisation et production de Films",
      desc: "Logistique, organisation et planning d'un tournage. Régie, management et gestion d'imprévus",
      className: "md:col-span-2", 
      thumbnail: "/icons_orga_violet.png",
    },
    {
      id: 5,
      title: "Graphiste Freelance",
      desc: "Conception - Maquettes - Direction artistique. Études de marché, tendances et positionnement",
      className: "md:col-span-2",
      thumbnail: "/icons_idee_violet.png",
    },
  ];
 

  
  export const socialMedia = [
    {
      id: 1,
      img: "/git.svg",
      url: "https://github.com/Arteinsana7?tab=repositories"
    },
    {
      id: 2,
      img: "/link.svg",
      url:"https://www.linkedin.com/in/eliana-yepez/"
    },
  ];