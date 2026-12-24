"use client";
import { useEffect, useRef } from "react";

// Video that plays only while on screen (keeps the page light).
// `active` lets the parent hold the video back (e.g. until an intro animation is over):
// while held, the video shows its first frame instead of staying black
export default function LazyVideo({
    src,
    poster,
    className,
    active = true,
    preload = "none",
    startAt,
    loop = true,
}: {
    src: string;
    poster?: string;
    className?: string;
    active?: boolean;
    // "auto" buffers the video in advance, so playback starts instantly when released
    preload?: "none" | "metadata" | "auto";
    // Seconds into the video to start playback from
    startAt?: number;
    // false: play once and hold on the last frame instead of restarting
    loop?: boolean;
}) {
    const ref = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        // Respect reduced motion: keep the first frame, never autoplay
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        // Seek to the start frame as soon as possible, even while held back, so the
        // displayed frame never jumps when playback is later released
        if (startAt) {
            if (el.readyState >= 1) el.currentTime = startAt;
            else el.addEventListener("loadedmetadata", () => { el.currentTime = startAt; }, { once: true });
        }

        // Held back by the parent: stay on the start frame, don't play yet
        if (!active) {
            el.pause();
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                // Without loop, once it has played through, stay on the last frame
                if (entry.isIntersecting) {
                    if (!el.ended) el.play().catch(() => { });
                } else el.pause();
            },
            { threshold: 0.25 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, [active, startAt]);

    return (
        <video
            ref={ref}
            // "#t=0.001" makes the browser display the first frame without playing
            src={`${src}#t=0.001`}
            poster={poster}
            muted
            loop={loop}
            playsInline
            // Fixed value: changing it while the video is on screen can make playback stutter
            preload={preload}
            aria-hidden="true"
            className={className}
        />
    );
}