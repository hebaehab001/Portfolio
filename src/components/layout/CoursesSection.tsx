import React from "react";
import portfolioData from "../../data.json";
import SectionTitle from "../ui/SectionTitle";
import GlassEffect from "../ui/GlassEffect";
import Link from "next/link";

export default function CoursesSection() {
  const courses = portfolioData.courses;
  return (
    <div id="experience" className="pt-[5vh] w-full">
      <SectionTitle variant="teal">Courses & Internships</SectionTitle>
      <div className="flex flex-col gap-5">
        {courses.map((course, index) => (
          <GlassEffect
            variant="teal"
            key={index}
                className="grid grid-cols-12 gap-5 group hover:shadow-sm  hover:shadow-white transition-shadow duration-300"
          >
            <div className="col-span-9 gap-2 flex flex-col">
              <h3 className="text-2xl font-bold">{course.role}</h3>
              <div className="text-xl ml-6">
                <p>- {course.company}</p>
                <div className="hidden group-hover:block text-lg">
                  <p>- Description:</p>
                  <p className="ml-6">{course.description}</p>
                </div>
              </div>
            </div>
            <div className="col-span-3 flex flex-col gap-2 items-end text-right">
              <p className="text-xl "> {course.duration}</p>
              {course.certificate && (
                <GlassEffect
                  variant="teal"
                  className="w-max h-max cursor-pointer text-md py-2"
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
          </GlassEffect>
        ))}
      </div>
    </div>
  );
}