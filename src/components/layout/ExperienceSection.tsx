import React from 'react'

export default function ExperienceSection() {
    const myExperience = [
        {
            company: 'Tech Company A',
            role: 'Software Engineer',
            duration: 'Jan 2020 - Present',
            description: 'Worked on developing and maintaining web applications using React and Node.js.'
        },
        {
            company: 'Tech Company B',
            role: 'Frontend Developer',
            duration: 'Jun 2018 - Dec 2019',
            description: 'Focused on building responsive user interfaces and improving user experience.'
        }
    ];
    return (
        <div className="min-h-[80vh] flex gap-10 w-full  flex-col  justify-center">
            <h2 className=" text-6xl font-bold leading-15 tracking-tight ">Experience</h2>
            {myExperience.map((exp, index) => (
                <div key={index} className="grid grid-cols-12 gap-5 w-full">
                    <div className="col-span-9 ">
                        <h3 className="text-2xl font-bold">{exp.role} - {exp.company}</h3>
                        <p className="text-lg mt-2">{exp.description}</p>
                    </div>
                    <div className="col-span-3 text-right">
                        <p className="text-xl text-gray-600"> • {exp.duration}</p>
                    </div>
                </div>
            ))}
        </div>
    )
}