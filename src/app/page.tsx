import AboutSection from "@/components/layout/AboutSection";
import ExperienceSection from "@/components/layout/ExperienceSection";
import HeroSection from "@/components/layout/HeroSection";
import SkillSection from "@/components/layout/SkillSection";
export default function Home() {
  return (
    <div className="w-[80%] mx-auto flex flex-col items-center justify-center font-sans">
      <HeroSection/>
      <AboutSection/>
      <SkillSection/>
      <ExperienceSection/>
      {/* <ProjectsSection/> */}
      {/* <ContactSection/> */}
    </div>
  );
}