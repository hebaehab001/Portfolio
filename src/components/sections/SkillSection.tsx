import portfolioData from "../../data.json";
import { getIcon } from "../../lib/iconMap";
import SectionTitle from "../ui/modals/SectionTitle";
import GlassCard from "../ui/GlassEffect/GlassCard";
import GlassButton from "../ui/GlassEffect/GlassButton";

export default function SkillSection() { 
  const skills = portfolioData.skills;
  return (
    <div id="skills" className="section-padding">
      <SectionTitle variant="purple">Skills & technologies</SectionTitle>
      <div className="grid-responsive-2">
        {skills.map((skill, index) => (
          <GlassCard variant="purple" key={index} className="col-span-1">
            <h3 className="text-responsive-xl capitalize font-bold mb-4">{skill.name}</h3>
            <ul className="font-semibold flex flex-wrap gap-2 lg:gap-4 ">
              {skill.subSkill.map((subskill, index) => {
                const IconComponent = getIcon(subskill.icon);
                return (
                  <li key={index}>
                    <GlassButton
                      variant="purple"
                      className="text-responsive-sm flex-center gap-2"
                    >
                      {IconComponent && <IconComponent />}
                      {subskill.name}
                    </GlassButton>
                  </li>
                );
              })}
            </ul>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}