"use client";
import { useEffect, useRef } from "react";
import { animate } from "animejs";
import { cn } from "@/lib/utils";

const stripPunctuation = (word: string) => word.replace(/[.,;:!?]/g, "");
const toPlainText = (text: string) => text.replace(/\n/g, " ");

export const TextGenerateEffect = ({
  words,
  mobileWords,
  highlight = [],
  className,
}: {
  words: string;
  mobileWords?: string;
  highlight?: string[];
  className?: string;
}) => {
  const mobileRef = useRef<HTMLDivElement>(null);
  const desktopRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const animations = [mobileRef.current, desktopRef.current].flatMap((el) =>
      el
        ? [
          animate(el.querySelectorAll(".letter-in"), {
            opacity: [0, 1],
            translateY: ["4em", "0em"],
            duration: 900,
            delay: (target) => 100 + Number((target as HTMLElement).dataset.i) * 28,
            ease: "outExpo",
          }),
        ]
        : []
    );

    return () => animations.forEach((a) => a.revert());
  }, []);

  const renderLines = (text: string, keyPrefix: string) => {
    let i = 0;
    return text.split("\n").map((line, lineIdx) => (
      <div key={keyPrefix + lineIdx} className="whitespace-nowrap">
        {line.split(" ").map((word, wordIdx) => {
          const colorClass = highlight.includes(stripPunctuation(word))
            ? "text-purple"
            : undefined;
          i += 1; // petite pause entre les mots
          return (
            <span key={keyPrefix + lineIdx + wordIdx} className={colorClass}>
              {Array.from(word).map((char, charIdx) => (
                <span key={charIdx} className="letter-in" data-i={i++}>
                  {char}
                </span>
              ))}{" "}
            </span>
          );
        })}
      </div>
    ));
  };

  return (
    <div className={cn("font-bold", className)}>
      <div className="py-4">
        <div className="dark:text-white text-black leading-snug tracking-wide py-1">
          <div
            ref={mobileRef}
            className={mobileWords ? "block md:hidden" : "hidden"}
          >
            <span className="sr-only">{toPlainText(mobileWords ?? "")}</span>
            <div aria-hidden="true">{renderLines(mobileWords ?? "", "mobile")}</div>
          </div>
          <div
            ref={desktopRef}
            className={mobileWords ? "hidden md:block" : "block"}
          >
            <span className="sr-only">{toPlainText(words)}</span>
            <div aria-hidden="true">{renderLines(words, "desktop")}</div>
          </div>
        </div>
      </div>
    </div>
  );
};