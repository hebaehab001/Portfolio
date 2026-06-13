"use client";

import { ColorVariant } from "@/types/Common";
import { GlassEffectProps } from "@/types/GlassEffect";

export default function GlassEffect({
  className = "",
  children,
  variant = "primary",
  onClick,
  role,
  ...props
}: GlassEffectProps) {
  const variantStyles: Record<ColorVariant, string> = {
    primary: "to-white/5",
    purple: "to-purple-500/30",
    blue: "to-blue-500/30",
    sky: "to-sky-600/30",
    cyan: "to-cyan-600/30",
    violet: "to-violet-500/30",
  };
  const baseStyles = `text-md relative z-10 p-6 w-full bg-linear-to-b backdrop-blur-md rounded-4xl border border-white/5 before:content-[''] before:absolute before:inset-0 before:rounded-4xl before:border before:border-white/5 before:pointer-events-none ${onClick ? "cursor-pointer" : ""}`;
  const combinedClasses =
    `${baseStyles} ${variantStyles[variant]} ${className}`.trim();

  return (
    <div className={combinedClasses} onClick={onClick} {...props}>
      {children}
    </div>
  );
}