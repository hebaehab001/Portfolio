import portfolioData from "../../data.json";
import SectionTitle from "../ui/modals/SectionTitle";
import Link from "next/link";
import PopUp from "../ui/common/PopUp";
import GlassCard from "../ui/GlassEffect/GlassCard";
import GlassButton from "../ui/GlassEffect/GlassButton";

export default function CoursesSection() {
  const courses = portfolioData.courses;
  return (
    <div className="section-padding-sm  w-full">
      <SectionTitle variant="teal">Courses & Internships</SectionTitle>
      <div className="flex flex-col gap-5">
        {courses.map((course, index) => (
          <GlassCard
            variant="teal"
            key={index}
            className="flex flex-col lg:flex-row-reverse gap-2"
          >
            <div className="lg:w-[25%] text-center lg:text-right ">
              <p className="text-responsive-base"> {course.duration}</p>
            </div>
            <div className="lg:w-[75%] gap-2 flex flex-col text-center lg:text-left">
              <h3 className="text-responsive-lg font-bold">{course.role}</h3>
              <p className="text-responsive-sm lg:ml-6">- {course.company}</p>
              <div className="flex flex-col md:flex-row md:justify-center lg:justify-start gap-2 w-full mt-2">
                <PopUp btnFullWidth responseive btnTitle="More Details" variant="teal">
                  <p>- Description:</p>
                  <p className="ml-6">{course.description}</p>
                </PopUp>
                {course.certificate && (
                  <GlassButton
                  variant="teal"
                  fullWidth
                  responseive
                  >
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
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
