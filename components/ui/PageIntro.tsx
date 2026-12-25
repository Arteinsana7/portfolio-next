"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { animate, splitText, stagger, utils } from "animejs";
import { useLenis } from "lenis/react";

// title: flat color + page title | open: the layer grows from the center | done: intro finished
type Phase = "title" | "open" | "done";

// How long the opening lasts, in ms. It is used for the CSS transition (inline style below)
// AND for the timers, so the two can never get out of sync
const OPEN_DURATION = 2800;

type Props = {
    // Title shown on the flat color, it is also the h1 of the page
    title: string;
    // What opens from the center and stays once the intro is over: an image, a video or any content.
    // Without it, the layer is empty and uses the page background color
    children?: ReactNode;
    // Color of the flat (any CSS color). By default, the purple of the site (bg-purple)
    color?: string;
    // Delay before the opening starts, in ms. Raise it for a long title, so it can be read first
    openAt?: number;
};

export default function PageIntro({ title, children, color, openAt = 600 }: Props) {
    const titleRef = useRef<HTMLHeadingElement>(null);
    const [phase, setPhase] = useState<Phase>("title");
    const lenis = useLenis();

    // Lenis keeps its own virtual scroll position: a plain window.scrollTo(0, 0) gets
    // overridden back to the previous page's offset on its next frame, so reset
    // through it instead. Re-runs harmlessly once the instance becomes available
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
            }, openAt + OPEN_DURATION + 2000)
        );

        try {
            // Lock the page scroll while the intro plays
            root.style.overflow = "hidden";

            // Each letter rolls up from behind a clip window. Words are split too, so a line
            // break can only happen between two words, never inside one
            split = splitText(el, { words: true, chars: { wrap: "clip" } });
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
            console.error("Page intro failed:", error);
            unlock();
            el.style.visibility = "visible";
            setPhase("done");
            return () => timers.forEach((t) => window.clearTimeout(t));
        }

        timers.push(window.setTimeout(() => setPhase("open"), openAt));
        timers.push(
            window.setTimeout(() => {
                unlock();
                setPhase("done");
            }, openAt + OPEN_DURATION)
        );

        return () => {
            timers.forEach((t) => window.clearTimeout(t));
            unlock();
            anim?.revert();
            split?.revert();
        };
    }, [openAt]);

    return (
        <section className="relative h-svh w-full overflow-clip">
            {/* Layer 1: flat color with the title, centered */}
            <div
                className="absolute inset-0 flex items-center justify-center bg-purple px-6 text-black"
                // A color passed as a prop overrides the default purple (background only, text stays black)
                style={color ? { backgroundColor: color } : undefined}
            >
                <h1
                    ref={titleRef}
                    // Hidden until the letters are split, to avoid a flash of plain text
                    style={{ visibility: "hidden" }}
                    className="text-center text-[clamp(2.5rem,9vw,9rem)] font-black leading-[1.2] tracking-tight"
                >
                    {title}
                </h1>
            </div>

            {/* Layer 2: revealed from the center with a growing clip-path.
                Slow at the start, fast at the end (ease-in). It covers the title as it opens,
                so the title needs no exit animation */}
            <div
                className="absolute inset-0 bg-black-100 transition-[clip-path] [transition-timing-function:cubic-bezier(0.64,0,0.78,0)] motion-reduce:transition-none"
                style={{
                    clipPath: phase === "title" ? "inset(50% 50% 50% 50%)" : "inset(0% 0% 0% 0%)",
                    transitionDuration: `${OPEN_DURATION}ms`,
                }}
            >
                {children}
            </div>
        </section>
    );
}