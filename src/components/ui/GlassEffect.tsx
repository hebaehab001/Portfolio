import React from "react";
import { ReactNode } from "react";

type GlassEffectVariant = "primary" | "purple" | "blue" | "teal";
interface GlassEffectProps {
  className?: string;
  children: ReactNode;
  variant?: GlassEffectVariant;
}
export default function GlassEffect({
  className = "",
  children,
  variant = "primary",
  ...props
}: GlassEffectProps) {

  const variantStyles: Record<GlassEffectVariant, string> = {
    primary: "to-white/5",
    purple: "to-purple-500/30",
    blue: "to-blue-500/30",
    teal: "to-teal-300/30",
  };
  const baseStyles = `relative z-10 p-6 w-full bg-linear-to-b backdrop-blur-md rounded-4xl border border-white/5 before:content-[''] before:absolute before:inset-0 before:rounded-4xl before:border before:border-white/5 before:pointer-events-none`;
  const combinedClasses =`${baseStyles} ${variantStyles[variant]} ${className}`.trim();

  return (
    <div className={combinedClasses} {...props}>
      {children}
    </div>
  );
}