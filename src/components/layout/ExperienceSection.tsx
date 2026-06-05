import React from "react";
import portfolioData from "../../data.json";
import SectionTitle from "../ui/SectionTitle";
import GlassEffect from "../ui/GlassEffect";

export default function ExperienceSection() {
  const myExperience = portfolioData.experience;
  return (
    <div id="experience" className="pt-[20vh] w-full">
      <SectionTitle variant="teal">Experience</SectionTitle>
      <div className="flex flex-col gap-5">
        {myExperience.map((exp, index) => (
          <GlassEffect
            variant="teal"
            key={index}
            className="grid grid-cols-12 gap-5 group hover:shadow-sm  hover:shadow-white transition-shadow duration-300"
          >
            <div className="col-span-9 gap-2 flex flex-col">
              <h3 className="text-2xl font-bold">{exp.role}</h3>
              <div className="text-xl ml-6">
                <p>- {exp.company}</p>
                <div className="hidden group-hover:block text-lg">
                  <p>- Description:</p>
                  <p className="ml-6">{exp.description}</p>
                </div>
              </div>
            </div>
            <div className="col-span-3 text-right">
              <p className="text-xl "> {exp.duration}</p>
            </div>
          </GlassEffect>
        ))}
      </div>
    </div>
  );
}