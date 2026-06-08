"use client";

import { useState } from "react";
import Link from "next/link";
import { IoMenu } from "react-icons/io5";
import ResumeButton from "../ui/modals/ResumeButton";
import GlassButton from "../ui/GlassEffect/GlassButton";
import GlassCard from "../ui/GlassEffect/GlassCard";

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
        <GlassCard
          variant="cyan"
          className=" h-[95vh] absolute top-0 flex items-center justify-between flex-col p-10 z-40 text-xl "
        >
          <div className="flex justify-between w-full">
            <GlassButton
              variant="cyan"
              size="sm"
              className="text-shadow-cyan-600 text-shadow-md text-2xl"
            >
              H
            </GlassButton>
            <GlassButton
              onClick={handleTriggerMenu}
              variant="cyan"
              size="sm"
              className="flex-center py-3 px-2"
            >
              <IoMenu className="size-5" />
            </GlassButton>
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
          <ResumeButton fullWidth />
        </GlassCard>
      ) : (
        <GlassCard
          variant="cyan"
          className="flex justify-between items-center px-10 py-2 lg:py-4 z-40 text-2xl "
        >
            <GlassButton
              variant="cyan"
              size="sm"
              className="text-shadow-cyan-600 text-shadow-md text-2xl"
            >
              H
            </GlassButton>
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
          <GlassButton
            onClick={handleTriggerMenu}
            size="sm"
              className="flex-center lg:hidden py-4 px-2"
          >
            <IoMenu className="size-5" />
          </GlassButton>
        </GlassCard>
      )}
    </nav>
  );
}