"use client";
import { useEffect, useRef } from "react";
import { animate, splitText, stagger, utils } from "animejs";

export default function RevealHeading({
    children,
    className = "heading",
}: {
    children: React.ReactNode;
    className?: string;
}) {
    const ref = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        // chaque lettre reçoit un clone en dessous, masqué par une fenêtre
        const split = splitText(el, {
            chars: { wrap: "clip", clone: "bottom" },
        });

        const roll = () => {
            utils.set(split.chars, { y: "0%" });
            animate(split.chars, {
                y: "-100%",
                duration: 750,
                ease: "inOutQuart",
                delay: stagger(40, { from: "first" }),
            });
        };

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return;
                roll();

            },
            { threshold: 0.4 }
        );
        observer.observe(el);

        return () => {
            observer.disconnect();
            split.revert();
        };
    }, []);

    return (
        <h2 ref={ref} className={className}>
            {children}
        </h2>
    );
}