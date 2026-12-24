"use client";
import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
    // Respect reduced motion: no wheel smoothing, native scroll is kept
    const reduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    return (
        <ReactLenis root options={{ lerp: 0.1, smoothWheel: !reduced }}>
            {children}
        </ReactLenis>
    );
}