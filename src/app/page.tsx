import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";
import CoursesSection from "@/components/sections/CoursesSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ProjectSection from "@/components/sections/ProjectSection";
import SkillSection from "@/components/sections/SkillSection";

export default function Home() {
  return (
    <div className="w-[80%] mx-auto flex-center flex-col gap-5 relative">
      <AboutSection/>
      <SkillSection/>
      <ExperienceSection/>
      <CoursesSection/>
      <ProjectSection/>
      <ContactSection/>
    </div>
  );
}