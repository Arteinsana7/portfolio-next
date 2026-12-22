"use client"
import { workExperience } from '@/data'
import React from 'react'
import { Button } from './ui/MovingBorders'
import RevealHeading from './ui/RevealHeading'

const Experience = () => {
  return (
    <div className="py-0  " id="experience">
      <RevealHeading>
        Mes <span className="text-purple ">expériences</span>
      </RevealHeading>
      <div className="w-full mt-12 grid lg:grid-cols-4 grid-cols-1 gap-10 px-10 py-10">
        {workExperience.map((card) => (
          <Button
            key={card.id}
            duration={Math.floor(Math.random() * 10000) + 10000}
            borderRadius="1.7rem"
            className="flex-1  text-white border-neutral-200 dark:border-slate-800"
          >
            <div className="flex lg:flex-row flex-col lg:items-center p-3  py-6 md:p-5 md:items-center lg:p-10 gap-2">
              <img
                src={card.thumbnail}
                alt={card.title}
                className="lg:w-32 md:w-20 w-16 lg:h-32 md:h-20 h-16 object-cover rounded-lg"
              />
              <div className="lg:ms-5">
                <h3 className="text-start text-xl md:text-2xl font-bold">
                  {card.title}
                </h3>
                <p className="text-start text-white-100 mt-3 font-semibold">
                  {card.desc}
                </p>
              </div>
            </div>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default Experience;