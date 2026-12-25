// "use client";
// import { useEffect, useRef, useState } from "react";
// // import Link from "next/link";
// import { animate, splitText, stagger, utils } from "animejs";
// import { useLenis } from "lenis/react";
// import LazyVideo from "./LazyVideo";
// import { categoryColors, categoryLabels, type Project } from "@/data/projects";

// // title: flat color + project name | open: image grows from the center | done: intro finished
// type Phase = "title" | "open" | "done";

// // Timings in ms: when the image starts opening, and how long the opening lasts.
// // OPEN_DURATION must match [transition-duration] on the media layer below
// const OPEN_AT = 600;
// const OPEN_DURATION = 2800;

// // The video starts playing a little before the image finishes opening, so it
// // feels already alive by the time the reveal settles instead of kicking in on a static frame
// const VIDEO_LEAD = 500;

// export default function ProjectIntro({ project }: { project: Project }) {
//     const { title, des, img, imgMobile, video, videoMobile, year, categories } = project;

//     // A project can have several categories: the first one decides the color
//     const color = categoryColors[categories[0]];

//     const titleRef = useRef<HTMLHeadingElement>(null);
//     const [phase, setPhase] = useState<Phase>("title");
//     const [videoActive, setVideoActive] = useState(false);
//     const lenis = useLenis();

//     // Lenis keeps its own virtual scroll position: a plain window.scrollTo(0, 0) gets
//     // overridden back to the previous page's offset on Lenis's next frame, so reset
//     // through it instead. Re-runs harmlessly once the instance becomes available.
//     useEffect(() => {
//         if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
//         if (lenis) lenis.scrollTo(0, { immediate: true });
//         else window.scrollTo(0, 0);
//     }, [lenis]);

//     useEffect(() => {
//         const el = titleRef.current;
//         if (!el) return;

//         // Reduced motion: no intro, show the final state right away
//         if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
//             el.style.visibility = "visible";
//             setPhase("done");
//             setVideoActive(true);
//             return;
//         }

//         const root = document.documentElement;
//         const timers: number[] = [];
//         let split: ReturnType<typeof splitText> | undefined;
//         let anim: ReturnType<typeof animate> | undefined;

//         // Safety net: whatever happens, never leave the page locked
//         const unlock = () => {
//             root.style.overflow = "";
//         };
//         timers.push(
//             window.setTimeout(() => {
//                 unlock();
//                 el.style.visibility = "visible";
//                 setPhase("done");
//                 setVideoActive(true);
//             }, OPEN_AT + OPEN_DURATION + 2000)
//         );

//         try {
//             // Lock the page scroll while the intro plays
//             root.style.overflow = "hidden";

//             // Same technique as the hero: each letter rolls up from behind a clip window
//             split = splitText(el, { chars: { wrap: "clip" } });
//             utils.set(split.chars, { y: "110%" });
//             el.style.visibility = "visible";
//             anim = animate(split.chars, {
//                 y: "0%",
//                 duration: 900,
//                 ease: "outExpo",
//                 delay: stagger(45),
//             });
//         } catch (error) {
//             // If the animation fails, skip straight to the final state
//             console.error("Project intro failed:", error);
//             unlock();
//             el.style.visibility = "visible";
//             setPhase("done");
//             setVideoActive(true);
//             return () => timers.forEach((t) => window.clearTimeout(t));
//         }

//         timers.push(window.setTimeout(() => setPhase("open"), OPEN_AT));
//         timers.push(window.setTimeout(() => setVideoActive(true), OPEN_AT + OPEN_DURATION - VIDEO_LEAD));
//         timers.push(
//             window.setTimeout(() => {
//                 unlock();
//                 setPhase("done");
//             }, OPEN_AT + OPEN_DURATION)
//         );

//         return () => {
//             timers.forEach((t) => window.clearTimeout(t));
//             unlock();
//             anim?.revert();
//             split?.revert();
//         };
//     }, []);

//     const mediaClass = "h-full w-full object-cover";

//     return (
//         <section className="relative h-svh w-full overflow-clip">
//             {/* Layer 1: flat color with the project name, centered */}
//             <div
//                 className="absolute inset-0 flex items-center justify-center bg-purple px-6 text-black"
//                 // A per-category color overrides the default purple (background only, text stays black)
//                 style={color ? { backgroundColor: color } : undefined}
//             >
//                 <h1
//                     ref={titleRef}
//                     // Hidden until the letters are split, to avoid a flash of plain text
//                     style={{ visibility: "hidden" }}
//                     className="text-center text-[clamp(3rem,12vw,11rem)] font-black uppercase leading-[1.15] tracking-tight"
//                 >
//                     {title}
//                 </h1>
//             </div>

//             {/* Layer 2: the media, revealed from the center with a growing clip-path.
//                 Slow at the start, fast at the end (ease-in). It covers the title as it
//                 opens, so the title needs no exit animation */}
//             <div
//                 className="absolute inset-0 bg-black-100 transition-[clip-path] [transition-duration:2800ms] [transition-timing-function:cubic-bezier(0.64,0,0.78,0)] motion-reduce:transition-none"
//                 style={{
//                     clipPath: phase === "title" ? "inset(50% 50% 50% 50%)" : "inset(0% 0% 0% 0%)",
//                 }}
//             >
//                 {video || videoMobile ? (
//                     <>
//                         {videoMobile && (
//                             <LazyVideo
//                                 src={videoMobile}
//                                 poster={imgMobile ?? img}
//                                 active={videoActive}
//                                 preload="auto"
//                                 startAt={1}
//                                 loop={false}
//                                 className={`${mediaClass} md:hidden`}
//                             />
//                         )}
//                         {video && (
//                             <LazyVideo
//                                 src={video}
//                                 poster={img}
//                                 active={videoActive}
//                                 preload="auto"
//                                 startAt={1}
//                                 loop={false}
//                                 className={`${mediaClass} ${videoMobile ? "hidden md:block" : ""}`}
//                             />
//                         )}
//                     </>
//                 ) : img ? (
//                     <picture className="block h-full w-full">
//                         {imgMobile && <source media="(max-width: 767px)" srcSet={imgMobile} />}
//                         <img src={img} alt={`Aperçu du projet ${title}`} className={mediaClass} />
//                     </picture>
//                 ) : null}
//             </div>

//             {/* Back link, shown once the intro is over its first step
//             <Link
//                 href="/#projects"
//                 className={`absolute left-5 top-5 z-30 bg-black/60 px-4 py-2 text-sm font-bold uppercase tracking-wide text-white backdrop-blur transition-opacity duration-700 md:left-10 md:top-8 ${phase === "title" ? "invisible opacity-0" : "visible opacity-100"
//                     }`}
//             >
//                 ← Tous les projets
//             </Link> */}

//             {/* Bottom band: categories, year and short description.
//                 Slides up once the image is almost fully open */}
//             <div
//                 className={`absolute inset-x-0 bottom-0 z-30 bg-black/75 text-white backdrop-blur transition-transform duration-700 ease-out motion-reduce:transition-none ${phase === "title" ? "translate-y-full" : "translate-y-0 [transition-delay:2400ms]"
//                     }`}
//             >
//                 <div className="flex flex-col gap-2 px-5 py-4 md:flex-row md:items-baseline md:justify-between md:gap-10 md:px-10 md:py-6">
//                     <p className="shrink-0 text-xs font-bold uppercase tracking-wide opacity-80 md:text-sm">
//                         {categories.map((c) => categoryLabels[c]).join(" · ")}
//                         {year && <span className="ml-3">({year})</span>}
//                     </p>
//                     <p className="text-sm leading-snug md:max-w-[60%] md:text-base">{des}</p>
//                 </div>
//             </div>
//         </section>
//     );
// }

"use client";
import { Fragment, useEffect, useId, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { animate, splitText, stagger, utils } from "animejs";
import { useLenis } from "lenis/react";
import LazyVideo from "./LazyVideo";
import { categoryColors, categoryLabels, type Project } from "@/data/projects";

// title: flat color + project name | open: image grows from the center | done: intro finished
type Phase = "title" | "open" | "done";

// Timings in ms: when the image starts opening, and how long the opening lasts.
// OPEN_DURATION must match [transition-duration] on the media layer below
const OPEN_AT = 600;
const OPEN_DURATION = 2800;

// The video starts playing a little before the image finishes opening, so it
// feels already alive by the time the reveal settles instead of kicking in on a static frame
const VIDEO_LEAD = 500;

// Parallax: while the stage scrolls out of the screen, the media is pushed down by this
// share of its own height, so it leaves more slowly than the page. The description band
// scrolls at the normal speed and slides OVER the media: the covered part grows with the
// scroll. Increase it for a stronger effect, "0%" means no parallax.
const PARALLAX_SHIFT = "40%";

export default function ProjectIntro({ project }: { project: Project }) {
    const { title, des, img, imgMobile, video, videoMobile, year, categories, iconLists, link, context, body } =
        project;

    // A project can have several categories: the first one decides the color
    const color = categoryColors[categories[0]];
    // Purple (class bg-purple) is the fallback when a category has no color
    const colorStyle = color ? { backgroundColor: color } : undefined;

    const titleRef = useRef<HTMLHeadingElement>(null);
    const stageRef = useRef<HTMLDivElement>(null);
    const [phase, setPhase] = useState<Phase>("title");
    const [videoActive, setVideoActive] = useState(false);
    // Whether the band is opened to show the extra information
    const [detailsOpen, setDetailsOpen] = useState(false);
    const detailsId = useId();
    const lenis = useLenis();
    const reduceMotion = useReducedMotion();

    // Only what exists is shown: a project without context or text has no "more details"
    const details = [
        context && { label: "Contexte", text: context },
        body && { label: "Projet", text: body },
    ].filter(Boolean) as { label: string; text: string }[];
    const hasIcons = (iconLists?.length ?? 0) > 0;

    // Progress goes from 0 (stage at the top of the screen) to 1 (stage fully scrolled out)
    const { scrollYProgress } = useScroll({
        target: stageRef,
        offset: ["start start", "end start"],
    });
    const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", PARALLAX_SHIFT]);

    // Lenis keeps its own virtual scroll position: a plain window.scrollTo(0, 0) gets
    // overridden back to the previous page's offset on Lenis's next frame, so reset
    // through it instead. Re-runs harmlessly once the instance becomes available.
    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        if (lenis) lenis.scrollTo(0, { immediate: true });
        else window.scrollTo(0, 0);
    }, [lenis]);

    useEffect(() => {
        const el = titleRef.current;
        if (!el) return;

        // Reduced motion: no intro, show the final state right away
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            el.style.visibility = "visible";
            setPhase("done");
            setVideoActive(true);
            return;
        }

        const root = document.documentElement;
        const timers: number[] = [];
        let split: ReturnType<typeof splitText> | undefined;
        let anim: ReturnType<typeof animate> | undefined;

        // Safety net: whatever happens, never leave the page locked
        const unlock = () => {
            root.style.overflow = "";
        };
        timers.push(
            window.setTimeout(() => {
                unlock();
                el.style.visibility = "visible";
                setPhase("done");
                setVideoActive(true);
            }, OPEN_AT + OPEN_DURATION + 2000)
        );

        try {
            // Lock the page scroll while the intro plays
            root.style.overflow = "hidden";

            // Same technique as the hero: each letter rolls up from behind a clip window
            split = splitText(el, { chars: { wrap: "clip" } });
            utils.set(split.chars, { y: "110%" });
            el.style.visibility = "visible";
            anim = animate(split.chars, {
                y: "0%",
                duration: 900,
                ease: "outExpo",
                delay: stagger(45),
            });
        } catch (error) {
            // If the animation fails, skip straight to the final state
            console.error("Project intro failed:", error);
            unlock();
            el.style.visibility = "visible";
            setPhase("done");
            setVideoActive(true);
            return () => timers.forEach((t) => window.clearTimeout(t));
        }

        timers.push(window.setTimeout(() => setPhase("open"), OPEN_AT));
        timers.push(window.setTimeout(() => setVideoActive(true), OPEN_AT + OPEN_DURATION - VIDEO_LEAD));
        timers.push(
            window.setTimeout(() => {
                unlock();
                setPhase("done");
            }, OPEN_AT + OPEN_DURATION)
        );

        return () => {
            timers.forEach((t) => window.clearTimeout(t));
            unlock();
            anim?.revert();
            split?.revert();
        };
    }, []);

    const mediaClass = "h-full w-full object-cover";

    return (
        // The category color is the background of the whole section.
        // overflow-clip is on the section (not on the stage): the media pushed down by the
        // parallax can slide under the description band, and is only cut at the very bottom
        // of the section
        <section
            className="relative w-full overflow-clip bg-purple text-black"
            style={colorStyle}
        >
            {/* Stage: exactly one screen tall, so the description band below
                is only discovered by scrolling */}
            <div ref={stageRef} className="relative h-svh w-full">
                {/* Layer 1: the project name, centered */}
                <div className="absolute inset-0 flex items-center justify-center px-6">
                    <h1
                        ref={titleRef}
                        // Hidden until the letters are split, to avoid a flash of plain text
                        style={{ visibility: "hidden" }}
                        className="text-center text-[clamp(3rem,12vw,11rem)] font-black uppercase leading-[1.15] tracking-tight"
                    >
                        {title}
                    </h1>
                </div>

                {/* Parallax wrapper: it only moves with the scroll. It is separate from the
                    layer below so the two movements (scroll and opening) never fight each other */}
                <motion.div
                    className="absolute inset-0"
                    style={reduceMotion ? undefined : { y: mediaY }}
                >
                    {/* Layer 2: the media, revealed from the center with a growing clip-path.
                        Slow at the start, fast at the end (ease-in). It covers the title as it
                        opens, so the title needs no exit animation */}
                    <div
                        className="absolute inset-0 bg-black-100 transition-[clip-path] [transition-duration:2800ms] [transition-timing-function:cubic-bezier(0.64,0,0.78,0)] motion-reduce:transition-none"
                        style={{
                            clipPath: phase === "title" ? "inset(50% 50% 50% 50%)" : "inset(0% 0% 0% 0%)",
                        }}
                    >
                        {video || videoMobile ? (
                            <>
                                {videoMobile && (
                                    <LazyVideo
                                        src={videoMobile}
                                        poster={imgMobile ?? img}
                                        active={videoActive}
                                        preload="auto"
                                        startAt={1}
                                        loop={false}
                                        className={`${mediaClass} md:hidden`}
                                    />
                                )}
                                {video && (
                                    <LazyVideo
                                        src={video}
                                        poster={img}
                                        active={videoActive}
                                        preload="auto"
                                        startAt={1}
                                        loop={false}
                                        className={`${mediaClass} ${videoMobile ? "hidden md:block" : ""}`}
                                    />
                                )}
                            </>
                        ) : img ? (
                            <picture className="block h-full w-full">
                                {imgMobile && <source media="(max-width: 767px)" srcSet={imgMobile} />}
                                <img src={img} alt={`Aperçu du projet ${title}`} className={mediaClass} />
                            </picture>
                        ) : null}
                    </div>
                </motion.div>
            </div>

            {/* Info band: right under the stage and outside the image.
                relative + z-10 puts it IN FRONT of the media, and its own opaque background
                is what covers the image while it slides under.
                min-h makes it a generous band, but it grows by itself if the content is taller */}
            <div
                className="relative z-10 min-h-56 bg-purple py-6 md:min-h-80 md:py-8"
                style={colorStyle}
            >
                {/* Row 1: category | description | year.   Row 2: toggle | technologies | link.
                    Each item has its own column on md and up (page grid), and they stack on phones */}
                <div className="main-grid content-start gap-y-4">
                    <p className="col-span-full text-xs font-bold uppercase tracking-wide md:col-span-3 md:text-sm">
                        {categories.map((c) => categoryLabels[c]).join(" · ")}
                    </p>
                    <p className="col-span-full text-sm leading-snug md:col-span-5 md:col-start-5 md:text-base">
                        {des}
                    </p>
                    <p className="col-span-full text-xs font-bold md:col-span-3 md:col-start-10 md:text-right md:text-sm">
                        {year && `(${year})`}
                    </p>

                    {/* Toggle: only if there is something more to show. The empty div keeps the
                        row aligned when it is missing */}
                    {details.length > 0 ? (
                        <button
                            type="button"
                            onClick={() => setDetailsOpen((open) => !open)}
                            aria-expanded={detailsOpen}
                            aria-controls={detailsId}
                            className="col-span-full justify-self-start text-xs font-bold uppercase tracking-wide underline-offset-4 hover:underline focus-visible:underline md:col-span-3 md:text-sm"
                        >
                            {detailsOpen ? "Moins de détails ↑" : "Plus de détails ↓"}
                        </button>
                    ) : (
                        <div className="hidden md:col-span-3 md:block" aria-hidden="true" />
                    )}

                    {hasIcons ? (
                        <ul
                            aria-label="Technologies utilisées"
                            className="col-span-full flex flex-wrap content-start gap-2 md:col-span-5 md:col-start-5"
                        >
                            {iconLists.map((icon) => (
                                <li
                                    key={icon}
                                    className="flex h-10 w-10 items-center justify-center rounded-full border border-current/30 bg-black-200 p-2"
                                >
                                    {/* Decorative icon */}
                                    <img src={icon} alt="" className="h-full w-full object-contain" />
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div className="hidden md:col-span-5 md:col-start-5 md:block" aria-hidden="true" />
                    )}

                    {link && (
                        <a
                            href={link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="col-span-full justify-self-start text-xs font-bold uppercase tracking-wide underline-offset-4 hover:underline focus-visible:underline md:col-span-3 md:col-start-10 md:justify-self-end md:text-sm"
                        >
                            Voir le projet en ligne ↗
                            <span className="sr-only"> (s’ouvre dans un nouvel onglet)</span>
                        </a>
                    )}
                </div>

                {/* Extra information: the grid row goes from 0fr to 1fr, which animates the height
                    without measuring anything in JS. "invisible" while closed also removes the
                    content from the keyboard order and from screen readers */}
                {details.length > 0 && (
                    <div
                        id={detailsId}
                        className={`grid transition-[grid-template-rows,visibility] duration-500 ease-out motion-reduce:transition-none ${detailsOpen ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
                            }`}
                    >
                        <div className="overflow-hidden">
                            <div className="main-grid gap-y-6 pt-8">
                                {details.map((detail) => (
                                    // Each row is a subgrid: the thin line spans the full width,
                                    // while the label and the text keep the page columns
                                    <Fragment key={detail.label}>
                                        <div className="col-span-full grid grid-cols-subgrid gap-y-2 border-t border-black/30 pt-4">
                                            <p className="col-span-full text-xs font-bold uppercase tracking-wide md:col-span-3 md:text-sm">
                                                {detail.label}
                                            </p>
                                            <p className="col-span-full whitespace-pre-line text-sm leading-relaxed md:col-span-5 md:col-start-5 md:text-base">
                                                {detail.text}
                                            </p>
                                        </div>
                                    </Fragment>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}