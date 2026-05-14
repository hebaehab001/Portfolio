import AboutSection from "@/components/layout/AboutSection";
import HeroSection from "@/components/layout/HeroSection";
export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center font-sans">
      <HeroSection/>
      <AboutSection/>
    </div>
  );
}