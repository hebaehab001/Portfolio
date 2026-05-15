import React from 'react'
import GlassEffect from '../ui/GlassEffect'

export default function SkillSection() {
    const skills = {
        frontend: [
            { name: 'HTML', icon: 'frontend-icon' },
            { name: 'CSS', icon: 'frontend-icon' },
            { name: 'JavaScript', icon: 'frontend-icon' },
            { name: 'React', icon: 'frontend-icon' },
            { name: 'Next.js', icon: 'frontend-icon' }
        ],
        backend: [
            { name: 'Node.js', icon: 'backend-icon' },
            { name: 'Python', icon: 'backend-icon' }
        ],
        database: [
            { name: 'MongoDB', icon: 'database-icon' },
            { name: 'MySQL', icon: 'database-icon' }
        ],
        tools: [
            { name: 'Git', icon: 'tools-icon' },
            { name: 'Docker', icon: 'tools-icon' }
        ]
    };
    return (
        <div className="min-h-[80vh] flex gap-10 w-full  flex-col  justify-center">
            <h2 className=" text-6xl font-bold leading-15 tracking-tight ">
                skills
            </h2>
            <div className='grid grid-cols-2 gap-5 w-full'>
                <GlassEffect className='col-span-1 text-2xl  px-10 py-4  '>
                    <h2 className=" text-4xl font-bold leading-15 tracking-tight ">
                        Frontend
                    </h2>
                    <ul className='text-left text-2xl font-semibold leading-10 tracking-tight flex gap-4 flex-wrap'>
                        {skills.frontend.map((skill, index) => (
                            <li key={index}><GlassEffect className='inline-flex items-center justify-center text-2xl w-max px-4 py-2 '> {skill.icon} {skill.name} </GlassEffect>
                            </li>
                        ))}
                    </ul>
                </GlassEffect>
                <GlassEffect className='col-span-1 text-2xl px-10 py-4  '>
                    <h2 className=" text-4xl font-bold leading-15 tracking-tight ">
                        backend
                    </h2>
                    <ul className='text-left text-2xl font-semibold leading-10 tracking-tight flex gap-4 flex-wrap'>
                        {skills.backend.map((skill, index) => (
                            <li key={index}><GlassEffect className='inline-flex items-center justify-center text-2xl w-max px-4 py-2 '> {skill.icon} {skill.name} </GlassEffect>
                            </li>
                        ))}
                    </ul>
                </GlassEffect>
                <GlassEffect className='col-span-1 text-2xl px-10 py-4  '>
                    <h2 className=" text-4xl font-bold leading-15 tracking-tight ">
                        DataBase
                    </h2>
                    <ul className='text-left text-2xl font-semibold leading-10 tracking-tight flex gap-4 flex-wrap'>
                        {skills.database.map((skill, index) => (
                            <li key={index}><GlassEffect className='inline-flex items-center justify-center text-2xl w-max px-4 py-2 '> {skill.icon} {skill.name} </GlassEffect>
                            </li>
                        ))}
                    </ul>
                </GlassEffect>
                <GlassEffect className='col-span-1 text-2xl px-10 py-4  '>
                    <h2 className=" text-4xl font-bold leading-15 tracking-tight ">
                        Tools
                    </h2>
                    <ul className='text-left text-2xl font-semibold leading-10 tracking-tight flex gap-4 flex-wrap'>
                        {skills.tools.map((skill, index) => (
                            <li key={index}><GlassEffect className='inline-flex items-center justify-center text-2xl w-max px-4 py-2 '> {skill.icon} {skill.name} </GlassEffect>
                            </li>
                        ))}
                    </ul>
                </GlassEffect>
            </div>
        </div>
    )
}
