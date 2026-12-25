// 'use client'
// import dynamic from "next/dynamic";

// import HeroSequence from "./ui/HeroSequence";

// const HoloBackground = dynamic(
//   () => import("@/components/holoBackgound"),
//   { ssr: false }
// );

// const Hero = () => {
//   return (
//     <div className="pb-20 pt-25 overflow-hidden relative min-h-screen">
//       <HoloBackground />
//       {/* Background Gradient */}
//       <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black-100 z-[02] pointer-events-none" />

//       <div className="flex justify-center relative my-20 z-10">
//         <div className="w-full max-w-[94vw] flex flex-col items-center justify-center">
//           <HeroSequence
//             staticContent={
//               <div className="mx-auto max-w-[92vw] lg:max-w-[75vw] text-center font-black  leading-[1.15] tracking-tight text-[10vw] md:text-[7vw] lg:text-[6vw] dark:text-white text-black">
//                 Bonjour
//                 <br /> je m’appelle <span className="text-purple">  Eliana</span>   <br />
//                 créative <span className="text-purple"> 360°</span>

//               </div>
//             }
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Hero;


// 'use client'
// import dynamic from "next/dynamic";

// import HeroSequence from "./ui/HeroSequence";

// const HoloBackground = dynamic(
//   () => import("@/components/holoBackgound"),
//   { ssr: false }
// );

// const Hero = () => {
//   return (
//     <div className="pb-20 pt-25 overflow-hidden relative min-h-screen">
//       <HoloBackground />
//       {/* Background Gradient */}
//       <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black-100 z-[02] pointer-events-none" />

//       {/* No width limit and no centering wrapper here: HeroSequence builds its own grid,
//           which already has the same page margins as the nav bar. Any extra wrapper
//           (max-w, mx-auto, padding) would shift the text away from the nav */}
//       <div className="relative my-20 z-10">
//         <HeroSequence
//           align="left"
//           staticContent={
//             // Frozen text shown when the animation is stopped. No mx-auto here:
//             // an auto margin would center it and override the left alignment
//             <div className="text-left font-black leading-[1.15] tracking-tight text-[10vw] md:text-[7vw] lg:text-[6vw] dark:text-white text-black">
//               Bonjour
//               <br /> je m’appelle <span className="text-purple">Eliana</span>
//               <br />
//               créative <span className="text-purple">360°</span>
//             </div>
//           }
//         />
//       </div>
//     </div>
//   );
// };

// export default Hero;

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