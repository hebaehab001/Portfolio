"use client";

import Link from "next/link";
import { IoMenu } from "react-icons/io5";
import ResumeButton from "../ui/modals/ResumeButton";
import GlassButton from "../ui/GlassEffect/GlassButton";
import GlassCard from "../ui/GlassEffect/GlassCard";
import { useState, useEffect } from "react";

const navLinks = [
  { href: "/", section: "about", label: "About" },
  { href: "/#skills", section: "skills", label: "Skills" },
  { href: "/#experience", section: "experience", label: "Experience" },
  { href: "/#projects", section: "projects", label: "Projects" },
  { href: "/#contacts", section: "contacts", label: "Contacts" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("about");
  const [menuState, setmenuState] = useState(false);

  function handleTriggerMenu() {
    setmenuState(!menuState);
  }

  useEffect(() => {
    const sections = document.querySelectorAll("[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            console.log(entry.target.id);
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: "-100px 0px -50% 0px",
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="sticky z-30 top-5 left-[10%] w-[80%]">
      {menuState ? (
        <GlassCard
          hoverable={false}
          variant="cyan"
          className="h-[95vh] absolute top-0 flex justify-between items-center flex-col spacing-lg z-40 text-xl"
          role="navigation"
          aria-label="Mobile navigation menu"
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
                key={index}
                href={link.href}
                onClick={() => setmenuState(false)}
                className={`
                  duration-300 cursor-pointer relative transition-all 
                ${
                  activeSection === link.section
                    ? " [text-shadow:0_0_10px_#0891B2,0_0_20px_#0891B2,0_0_30px_#0891B2,0_0_40px_#0891B2]"
                    : " hover:scale-105 hover:[text-shadow:0_0_20px_#0891B2,0_0_30px_#0891B2,0_0_40px_#0891B2,0_0_50px_#0891B2]"
                }`}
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
          hoverable={false}
          className="flex justify-between items-center px-10 py-2 lg:py-4 z-40 text-2xl"
          role="navigation"
          aria-label="Main navigation"
        >
          <GlassButton
            variant="cyan"
            size="sm"
            className="text-shadow-cyan-600 text-shadow-md text-2xl"
          >
            H
          </GlassButton>
          <div className="gap-10 hidden lg:flex ">
            {navLinks.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                className={`
                  duration-300 cursor-pointer relative transition-all 
                ${
                  activeSection === link.section
                    ? " [text-shadow:0_0_10px_#0891B2,0_0_20px_#0891B2,0_0_30px_#0891B2,0_0_40px_#0891B2]"
                    : " hover:scale-105 hover:[text-shadow:0_0_20px_#0891B2,0_0_30px_#0891B2,0_0_40px_#0891B2,0_0_50px_#0891B2]"
                }`}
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