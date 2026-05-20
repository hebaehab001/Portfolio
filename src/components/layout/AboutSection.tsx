import React from 'react'
import portfolioData from '../../data.json'


export default function AboutSection() {
    const about = portfolioData.about;
    return (
        <main id='about' className="h-[85vh] text-center w-full flex flex-col gap-10 items-center justify-center">
            <h1 className="text-8xl font-extrabold">
                {about.name}
            </h1>
            <p className="text-2xl max-w-6xl">
                {about.bio}
            </p>
        </main>
    )
}