import React from "react";
import { ReactNode } from "react";

interface GlassEffectProps {
  children: ReactNode;
  className?: string;
}

export default function GlassEffect({
  className = "",
  children,
}: GlassEffectProps) {
  const baseStyles =
    "relative z-10 p-6 w-full bg-white/5 backdrop-blur-md rounded-4xl border border-white/10 before:content-[''] before:absolute before:inset-0 before:rounded-4xl before:border before:border-white/10";
  const combinedClasses = `${baseStyles} ${className}`.trim();
  
  return <div className={combinedClasses}>{children}</div>;
}
