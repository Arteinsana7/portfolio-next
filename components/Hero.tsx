

'use client'
import dynamic from "next/dynamic";

import HeroSequence from "./ui/HeroSequence";

const HoloBackground = dynamic(
  () => import("@/components/holoBackgound"),
  { ssr: false }
);

const Hero = () => {
  return (
    <div className="pb-20 pt-25 overflow-hidden relative min-h-screen">
      <HoloBackground />
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black-100 z-[02] pointer-events-none" />

      {/* No width limit and no centering wrapper here: HeroSequence builds its own grid,
          which already has the same page margins as the nav bar.
          Space above the text: mt-20 on phones, mt-32 from md up (higher number = lower text) */}
      <div className="relative mt-20 md:mt-32 mb-20 z-10">
        <HeroSequence
          align="left"
          // Column 6 of 12 (from md up): the text covers 7 columns
          startCol={6}
          staticContent={
            // Frozen text shown when the animation is stopped. It starts at the same column as the
            // animated text, with sizes matching the animated version
            <div className="text-left font-black leading-[1.15] tracking-tight text-[10vw] md:text-[4.6vw] lg:text-[4.2vw] dark:text-white text-black">
              Bonjour
              <br /> je m’appelle <span className="text-purple">Eliana</span>
              <br />
              créative <span className="text-purple">360°</span>
            </div>
          }
        />
      </div>
    </div>
  );
};

export default Hero;