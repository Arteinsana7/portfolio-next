"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

// Size of the circle (px). At rest it is scaled down to a small dot
const BIG = 84;
const DOT = 12;

// Elements that make the cursor grow
const HOVER_SELECTOR = "a, button, [data-cursor='hover']";

export default function CustomCursor() {
    // Only for devices with a real mouse and when the user did not ask for less motion
    const [enabled, setEnabled] = useState(false);
    const [shown, setShown] = useState(false);
    const [hovering, setHovering] = useState(false);

    const x = useMotionValue(-200);
    const y = useMotionValue(-200);
    // The spring gives the small delay: the dot follows the mouse instead of sticking to it
    const smoothX = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 });
    const smoothY = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });

    useEffect(() => {
        const fineMouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!fineMouse || reduced) return;
        setEnabled(true);

        // The class hides the system cursor (see globals.css)
        document.documentElement.classList.add("custom-cursor");

        const onMove = (e: PointerEvent) => {
            x.set(e.clientX);
            y.set(e.clientY);
            setShown(true);
        };
        const onOver = (e: PointerEvent) => {
            const target = e.target as Element | null;
            setHovering(!!target?.closest?.(HOVER_SELECTOR));
        };
        const onLeaveWindow = () => setShown(false);

        window.addEventListener("pointermove", onMove);
        document.addEventListener("pointerover", onOver);
        document.documentElement.addEventListener("mouseleave", onLeaveWindow);

        return () => {
            window.removeEventListener("pointermove", onMove);
            document.removeEventListener("pointerover", onOver);
            document.documentElement.removeEventListener("mouseleave", onLeaveWindow);
            document.documentElement.classList.remove("custom-cursor");
        };
    }, [x, y]);

    if (!enabled) return null;

    return (
        // mix-blend-difference is on the element that moves, so a white circle shows as the
        // opposite of what is under it: black on white, and text under it flips to white
        <motion.div
            aria-hidden="true"
            className="pointer-events-none fixed left-0 top-0 z-[9999] rounded-full bg-white mix-blend-difference"
            style={{
                x: smoothX,
                y: smoothY,
                width: BIG,
                height: BIG,
                // Centers the circle on the pointer
                marginLeft: -BIG / 2,
                marginTop: -BIG / 2,
            }}
            initial={{ scale: DOT / BIG, opacity: 0 }}
            animate={{
                scale: hovering ? 1 : DOT / BIG,
                opacity: shown ? 1 : 0,
            }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
        />
    );
}