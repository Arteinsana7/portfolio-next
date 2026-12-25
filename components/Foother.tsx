'use client'
import { FaLocationArrow } from "react-icons/fa6";
import HoloBackground from "@/components/holoBackgound";

import { socialMedia } from "@/data";
import MagicButton from "./ui/MagicButton";
import HeroSequence from "./ui/HeroSequence";
import Image from 'next/image';

const Footer = () => {
  return (

    <footer className="w-full pt-20 pb-20 relative " id="contact">
      <HoloBackground />
      <div className="absolute inset-0 bg-gradient-to-t from-transparent to-black-100 pointer-events-none" />

      <div className="flex flex-col items-center py-4 relative z-10">
        <HeroSequence
          headingLevel="h2"
          heightClass="min-h-[50svh]"
          title="Discutons de la manière dont nous pouvons collaborer"
          description="Contactez-moi pour un projet."
          beats={["Discutons\nde la manière", "dont nous\npouvons", "Collaborer"]}
          accent={["collaborer"]}
          staticContent={
            <div className="mx-auto max-w-[92vw] lg:max-w-[75vw] text-center font-black uppercase leading-[1] tracking-tighter text-[10vw] md:text-[7vw] lg:text-[6vw] dark:text-white text-black">
              Discutons de la manière dont nous pouvons
              <span className="text-purple"> Collaborer </span>
            </div>
          }
        />

        <a className="pt-10 " href="mailto:e.arteinsana@gmail.com">
          <MagicButton
            title="Let's get in touch"
            icon={<FaLocationArrow />}
            position="right"
          />
        </a>

        <div className="flex mt-8 md:gap-3 gap-6">
          {socialMedia.map((info) => (
            <a
              key={info.id}
              href={info.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 cursor-pointer flex justify-center items-center backdrop-filter backdrop-blur-lg saturate-180 bg-opacity-75 bg-black-200 rounded-lg border border-black-300 mb-10"
            >
              <Image
                src={info.img}
                alt="icons" // Use a more descriptive alt attribute
                width={20} // Use actual dimensions or adjust as needed
                height={20}
                className="object-cover"
              />
            </a>
          ))}
        </div>
      </div>

      <div className="flex mt-16 md:flex-row flex-col justify-between items-center relative z-10">
        <p className="md:text-base text-sm md:font-normal font-light px-10">

          Build with Next.js © 2026 Eliana Yepez
        </p>
      </div>

    </footer>
  );
};

export default Footer;