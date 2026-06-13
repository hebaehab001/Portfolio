import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";
import CoursesSection from "@/components/sections/CoursesSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ProjectSection from "@/components/sections/ProjectSection";
import SkillSection from "@/components/sections/SkillSection";
import { ErrorBoundary } from "@/components/common/ErrorBoundary";
import portfolioData from "../data.json";

export default function Home() {
  const data = portfolioData;

  return (
    <div className="w-[80%] mx-auto flex-center flex-col gap-5 relative">
      <ErrorBoundary>
        <AboutSection about={data.about} />
        {data.skills && Object.keys(data.skills).length > 0 && (
          <SkillSection skills={data.skills} />
        )}
        {data.experience && Object.keys(data.experience).length > 0 && (
          <ExperienceSection myExperience={data.experience} />
        )}
        {data.courses && Object.keys(data.courses).length > 0 && (
          <CoursesSection courses={data.courses} />
        )}
        {data.projects && Object.keys(data.projects).length > 0 && (
          <ProjectSection projects={data.projects} />
        )}
        {data.contact && Object.keys(data.contact).length > 0 && (
          <ContactSection contact={data.contact} />
        )}
      </ErrorBoundary>
    </div>
  );
}