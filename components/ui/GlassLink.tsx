
"use client";
import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";

// Design tokens of the glass link: change them here and every nav follows.
// font = text size, height = clickable height, baseline = where the letters sit, all in px
const SIZES = {
    sm: { font: 18, height: 30, padX: 8, baseline: 22 },
    md: { font: 22, height: 34, padX: 10, baseline: 25 },
    lg: { font: 30, height: 44, padX: 12, baseline: 32 },
} as const;

// Letter spacing, used by the measuring text AND the glass shape so they always match.
// Options from tight to loose: tracking-tight, tracking-normal, tracking-wide, tracking-wider, tracking-widest
const TRACKING = "tracking-wide";

export type GlassSize = keyof typeof SIZES;

// A frosted-glass link: a blurred, brightened layer clipped to the shape of the letters.
// The clip shape is real text inside an inline svg, so it uses the site's own font
export default function GlassLink({
    href,
    label,
    size = "md",
}: {
    href: string;
    label: string;
    size?: GlassSize;
}) {
    const { font, height, padX, baseline } = SIZES[size];
    // svg text does not reliably honor CSS text-transform, so uppercase it here
    const text = label.toUpperCase();

    // useId returns ":r1:"-style ids, which are not valid inside url(#...)
    const clipId = `glass-${useId().replace(/:/g, "")}`;
    const measureRef = useRef<HTMLSpanElement>(null);
    const [textWidth, setTextWidth] = useState(0);

    useEffect(() => {
        const measure = () => {
            if (measureRef.current) setTextWidth(Math.ceil(measureRef.current.offsetWidth));
        };
        measure();
        // Measure again once the site font has loaded, the width changes with it
        document.fonts?.ready.then(measure);
    }, [size, text]);

    return (
        <Link
            href={href}
            className="group relative block outline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            style={{ width: textWidth + padX * 2, height }}
        >
            {/* Hidden copy of the label, only used to measure its width */}
            <span
                ref={measureRef}
                aria-hidden="true"
                className={`invisible absolute left-0 top-0 whitespace-nowrap font-black ${TRACKING}`}
                style={{ fontSize: font }}
            >
                {text}
            </span>

            {/* The glass: blurs and brightens what is behind, but only inside the letters.
                The white veil (bg-white/45) sets how opaque the letters are */}
            <span
                aria-hidden="true"
                className="absolute inset-0 bg-white/45 backdrop-blur-md backdrop-brightness-150 backdrop-saturate-150 transition-colors group-hover:bg-white/70 contrast-more:bg-white contrast-more:backdrop-blur-none"
                style={{ clipPath: `url(#${clipId})` }}
            />

            {/* The letter shapes used as a clip path (nothing is drawn by this svg) */}
            <svg aria-hidden="true" width="0" height="0" className="absolute">
                <defs>
                    <clipPath id={clipId}>
                        <text
                            x={padX}
                            y={baseline}
                            className={`font-black ${TRACKING}`}
                            style={{ fontSize: font }}
                        >
                            {text}
                        </text>
                    </clipPath>
                </defs>
            </svg>

            {/* Real text for screen readers, since the visible letters are only a clip shape */}
            <span className="sr-only">{label}</span>
        </Link>
    );
}