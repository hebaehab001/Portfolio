import SectionTitle from "../ui/modals/SectionTitle";
import Link from "next/link";
import PopUp from "../ui/common/PopUp";
import GlassCard from "../ui/GlassEffect/GlassCard";
import GlassButton from "../ui/GlassEffect/GlassButton";
import Image from "next/image";
import PopUpDetails from "../ui/common/PopUpDetails";

export default function CoursesSection({ courses }) {
  return (
    <section className="section-padding-sm  w-full">
      <SectionTitle variant="blue">Courses & Internships</SectionTitle>
      <div className="flex flex-col gap-5">
        {courses.map((course, index) => (
          <GlassCard
            variant="blue"
            key={index}
            className="flex flex-col lg:flex-row-reverse gap-2"
          >
            <div className="lg:w-[30%] text-center lg:text-right flex flex-col gap-2">
              <p className="text-responsive-base"> {course.duration}</p>
              {course.moreDetails || course.certificate ? (
                <div className="text-responsive-sm hidden lg:flex gap-2 w-full justify-end">
                  {course.moreDetails && (
                    <PopUp
                      btnFullWidth
                      responsive
                      btnTitle="More Details"
                      variant="blue"
                      cardTitle={course.role}
                    >
                      <PopUpDetails data={course.moreDetails} variant="blue" />
                    </PopUp>
                  )}
                  {course.certificate && (
                    <GlassButton variant="blue" fullWidth responsive>
                      <Link
                        href={course.certificate}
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
            <div className="lg:w-[70%] gap-2 flex flex-col lg:justify-center text-left">
              <div className="flex gap-2 items-center">
                {course.companyImage && (
                  <Image
                    src={course.companyImage}
                    alt={course.company}
                    width={50}
                    height={60}
                    className="w-16 h-14 object-stretch rounded-lg"
                    loading="lazy"
                  />
                )}
                <div>
                  <h3 className="text-responsive-lg font-bold">
                    {course.company}
                  </h3>
                  <p className="text-responsive-sm">{course.role}</p>
                </div>
              </div>
              {course.moreDetails || course.certificate ? (
                <div className="text-responsive-sm flex flex-col md:flex-row md:justify-center lg:hidden gap-2 w-full mt-2">
                  {course.moreDetails && (
                    <PopUp
                      btnFullWidth
                      responsive
                      btnTitle="More Details"
                      variant="blue"
                      cardTitle={course.role}
                    >
                      <PopUpDetails data={course.moreDetails} variant="blue" />
                    </PopUp>
                  )}
                  {course.certificate && (
                    <GlassButton variant="blue" fullWidth responsive>
                      <Link
                        href={course.certificate}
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