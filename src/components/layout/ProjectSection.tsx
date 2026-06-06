import React from "react";
import GlassEffect from "../ui/GlassEffect";
import Link from "next/link";
import Image from "next/image";
import { TbExternalLink } from "react-icons/tb";
import portfolioData from "../../data.json";
import SectionTitle from "../ui/SectionTitle";
import { FaGithub } from "react-icons/fa";
import PopUp from "../ui/PopUp";

export default function ProjectSection() {
  const projects = portfolioData.projects;
  return (
    <div id="projects" className="pt-[15vh] lg:pt-[20vh]">
      <SectionTitle variant="blue">Projects</SectionTitle>
      <ul className="grid grid-cols-1 lg:grid-cols-2 gap-5 w-full">
        {projects.map((project, index) => (
          <li key={index} className="col-span-1 text-2xl ">
            <GlassEffect variant="blue" className="flex flex-col h-full gap-4 ">
              <div className="flex flex-col md:flex-row justify-between lg:items-center">
                <div className="flex gap-5 items-center">
                  <GlassEffect className="w-max text-lg md:text-xl py-2 px-4 md:px-6 md:py-4" variant="blue">
                    {index + 1}
                  </GlassEffect>
                  <h2 className=" text-2xl md:text-3xl font-bold leading-15 tracking-tight ">
                    {project.name}
                  </h2>
                </div>
                
              </div>
              <div className="relative h-50 md:h-70">
                <Image
                  src={project.image}
                  alt={project.name}
                  width={600}
                  height={280}
                  className="rounded-lg h-full border-2 border-gray-300"
                />
                <div className="absolute inset-0 bg-black/70 opacity-0 hover:opacity-100 transition-opacity rounded-lg flex  items-center justify-center gap-2">
                  <Link
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GlassEffect
                      variant="blue"
                                    className="cursor-pointer py-2 h-max text-lg flex gap-2 items-center"
                    >
                      Live <TbExternalLink />
                    </GlassEffect>
                  </Link>
                  <Link
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GlassEffect
                      variant="blue"
                                    className="cursor-pointer py-2 h-max text-lg flex gap-2 items-center"
                    >
                      Repo <FaGithub />
                    </GlassEffect>
                  </Link>
                </div>
              </div>
              <PopUp btnTitle="More Details" variant="blue" btnFullWidth>
                <div className="flex gap-2 text-lg items-center">
                  {project.freelance && (
                    <GlassEffect
                      variant="blue"
                      className="cursor-pointer w-max py-2"
                    >
                      Freelance
                    </GlassEffect>
                  )}
                  {project.team && (
                    <GlassEffect
                      variant="blue"
                      className="cursor-pointer w-max py-2"
                    >
                      Team
                    </GlassEffect>
                  )}
                </div>
              <div className="flex flex-wrap flex-1 gap-2">
                {project.technology.map((tech, i) => (
                  <GlassEffect
                    variant="blue"
                    key={i}
                    className="w-max h-max py-2 text-lg"
                  >
                    {tech}
                  </GlassEffect>
                ))}
              </div>
              <ul className="text-2xl">
                <h3>Description :</h3>
                {project.description.map((desc, i) => (
                    <li className="list-disc ml-8 text-lg" key={i}>
                    {desc}
                  </li>
                ))}
              </ul>
                </PopUp>
            </GlassEffect>
          </li>
        ))}
      </ul>
    </div>
  );
}