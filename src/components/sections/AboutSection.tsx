import portfolioData from "../../data.json";
import SpinStarName from "../ui/modals/SpinStarName";

export default function AboutSection() {
  const about = portfolioData.about;
  return (
    <main
      id="about"
      className="h-[80vh] section-padding text-center w-full flex-center flex-col gap-5 md:gap-10 "
    >
      <SpinStarName />
      <p className="text-responsive-lg max-w-6xl z-20">{about.bio}</p>
    </main>
  );
}