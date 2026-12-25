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

      <div className="flex justify-center relative my-20 z-10">
        <div className="w-full max-w-[94vw] flex flex-col items-center justify-center">
          <HeroSequence
            staticContent={
              <div className="mx-auto max-w-[92vw] lg:max-w-[75vw] text-center font-black uppercase leading-[1.15] tracking-tight text-[10vw] md:text-[7vw] lg:text-[6vw] dark:text-white text-black">
                Bonjour
                <br /> je m’appelle <span className="text-purple">  Eliana</span>   <br /> Je suis
                créative <span className="text-purple"> 360°</span>

              </div>
            }
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;


