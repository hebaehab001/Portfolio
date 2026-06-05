import React from "react";
import GlassEffect from "../ui/GlassEffect";
import portfolioData from "../../data.json";
import { getIcon } from "../../lib/iconMap";
import SectionTitle from "../ui/SectionTitle";

export default function SkillSection() {
  const skills = portfolioData.skills;
  return (
      <div id="skills" className="pt-[20vh]">
      <SectionTitle variant="purple">Skills & technologies</SectionTitle>
      <div className="grid grid-cols-2 gap-5 w-full">
        {skills.map((skill, index) => (
          <GlassEffect variant="purple" key={index} className="col-span-1">
            <h3 className="text-3xl capitalize font-bold mb-4">{skill.name}</h3>
            <ul className="text-left font-semibold flex gap-4 flex-wrap">
              {skill.subSkill.map((subskill, index) => {
                const IconComponent = getIcon(subskill.icon);
                return (
                  <li key={index}>
                    <GlassEffect
                      variant="purple"
                      className="text-lg flex items-center justify-center w-max px-4 py-2 gap-2"
                    >
                      {IconComponent && <IconComponent />}
                      {subskill.name}
                    </GlassEffect>
                  </li>
                );
              })}
            </ul>
          </GlassEffect>
        ))}
      </div>
    </div>
  );
}