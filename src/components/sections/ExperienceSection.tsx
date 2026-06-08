import portfolioData from "../../data.json";
import SectionTitle from "../ui/modals/SectionTitle";
import PopUp from "../ui/common/PopUp";
import GlassCard from "../ui/GlassEffect/GlassCard";

export default function ExperienceSection() {
  const myExperience = portfolioData.experience;
  return (
    <div id="experience" className="section-padding w-full">
      <SectionTitle variant="teal">Experience</SectionTitle>
      <div className="flex flex-col gap-5">
        {myExperience.map((exp, index) => (
          <GlassCard
            variant="teal"
            key={index}
            className="flex flex-col md:flex-row-reverse gap-2"
          >
            <div className="w-full md:w-[30%] text-center md:text-right flex flex-col md:items-end gap-2 ">
              <p className="text-responsive-base"> {exp.duration}</p>
              <PopUp btnFullWidth responseive btnTitle="More Details" variant="teal" className="hidden md:block">
                <p>- Description:</p>
                <p className="ml-6">{exp.description}</p>
              </PopUp>
            </div>
            <div className="w-full md:w-[70%] gap-2 flex flex-col text-center md:text-left">
              <h3 className="text-responsive-lg font-bold">{exp.role}</h3>
              <p className="text-responsive-sm md:ml-6">- {exp.company}</p>
              <PopUp btnFullWidth responseive btnTitle="More Details" variant="teal" className="md:hidden">
                <p>- Description:</p>
                <p className="ml-6">{exp.description}</p>
              </PopUp>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}