import React from 'react'
import GlassEffect from '../ui/GlassEffect'

export default function HeroSection() {
  return (
      <main className="h-[90vh] flex gap-10 text-center w-full max-w-3xl flex-col items-center justify-center">
          <h1 className=" text-8xl font-bold leading-15 tracking-tight ">
              Heba Ehab
          </h1>
          <p className=" text-3xl font-semibold leading-10 tracking-tight ">
              I am a Software Engineer with a strong foundation in computer science principles, system design, and full-stack development.
          </p>
          <div className='flex gap-5'>
          <GlassEffect className='flex items-center justify-center text-2xl w-max px-10 py-4 cursor-pointer '>
            Hire Me
          </GlassEffect>
          <GlassEffect className='flex items-center justify-center text-2xl w-max px-10 py-4 cursor-pointer '>
            Resume
          </GlassEffect>
          </div>
      </main>
  )
}
