import { PopUpDetailsProps } from "@/types/modals";
import PopUpHeadings from "./PopUpHeadings";
import GlassButton from "../GlassEffect/GlassButton";
import { TbExternalLink } from "react-icons/tb";
import { FaGithub } from "react-icons/fa";
import Link from "next/link";

export default function PopUpDetails({ data, variant }: PopUpDetailsProps) {
  return (
    <div className="flex flex-col gap-4">
      {data.freelance || data.team ? (
        <div className="flex gap-2 text-lg items-center">
          <PopUpHeadings variant={variant}>Tag :</PopUpHeadings>
          {data.freelance && (
            <GlassButton
              hoverable={false}
              cursorable={false}
              variant="blue"
              className="text-responsive-sm "
            >
              Freelance
            </GlassButton>
          )}
          {data.team && (
            <GlassButton
              hoverable={false}
              cursorable={false}
              variant="blue"
              className="text-responsive-sm "
            >
              Team
            </GlassButton>
          )}
        </div>
      ) : null}
      {data.technology && (
        <>
          <PopUpHeadings variant={variant}>Technology Stack</PopUpHeadings>
          <div className="flex flex-wrap flex-1 gap-2">
            {data.technology.map((tech, i) => (
              <GlassButton
                variant="blue"
                hoverable={false}
                cursorable={false}
                key={i}
                className="text-responsive-sm "
              >
                {tech}
              </GlassButton>
            ))}
          </div>
        </>
      )}
      {data.description && (
        <>
          <PopUpHeadings variant={variant}>Description</PopUpHeadings>
          <ul className="ml-6 text-responsive-base">
            {data.description.map((desc, index) => (
              <li className="list-disc" key={index}>
                {desc}
              </li>
            ))}
          </ul>
        </>
      )}
      {data.repo || data.live ? (
        <div className="flex gap-2 text-lg items-center">
          <PopUpHeadings variant={variant}>Links :</PopUpHeadings>
          {data.live && (
            <Link href={data.live} target="_blank" rel="noopener noreferrer">
              <GlassButton
                variant="blue"
                className="text-responsive-xs flex-center gap-2"
              >
                Live <TbExternalLink />
              </GlassButton>
            </Link>
          )}
          {data.repo && (
            <Link href={data.repo} target="_blank" rel="noopener noreferrer">
              <GlassButton
                variant="blue"
                className="text-responsive-xs flex-center gap-2"
              >
                Repo <FaGithub />
              </GlassButton>
            </Link>
          )}
        </div>
      ) : null}
    </div>
  );
}