
"use client";
import { useEffect, useRef, ReactNode, CSSProperties } from "react";
import { createTimeline, splitText, stagger, utils } from "animejs";
import { categoryColors } from "@/data/projects";

// The 3 category keys that already exist in data/projects.ts (developpement, ux-ui, identite)
type CategoryKey = keyof typeof categoryColors;

type Props = {
    beats?: string[];
    // Words shown in purple (brand color). Lowercase, punctuation ignored
    accent?: string[];
    // Words shown with the color of a project category. Lowercase word -> category key.
    // The colors come from categoryColors, the same ones used in the project pages
    categoryWords?: Record<string, CategoryKey>;
    title?: string; // text read by screen readers
    description?: string;
    headingLevel?: "h1" | "h2";
    heightClass?: string;
    labelStop?: string;
    labelPlay?: string;
    staticContent?: ReactNode;
    // Share of the available width taken by the longest line (0 to 1). 0.98 = full width
    fill?: number;
    // First column of the text block from md up (1 to 12), the block goes to the last column.
    // 1 = from the page margin, 7 = from the middle of the page.
    // The font size is computed on the width of these columns. On phones, the block is full width
    startCol?: number;
    // Alignment of the text, "center" by default (hero and footer):
    // - "left": every phrase starts from the left edge of the block (the page margin, or startCol)
    // - "center": every phrase is centered in the block, lines centered
    // - "center-left": the block is centered, and every phrase starts from the same left edge
    // In every mode, the first line of each phrase starts at the same height
    align?: "left" | "center" | "center-left";
};

// Hero values: they will move to messages/*.json when i18n is set up
const DEFAULT_BEATS = [
    "Bonjour !",
    "je m’appelle\nEliana",

    "Créative 360°",
    "Typographie\n& Identité",
    "Designeuse\nDigitale",
    "Développeuse\nFront end",
];
const DEFAULT_ACCENT = ["eliana", "360°"];
const DEFAULT_CATEGORY_WORDS: Record<string, CategoryKey> = {
    identité: "identite",
    designeuse: "ux-ui",
    développeuse: "developpement",
};

// Classes for each alignment:
// - place: where the whole sequence sits horizontally in the block
// - self: where each phrase sits inside the sequence (justify-self-start = on the shared left edge,
//   justify-self-center = in the middle of the sequence)
// - lines: how the lines are aligned inside a phrase
// - block: same as place, for the frozen (static) text
const ALIGN_CLASSES = {
    left: {
        place: "justify-start",
        self: "justify-self-start",
        lines: "items-start text-left",
        block: "items-start",
    },
    center: {
        place: "justify-center",
        self: "justify-self-center",
        lines: "items-center text-center",
        block: "items-center",
    },
    "center-left": {
        place: "justify-center",
        self: "justify-self-start",
        lines: "items-start text-left",
        block: "items-center",
    },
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

// Font sizes of the sequence: the one that makes the longest line take "fill" of the available width.
// 0.58 = average letter width in em for lowercase text (capitals would need about 0.66)
// - mobile: the available width is the screen minus the two page margins (--page-x, same as the nav bar)
// - desktop (md and up, 12 columns): the available width is the columns from startCol to the last one.
//   12 columns and 11 gutters fill the content width, so n columns = (content - 11 gutters) * n / 12
//   plus (n - 1) gutters
const fitSizes = (beats: string[], fill: number, startCol: number) => {
    const longest = Math.max(
        ...beats.flatMap((beat) => beat.split("\n").map((line) => line.length))
    );
    const k = (fill / (0.58 * longest)).toFixed(4);
    const content = "(100vw - 2 * var(--page-x))";
    const cols = 13 - startCol;
    const region = `((${content} - 11 * var(--gutter)) * ${cols} / 12 + ${cols - 1} * var(--gutter))`;
    const size = (width: string) => `min(calc(${width} * ${k}), 18vw, 16rem)`;
    return { mobile: size(content), desktop: size(region) };
};

export default function HeroSequence({
    beats = DEFAULT_BEATS,
    accent = DEFAULT_ACCENT,
    categoryWords = DEFAULT_CATEGORY_WORDS,
    title = "Eliana, designeuse digitale et développeuse front end",
    description = "Créative 360. Typographie et identité visuelle.",
    headingLevel = "h1",
    heightClass = "min-h-[70svh]",
    labelStop = "Figer l'animation",
    labelPlay = "Rejouer",
    staticContent,
    fill = 0.98,
    startCol = 1,
    align = "center",
}: Props) {
    const rootRef = useRef<HTMLDivElement>(null);
    const toggleRef = useRef<HTMLButtonElement>(null);
    const Heading = headingLevel;
    const alignClasses = ALIGN_CLASSES[align];
    const sizes = fitSizes(beats, fill, startCol);

    useEffect(() => {
        const root = rootRef.current;
        if (!root) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const beatsEl = root.querySelector<HTMLElement>("[data-beats]");
        const staticEl = root.querySelector<HTMLElement>("[data-static]");
        const beatEls = Array.from(root.querySelectorAll<HTMLElement>("[data-beat]"));
        const button = toggleRef.current;
        const splits: ReturnType<typeof splitText>[] = [];

        // purple for the "accent" words, the category color for the "categoryWords"
        const markWord = (word: HTMLElement) => {
            const clean = stripPunctuation(word.textContent ?? "").toLowerCase();
            const category = categoryWords[clean];
            if (category) {
                // inline style: the color is a runtime value, Tailwind cannot generate it.
                // It wins over the text color inherited from the line
                word.style.color = categoryColors[category];
            } else if (accent.includes(clean)) {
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
                    split.words.forEach(markWord);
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
        // The grid is created here, and the text block below is the child placed on the columns
        <div ref={rootRef} className="main-grid relative w-full">
            <Heading className="sr-only">{title}</Heading>
            <p className="sr-only">{description}</p>

            {/* Phones: all the columns. From md up: from startCol to the last column.
                The column number goes through a CSS variable, because Tailwind cannot build
                a class name from a JS value */}
            <div
                aria-hidden="true"
                style={{ "--start-col": startCol } as CSSProperties}
                className={`relative col-span-full md:[grid-column:var(--start-col)/-1] ${heightClass}`}
            >
                {/* Animated text. The font size is set here and inherited by every phrase
                    (one size on phones, another one from md up, because the width is not the same).
                    flex + place: puts the whole sequence on the left or in the middle of the block,
                    items-center: centers the whole sequence vertically in the block */}
                <div
                    data-beats
                    style={{ "--fit-m": sizes.mobile, "--fit-md": sizes.desktop } as CSSProperties}
                    className={`absolute inset-0 flex items-center text-[length:var(--fit-m)] md:text-[length:var(--fit-md)] ${alignClasses.place}`}
                >
                    {/* All phrases share the SAME grid cell (col-start-1 row-start-1), so they are stacked
                        on top of each other. The cell is as wide as the widest phrase and as tall as the
                        tallest one. self-start: every phrase hangs from the top of the cell, so the first
                        line of each phrase always starts at the same height. "self" places each phrase
                        horizontally in the cell */}
                    <div className="grid">
                        {beats.map((beat, b) => (
                            <div
                                key={b}
                                data-beat
                                className={`seq-beat col-start-1 row-start-1 flex flex-col self-start ${alignClasses.self} ${alignClasses.lines}`}
                            >
                                {beat.split("\n").map((line, l) => (
                                    <div
                                        key={l}
                                        data-line
                                        className={`${WINDOW} whitespace-nowrap font-black ${LEADING} tracking-tight dark:text-white text-black`}
                                    >
                                        {line}
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Frozen text, shown when the person stops the animation */}
                <div
                    data-static
                    className={`seq-static ${heightClass} flex-col justify-center gap-3 ${alignClasses.block}`}
                >
                    {staticContent ?? (
                        <div className={`flex flex-col gap-3 ${alignClasses.lines}`}>
                            {beats.map((beat) => (
                                <p
                                    key={beat}
                                    className="text-[9vw] font-black leading-none tracking-tight md:text-5xl dark:text-white text-black"
                                >
                                    {beat.replace(/\n/g, " ")}
                                </p>
                            ))}
                        </div>
                    )}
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