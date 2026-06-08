import Link from "next/link";
import Image from "next/image";
import { TbExternalLink } from "react-icons/tb";
import portfolioData from "../../data.json";
import SectionTitle from "../ui/modals/SectionTitle";
import { FaGithub } from "react-icons/fa";
import PopUp from "../ui/common/PopUp";
import GlassCard from "../ui/GlassEffect/GlassCard";
import GlassButton from "../ui/GlassEffect/GlassButton";

export default function ProjectSection() {
  const projects = portfolioData.projects;
  return (
    <div id="projects" className="section-padding">
      <SectionTitle variant="blue">Projects</SectionTitle>
      <ul className="grid-responsive-3 gap-5 w-full">
        {projects.map((project, index) => (
          <li key={index} className="col-span-1 ">
            <GlassCard variant="blue" className="flex flex-col h-full gap-4">
              <div className="flex flex-col md:flex-row justify-between lg:items-center">
                <div className="flex gap-3 items-center">
                  <GlassButton
                    size="sm"
                    className="text-responsive-lg"
                    variant="blue"
                  >
                    {index + 1}
                  </GlassButton>
                  <h2 className="text-responsive-xl font-bold leading-10 tracking-tight ">
                    {project.name}
                  </h2>
                </div>
              </div>
              <div className="relative h-50 ">
                <Image
                  src={project.image}
                  alt={project.name}
                  width={600}
                  height={280}
                  loading="lazy"
                  className="rounded-lg h-full border-2 border-gray-300"
                />
                <div className="absolute inset-0 bg-black/70 opacity-0 hover:opacity-100 transition-opacity rounded-lg flex-center gap-2">
                  <Link
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GlassButton
                      variant="blue"
                      className="text-responsive-xs flex-center gap-2"
                    >
                      Live <TbExternalLink />
                    </GlassButton>
                  </Link>
                  <Link
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GlassButton
                      variant="blue"
                      className="text-responsive-xs flex-center gap-2"
                    >
                      Repo <FaGithub />
                    </GlassButton>
                  </Link>
                </div>
              </div>
              <PopUp btnTitle="More Details" variant="blue" btnFullWidth>
                <div className="flex gap-2 text-lg items-center">
                  {project.freelance && (
                    <GlassButton
                      variant="blue"
                      className="text-responsive-sm "
                    >
                      Freelance
                    </GlassButton>
                  )}
                  {project.team && (
                    <GlassButton
                      variant="blue"
                      className="text-responsive-sm "
                    >
                      Team
                    </GlassButton>
                  )}
                </div>
                <div className="flex flex-wrap flex-1 gap-2">
                  {project.technology.map((tech, i) => (
                    <GlassButton
                      variant="blue"
                      key={i}
                      className="text-responsive-sm "
                    >
                      {tech}
                    </GlassButton>
                  ))}
                </div>
                <ul>
                  <h3 className="text-responsive-base">Description :</h3>
                  {project.description.map((desc, i) => (
                    <li className="list-disc ml-8 text-responsive-sm" key={i}>
                      {desc}
                    </li>
                  ))}
                </ul>
              </PopUp>
            </GlassCard>
          </li>
        ))}
      </ul>
    </div>
  );
}