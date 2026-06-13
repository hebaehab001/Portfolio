import Link from "next/link";
import Image from "next/image";
import { TbExternalLink } from "react-icons/tb";
import SectionTitle from "../ui/modals/SectionTitle";
import { FaGithub } from "react-icons/fa";
import PopUp from "../ui/common/PopUp";
import GlassCard from "../ui/GlassEffect/GlassCard";
import GlassButton from "../ui/GlassEffect/GlassButton";
import PopUpDetails from "../ui/common/PopUpDetails";

export default function ProjectSection({ projects }) {
  return (
    <section id="projects" className="section-padding">
      <SectionTitle variant="violet">Projects</SectionTitle>
      <ul className="grid-responsive-3 gap-5 w-full">
        {projects.map((project, index) => (
          <li key={index} className="col-span-1 ">
            <GlassCard variant="violet" className="flex flex-col h-full gap-4">
              <div className="flex flex-col md:flex-row justify-between lg:items-center">
                <div className="flex gap-3 items-center">
                  <GlassButton
                    size="sm"
                    className="text-responsive-lg"
                    variant="violet"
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
                {project.moreDetails.repo || project.moreDetails.live ? (
                  <div className="absolute inset-0 bg-black/70 opacity-0 hover:opacity-100 transition-opacity rounded-lg flex-center gap-2">
                    {project.moreDetails.live && (
                      <Link
                        href={project.moreDetails.live}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <GlassButton
                          variant="violet"
                          className="text-responsive-xs flex-center gap-2"
                        >
                          Live <TbExternalLink />
                        </GlassButton>
                      </Link>
                    )}
                    {project.moreDetails.repo && (
                      <Link
                        href={project.moreDetails.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <GlassButton
                          variant="violet"
                          className="text-responsive-xs flex-center gap-2"
                        >
                          Repo <FaGithub />
                        </GlassButton>
                      </Link>
                    )}
                  </div>
                ) : null}
              </div>
              <PopUp
                cardTitle={project.name}
                btnTitle="More Details"
                variant="violet"
                btnFullWidth
              >
                <PopUpDetails data={project.moreDetails} variant="violet" />
              </PopUp>
            </GlassCard>
          </li>
        ))}
      </ul>
    </section>
  );
}