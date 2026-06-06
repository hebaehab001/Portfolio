import React from "react";
import portfolioData from "../../data.json";
import SectionTitle from "../ui/SectionTitle";
import GlassEffect from "../ui/GlassEffect";
import Link from "next/link";
import PopUp from "../ui/PopUp";

export default function CoursesSection() {
  const courses = portfolioData.courses;
  return (
    <div className="pt-[3vh] w-full">
      <SectionTitle variant="teal">Courses & Internships</SectionTitle>
      <div className="flex flex-col gap-5">
        {courses.map((course, index) => (
          <GlassEffect
            variant="teal"
            key={index}
            className="flex flex-col lg:flex-row-reverse gap-2 hover:shadow-sm hover:shadow-white transition-shadow duration-300"
          >
            <div className="lg:w-[25%] text-center lg:text-right ">
              <p className="text-xl"> {course.duration}</p>
            </div>
            <div className="lg:w-[75%] gap-2 flex flex-col text-center lg:text-left">
              <h3 className="text-xl md:text-2xl font-bold">{course.role}</h3>
              <p className="text-md md:text-xl lg:ml-6">- {course.company}</p>
              <div className="flex flex-col md:flex-row md:justify-center lg:justify-start gap-2 w-full mt-2">
                <PopUp btnTitle="More Details" variant="teal">
                  <p>- Description:</p>
                  <p className="ml-6">{course.description}</p>
                </PopUp>
                {course.certificate && (
                  <GlassEffect
                    variant="teal"
                    className="md:w-max h-max cursor-pointer text-md py-2 text-center"
                  >
                    <Link
                      href={course.certificate}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Certificate
                    </Link>
                  </GlassEffect>
                )}
              </div>
            </div>
          </GlassEffect>
        ))}
      </div>
    </div>
  );
}
