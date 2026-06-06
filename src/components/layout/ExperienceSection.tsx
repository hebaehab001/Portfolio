import React from "react";
import portfolioData from "../../data.json";
import SectionTitle from "../ui/SectionTitle";
import GlassEffect from "../ui/GlassEffect";
import PopUp from "../ui/PopUp";

export default function ExperienceSection() {
  const myExperience = portfolioData.experience;
  return (
    <div id="experience" className="pt-[15vh] lg:pt-[20vh] w-full">
      <SectionTitle variant="teal">Experience</SectionTitle>
      <div className="flex flex-col gap-5">
        {myExperience.map((exp, index) => (
          <GlassEffect
            variant="teal"
            key={index}
            className="flex flex-col md:flex-row-reverse gap-2 hover:shadow-sm hover:shadow-white transition-shadow duration-300"
          >
            <div className="md:w-[25%] text-center lg:text-right flex flex-col items-center gap-2 w-full">
              <p className="text-lg lg:text-xl "> {exp.duration}</p>
              <PopUp btnTitle="More Details" variant="teal" className="hidden md:block">
                <p>- Description:</p>
                <p className="ml-6">{exp.description}</p>
              </PopUp>
            </div>
            <div className="md:w-[75%] gap-2 flex flex-col text-center md:text-left">
              <h3 className="text-xl md:text-2xl font-bold">{exp.role}</h3>
              <p className="text-md md:text-xl md:ml-6">- {exp.company}</p>
              <PopUp btnTitle="More Details" variant="teal" className="md:hidden">
                <p>- Description:</p>
                <p className="ml-6">{exp.description}</p>
              </PopUp>
            </div>
          </GlassEffect>
        ))}
      </div>
    </div>
  );
}