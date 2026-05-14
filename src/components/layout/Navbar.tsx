import React from "react";
import GlassEffect from "../ui/GlassEffect";
import Link from "next/link";

export default function Navbar() {
  const navLinks = [
    { href: "/", label: "About" },
    { href: "/", label: "Skills" },
    { href: "/", label: "Experience" },
    { href: "/", label: "Projects" },
    { href: "/", label: "Contacts" }
  ];

  return (
    <nav className="sticky z-40 h-[10vh] top-5 left-[20%] w-[60%]">
      <GlassEffect className="flex justify-around text-2xl">
        {navLinks.map((link, index) => (
          <Link key={index} href={link.href}>
            <p>
              {link.label}
            </p>
          </Link>
        ))}
      </GlassEffect>
    </nav>
  );
}
