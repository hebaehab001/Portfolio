import AboutSection from "@/components/layout/AboutSection";
import CoursesSection from "@/components/layout/CoursesSection";
import ExperienceSection from "@/components/layout/ExperienceSection";
import ProjectSection from "@/components/layout/ProjectSection";
import SkillSection from "@/components/layout/SkillSection";

export default function Home() {
  return (
    <div className="w-[80%] mx-auto flex flex-col items-center justify-center gap-10 relative">
      <AboutSection/>
      <SkillSection/>
      <ExperienceSection/>
      <CoursesSection/>
      <ProjectSection/>
    </div>
  );
}