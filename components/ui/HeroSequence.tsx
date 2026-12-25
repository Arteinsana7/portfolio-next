"use client";
import { useEffect, useRef, ReactNode } from "react";
import { createTimeline, splitText, stagger, utils } from "animejs";

type Props = {
    beats?: string[];
    accent?: string[];
    title?: string; // text read by screen readers
    description?: string;
    headingLevel?: "h1" | "h2";
    heightClass?: string;
    labelStop?: string;
    labelPlay?: string;
    staticContent?: ReactNode;
    // Horizontal alignment of the text, "left" by default
    align?: "left" | "center" | "center-left";
};

// Hero values: they will move to messages/*.json when i18n is set up
const DEFAULT_BEATS = [
    "Bonjour !",
    "je m’appelle\nEliana",
    "Je suis\nCréative 360°",
    "Typographie\n& Identité\nVisuelle",
    "Designeuse\nDigitale",
    "Développeuse\nFront end",
];
const DEFAULT_ACCENT = ["eliana", "360°"];

// Classes for each alignment. items-* moves the lines inside the column, text-* aligns wrapped text
const ALIGN_CLASSES = {
    left: "items-start text-left",
    center: "items-center text-center",
    "center-left": { outer: "items-center text-left", inner: "items-start" },
} as const;

// Durations in milliseconds
const ENTER = 550;
const EXIT = 400;
const STEP = 22; // delay between two letters
const OVERLAP = 200; // the next phrase enters while the previous one leaves
const LOOP_DELAY = 600; // pause before the loop restarts
const holdFor = (letters: number) => 350 + letters * 30; // reading time

// Hidden letters start far enough to be outside the enlarged clipping window
const HIDE = "250%";

// Clipping window: bigger than the line, without changing the layout
const WINDOW = "overflow-clip p-[0.2em] -m-[0.2em]";
// Line height of the animated text: 1 = tight, 1.1 to 1.2 = more space between lines
const LEADING = "leading-[1.12]";

const stripPunctuation = (word: string) => word.replace(/[.,;:!?]/g, "");

// One single font size for the whole sequence: the one that makes the longest line fit the width.
// The available width is the screen minus the two page margins (--page-x, same as the nav bar).
// 0.58 = average letter width in em for lowercase text (capitals would need about 0.66)
// 0.98 = small safety margin so the longest line never touches the edge
const fitSize = (beats: string[]) => {
    const longest = Math.max(
        ...beats.flatMap((beat) => beat.split("\n").map((line) => line.length))
    );
    const factor = (0.98 / (0.58 * longest)).toFixed(4);
    return `min(calc((100vw - 2 * var(--page-x)) * ${factor}), 18vw, 16rem)`;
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
    align = "center",
}: Props) {
    const rootRef = useRef<HTMLDivElement>(null);
    const toggleRef = useRef<HTMLButtonElement>(null);
    const Heading = headingLevel;
    const alignClasses = ALIGN_CLASSES[align];
    const size = fitSize(beats);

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

        // one list of letters per phrase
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

        // everything is hidden outside its window before anything is shown
        utils.set(allChars, { y: HIDE });
        beatEls.forEach((el) => (el.style.visibility = "visible"));

        // the timeline waits until the block is visible on screen before starting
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

        // the button state drives the displayed icon and its name for screen readers
        const setState = (state: "playing" | "stopped") => {
            if (!button) return;
            const label = state === "playing" ? labelStop : labelPlay;
            button.dataset.state = state;
            button.setAttribute("aria-label", label);
            button.title = label;
        };

        // the animation only plays while the block is visible, unless the person froze it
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

        // the button swaps the animation for the fixed text, or plays it again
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
        // main-grid = the shared grid from globals.css (page margins + 6 columns on phones, 12 from md up).
        // col-start-1 only works on a DIRECT child of a grid, so the grid is created here
        // and the text block below is the child that is placed on the columns
        <div ref={rootRef} className="main-grid relative w-full">
            <Heading className="sr-only">{title}</Heading>
            <p className="sr-only">{description}</p>

            {/* From column 1 to the last column. Same as writing col-start-1 col-end-[-1] */}
            <div aria-hidden="true" className={`relative col-span-full ${heightClass}`}>
                <div data-beats className="absolute inset-0">
                    {beats.map((beat, b) => (
                        <div
                            key={b}
                            data-beat
                            style={{ fontSize: size }}
                            className={`seq-beat absolute inset-0 flex flex-col justify-center ${alignClasses}`}
                        >
                            {beat.split("\n").map((line, l) => (
                                <div
                                    key={l}
                                    data-line
                                    className={`${WINDOW} whitespace-nowrap font-black ${LEADING} tracking-tight dark:text-white text-black`}                                >
                                    {line}
                                </div>
                            ))}
                        </div>
                    ))}
                </div>

                <div
                    data-static
                    className={`seq-static ${heightClass} flex-col justify-center gap-3 ${alignClasses}`}
                >
                    {staticContent ??
                        beats.map((beat) => (
                            <p
                                key={beat}
                                className="text-[9vw] font-black leading-none tracking-tight md:text-5xl dark:text-white text-black"
                            >
                                {beat.replace(/\n/g, " ")}
                            </p>
                        ))}
                </div>
            </div>

            {/* right-[var(--page-x)]: the button follows the page margin instead of touching the screen edge */}
            <button
                ref={toggleRef}
                type="button"
                data-state="playing"
                aria-label={labelStop}
                title={labelStop}
                className="seq-toggle absolute bottom-0 right-[var(--page-x)] flex h-11 w-11 items-center justify-center border-2 border-current transition-colors hover:bg-black hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 dark:text-white text-black dark:hover:bg-white dark:hover:text-black"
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


