import SectionTitle from "../ui/modals/SectionTitle";
import PopUp from "../ui/common/PopUp";
import GlassCard from "../ui/GlassEffect/GlassCard";
import Image from "next/image";
import PopUpDetails from "../ui/common/PopUpDetails";
import GlassButton from "../ui/GlassEffect/GlassButton";
import Link from "next/link";

export default function ExperienceSection({ myExperience }) {
  return (
    <section id="experience" className="section-padding w-full">
      <SectionTitle variant="blue">Experience</SectionTitle>
      <div className="flex flex-col gap-5">
        {myExperience.map((exp, index) => (
          <GlassCard
            variant="blue"
            key={index}
            className="flex flex-col lg:flex-row-reverse gap-2"
          >
            <div className="lg:w-[30%] text-center lg:text-right flex flex-col gap-2">
              <p className="text-responsive-base"> {exp.duration}</p>
              {exp.moreDetails || exp.certificate ? (
                <div className="text-responsive-sm hidden lg:flex gap-2 w-full justify-end">
                  {exp.moreDetails && (
                    <PopUp
                      btnFullWidth
                      responsive
                      btnTitle="More Details"
                      variant="blue"
                      cardTitle={exp.role}
                    >
                      <PopUpDetails data={exp.moreDetails} variant="blue" />
                    </PopUp>
                  )}
                  {exp.certificate && (
                    <GlassButton variant="blue" fullWidth responsive>
                      <Link
                        href={exp.certificate}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View Certificate
                      </Link>
                    </GlassButton>
                  )}
                </div>
              ) : null}
            </div>
            <div className="lg:w-[75%] gap-2 flex flex-col lg:justify-center text-left">
              <div className="flex gap-2 items-center">
                {exp.companyImage && (
                  <Image
                    src={exp.companyImage}
                    alt={exp.company}
                    width={50}
                    height={60}
                    className="w-16 h-14 object-stretch rounded-lg"
                    loading="lazy"
                  />
                )}
                <div>
                  <h3 className="text-responsive-lg font-bold">
                    {exp.company}
                  </h3>
                  <p className="text-responsive-sm">{exp.role}</p>
                </div>
              </div>
              {exp.moreDetails || exp.certificate ? (
                <div className="text-responsive-sm flex flex-col md:flex-row md:justify-center lg:hidden gap-2 w-full mt-2">
                  {exp.moreDetails && (
                    <PopUp
                      btnFullWidth
                      responsive
                      btnTitle="More Details"
                      variant="blue"
                      cardTitle={exp.role}
                    >
                      <PopUpDetails data={exp.moreDetails} variant="blue" />
                    </PopUp>
                  )}
                  {exp.certificate && (
                    <GlassButton variant="blue" fullWidth responsive>
                      <Link
                        href={exp.certificate}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View Certificate
                      </Link>
                    </GlassButton>
                  )}
                </div>
              ) : null}
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}