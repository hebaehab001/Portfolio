import { getIcon } from "../../lib/iconMap";
import SectionTitle from "../ui/modals/SectionTitle";
import GlassCard from "../ui/GlassEffect/GlassCard";
import GlassButton from "../ui/GlassEffect/GlassButton";

export default function SkillSection({ skills }) {
  return (
    <section id="skills" className="section-padding">
      <SectionTitle variant="sky">Skills & technologies</SectionTitle>
      <div className="grid-responsive-2">
        {skills.map((skill, index) => (
          <GlassCard variant="sky" key={index} className="col-span-1">
            <h3 className="text-responsive-lg capitalize font-bold mb-4">
              {skill.name}
            </h3>
            <ul className="font-semibold flex flex-wrap gap-2 lg:gap-4 ">
              {skill.subSkill.map((subskill, index) => {
                const IconComponent = getIcon(subskill.icon);
                return (
                  <li key={index}>
                    <GlassButton
                      variant="sky"
                      hoverable={false}
                      cursorable={false}
                      className="text-responsive-xs flex-center gap-2 "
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
    </section>
  );
}