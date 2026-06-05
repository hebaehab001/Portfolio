import React from "react";
import GlassEffect from "../ui/GlassEffect";
import Link from "next/link";
import { TbDownload } from "react-icons/tb";

export default function Navbar() {

  const navLinks = [
    { href: "/", label: "About" },
    { href: "/#skills", label: "Skills" },
    { href: "/#experience", label: "Experience" },
    { href: "/#projects", label: "Projects" },
    { href: "/#contacts", label: "Contacts" },
  ];

  return (
    <nav className="sticky z-30 top-5 left-[10%] w-[80%]">
      <GlassEffect className="flex justify-between items-center px-10 py-4 z-40 text-2xl">
        <p>Portfolio</p>
        <div className="flex gap-10">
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
        <GlassEffect
          className="text-2xl flex gap-2 items-center justify-center w-max cursor-pointer py-2"
        >
          <TbDownload /> Resume
        </GlassEffect>
      </GlassEffect>
    </nav>
  );
}