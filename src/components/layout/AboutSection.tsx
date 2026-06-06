import React from "react";
import portfolioData from "../../data.json";
import SpinStarName from "../ui/SpinStarName";

export default function AboutSection() {
  const about = portfolioData.about;
  return (
    <main
      id="about"
      className="h-[85vh] pt-[15vh] text-center w-full flex flex-col gap-10 items-center justify-center"
    >
      <SpinStarName />
      <p className="text-xl lg:text-2xl  max-w-6xl z-20">{about.bio}</p>
    </main>
  );
}