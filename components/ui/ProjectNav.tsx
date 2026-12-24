// import GlassLink from "./GlassLink";

// // Floating nav for the project pages: a full-width glass band at the top, glass letters inside
// export default function ProjectNav() {
//     return (
//         <nav
//             aria-label="Navigation du projet"
//             // On mobile the whole bar is scaled to 75%, so it is made 133.34% wide
//             // to still cover the full screen width once scaled down
//             className="fixed left-0 top-0 z-40 w-[133.34%] origin-top-left scale-75 md:w-full md:scale-100"
//         >
//             {/* The band background: a layer behind the links, not their parent.
//                 If it wrapped the links, their own glass could no longer see the image */}
//             <span
//                 aria-hidden="true"
//                 className="absolute inset-0 border-b border-white/15 bg-black/25 backdrop-blur-md backdrop-saturate-150"
//             />

//             {/* py-[10px] = 10px of band above and below the letters (use py-[20px] for more) */}
//             <div className="relative flex px-2 py-[10px] md:px-7">
//                 <GlassLink href="/#projects" label="← PROJETS" />
//                 <GlassLink href="/" label="ACCUEIL" />
//             </div>
//         </nav>
//     );
// }



import NavLink from "../NavLink";

// Floating nav for the project pages: plain white text inverted by the blend mode.
// mix-blend-difference is on the fixed element itself so it blends with the page behind it
export default function ProjectNav() {
    return (
        <nav
            aria-label="Navigation du projet"
            // pointer-events-none: the bar spans the full width but must not block the page,
            // only the links below get pointer events back
            className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-start px-4 pt-3 text-white mix-blend-difference md:px-7 md:pt-5"
        >
            <div className="pointer-events-auto flex gap-x-4 md:gap-x-8">
                <NavLink href="/#projects" label="← Projets" />
                <NavLink href="/" label="Accueil" />
            </div>
        </nav>
    );
}