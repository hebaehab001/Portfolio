"use client";

import React, { useState } from "react";
import GlassEffect from "../ui/GlassEffect";
import Link from "next/link";
import { IoMenu } from "react-icons/io5";
import ResumeButton from "../ui/ResumeButton";

const navLinks = [
  { href: "/", label: "About" },
  { href: "/#skills", label: "Skills" },
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
  { href: "/#contacts", label: "Contacts" },
];

export default function Navbar() {
  const [menuState, setmenuState] = useState(false);

  function handleTriggerMenu() {
    setmenuState(!menuState);
  }

  return (
    <nav className="sticky z-30 top-5 left-[10%] w-[80%]">
      {menuState ? (
        <GlassEffect
          variant="cyan"
          className=" h-[95vh] absolute top-0 flex flex-col justify-between items-center px-10 py-10 z-40 text-2xl "
        >
          <div className="flex justify-between w-full">
            <GlassEffect
              variant="cyan"
              className="w-max py-2 px-3 before:rounded-xl rounded-xl text-shadow-cyan-600 text-shadow-md "
            >
              H
            </GlassEffect>
            <GlassEffect
              onClick={handleTriggerMenu}
              variant="cyan"
              className=" flex  items-center justify-center w-max py-3 px-2 before:rounded-xl rounded-xl"
            >
              <IoMenu className="size-6.5" />
            </GlassEffect>
          </div>
          <div className="gap-10 flex flex-col items-center">
            {navLinks.map((link, index) => (
              <Link
                className="hover:text-shadow-md text-shadow-white/30 cursor-pointer"
                key={index}
                href={link.href}
                onClick={() => setmenuState(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <ResumeButton/>
        </GlassEffect>
      ) : (
        <GlassEffect
          variant="cyan"
          className="flex justify-between items-center px-10 py-2 lg:py-4 z-40 text-2xl "
        >
          <GlassEffect
            variant="cyan"
            className="w-max py-2 px-3 before:rounded-xl rounded-xl text-shadow-cyan-600 text-shadow-md "
          >
            H
          </GlassEffect>
          <div className="gap-10 hidden lg:flex">
            {navLinks.map((link, index) => (
              <Link
                className="hover:text-shadow-md text-shadow-white/30 cursor-pointer"
                key={index}
                href={link.href}
              >
                {link.label}
              </Link>
            ))}
          </div>
            <ResumeButton className="hidden lg:flex w-max" />
          <GlassEffect
            onClick={handleTriggerMenu}
            className=" flex lg:hidden items-center justify-center w-max py-3 px-2 before:rounded-xl rounded-xl"
          >
            <IoMenu className="size-6.5" />
          </GlassEffect>
        </GlassEffect>
      )}
    </nav>
  );
}