
"use client";
import { useEffect, useRef, ReactNode } from "react";
import { createTimeline, splitText, stagger, utils } from "animejs";


type Props = {
    beats?: string[];
    accent?: string[];
    title?: string; // texte lu par les lecteurs d'écran
    description?: string;
    headingLevel?: "h1" | "h2";
    heightClass?: string;
    labelStop?: string;
    labelPlay?: string;
    staticContent?: ReactNode;
};

// Valeurs du hero : elles iront dans messages/*.json au moment de l'i18n
const DEFAULT_BEATS = [
    "Bonjour",
    "Je m’appelle\nEliana",
    "Je suis\nCréative 360°",
    "Typographie\net identité\nvisuelle",
    "Designeuse\ndigitale",
    "Développeuse\nfront end",
];
const DEFAULT_ACCENT = ["eliana", "360°"];

// Durées en millisecondes
const ENTER = 550;
const EXIT = 400;
const STEP = 22; // décalage entre deux lettres
const OVERLAP = 200; // la phrase suivante entre pendant que l'autre sort
const LOOP_DELAY = 600; // pause avant de recommencer
const holdFor = (letters: number) => 350 + letters * 30; // temps de lecture

// Les lettres cachées partent assez loin pour sortir de la fenêtre agrandie
const HIDE = "250%";

// Fenêtre de découpe : plus grande que la ligne, sans changer la mise en page
const WINDOW = "overflow-clip p-[0.2em] -m-[0.2em]";

const stripPunctuation = (word: string) => word.replace(/[.,;:!?]/g, "");

// Taille de police qui fait tenir la ligne la plus longue dans la largeur
// Une seule taille pour toute la séquence : celle qui fait tenir la ligne la plus longue
const fitSizeAll = (beats: string[]) => {
    const longest = Math.max(
        ...beats.flatMap((beat) => beat.split("\n").map((line) => line.length))
    );
    const vw = Math.min(18, 88 / (0.66 * longest));
    return `min(${vw.toFixed(2)}vw, 16rem)`;
};

export default function HeroSequence({
    beats = DEFAULT_BEATS,
    accent = DEFAULT_ACCENT,
    title = "Eliana, designeuse digitale et développeuse front end",
    description = "Créative 360. Typographie et identité visuelle.",
    headingLevel = "h1",
    heightClass = "min-h-[70svh]",
    labelStop = "Figer l'animation",
    labelPlay = "Rejouer",
    staticContent,
}: Props) {
    const rootRef = useRef<HTMLDivElement>(null);
    const toggleRef = useRef<HTMLButtonElement>(null);
    const Heading = headingLevel;
    const size = fitSizeAll(beats);

    useEffect(() => {
        const root = rootRef.current;
        if (!root) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const beatsEl = root.querySelector<HTMLElement>("[data-beats]");
        const staticEl = root.querySelector<HTMLElement>("[data-static]");
        const beatEls = Array.from(root.querySelectorAll<HTMLElement>("[data-beat]"));
        const button = toggleRef.current;
        const splits: ReturnType<typeof splitText>[] = [];

        const markAccent = (word: HTMLElement) => {
            if (accent.includes(stripPunctuation(word.textContent ?? "").toLowerCase())) {
                word.classList.add("text-purple");
            }
        };

        // une liste de lettres par phrase
        const beatChars = beatEls.map((beat) =>
            Array.from(beat.querySelectorAll<HTMLElement>("[data-line]")).flatMap(
                (lineEl) => {
                    const split = splitText(lineEl, {
                        words: true,
                        chars: true,
                        accessible: false,
                    });
                    splits.push(split);
                    split.words.forEach(markAccent);
                    return split.chars;
                }
            )
        );
        const allChars = beatChars.flat();

        // tout est caché hors de sa fenêtre avant d'afficher quoi que ce soit
        utils.set(allChars, { y: HIDE });
        beatEls.forEach((el) => (el.style.visibility = "visible"));

        // la timeline attend d'être visible à l'écran pour démarrer
        const tl = createTimeline({
            loop: true,
            loopDelay: LOOP_DELAY,
            autoplay: false,
        });
        let t = 300;

        beatChars.forEach((chars) => {
            tl.add(
                chars,
                { y: [HIDE, "0%"], duration: ENTER, ease: "outExpo" },
                stagger(STEP, { start: t })
            );
            t += ENTER + (chars.length - 1) * STEP + holdFor(chars.length);

            tl.add(
                chars,
                { y: ["0%", `-${HIDE}`], duration: EXIT, ease: "inExpo" },
                stagger(STEP / 2, { start: t })
            );
            t += EXIT + (chars.length - 1) * (STEP / 2) - OVERLAP;
        });

        // l'état du bouton pilote l'icône affichée et son nom pour les lecteurs d'écran
        const setState = (state: "playing" | "stopped") => {
            if (!button) return;
            const label = state === "playing" ? labelStop : labelPlay;
            button.dataset.state = state;
            button.setAttribute("aria-label", label);
            button.title = label;
        };

        // l'animation joue seulement quand le bloc est visible, sauf si la personne l'a figée
        let stopped = false;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (stopped) return;
                if (entry.isIntersecting) tl.play();
                else tl.pause();
            },
            { threshold: 0.2 }
        );
        observer.observe(root);

        // le bouton remplace l'animation par le texte fixe, ou rejoue
        const toggle = () => {
            if (!stopped) {
                tl.pause();
                if (beatsEl) beatsEl.style.display = "none";
                if (staticEl) staticEl.style.display = "flex";
                stopped = true;
                setState("stopped");
            } else {
                if (staticEl) staticEl.style.display = "";
                if (beatsEl) beatsEl.style.display = "";
                utils.set(allChars, { y: HIDE });
                tl.restart();
                stopped = false;
                setState("playing");
            }
        };
        button?.addEventListener("click", toggle);

        return () => {
            observer.disconnect();
            button?.removeEventListener("click", toggle);
            tl.revert();
            splits.forEach((s) => s.revert());
            beatEls.forEach((el) => (el.style.visibility = ""));
            if (beatsEl) beatsEl.style.display = "";
            if (staticEl) staticEl.style.display = "";
            setState("playing");
        };
    }, []);

    return (
        <div ref={rootRef} className="relative w-full">
            <Heading className="sr-only">{title}</Heading>
            <p className="sr-only">{description}</p>

            <div aria-hidden="true" className={`relative w-full ${heightClass}`}>
                <div data-beats className="absolute inset-0">
                    {beats.map((beat, b) => (
                        <div
                            key={b}
                            data-beat
                            style={{ fontSize: fitSizeAll(beats) }}
                            className="seq-beat absolute inset-0 flex flex-col items-center justify-center text-center"
                        >
                            {beat.split("\n").map((line, l) => (
                                <div
                                    key={l}
                                    data-line
                                    className={`${WINDOW} whitespace-nowrap font-black uppercase leading-[1] tracking-tight dark:text-white text-black`}
                                >
                                    {line}
                                </div>
                            ))}
                        </div>
                    ))}
                </div>

                <div
                    data-static
                    className={`seq-static ${heightClass} flex-col items-center justify-center gap-3 text-center`}
                >
                    {staticContent ??
                        beats.map((beat) => (
                            <p
                                key={beat}
                                className="text-[9vw] font-black uppercase leading-none tracking-tight md:text-5xl dark:text-white text-black"
                            >
                                {beat.replace(/\n/g, " ")}
                            </p>
                        ))}
                </div>
            </div>

            <button
                ref={toggleRef}
                type="button"
                data-state="playing"
                aria-label={labelStop}
                title={labelStop}
                className="seq-toggle absolute bottom-0 right-0 flex h-11 w-11 items-center justify-center border-2 border-current transition-colors hover:bg-black hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 dark:text-white text-black dark:hover:bg-white dark:hover:text-black"
            >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="icon-pause h-5 w-5">
                    <rect x="5" y="4" width="5" height="16" />
                    <rect x="14" y="4" width="5" height="16" />
                </svg>
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="icon-play h-5 w-5">
                    <path d="M7 4 L20 12 L7 20 Z" />
                </svg>
            </button>
        </div>
    );
}