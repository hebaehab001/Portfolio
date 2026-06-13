import { GlassButtonProps } from "@/types/GlassEffect";
import GlassEffect from "./GlassEffect";
import { ColorVariant } from "@/types/Common";

export default function GlassButton({
  variant = "primary",
  children,
  onClick,
  className = "",
  size = "md",
  fullWidth = false,
  responsive = false,
  disabled = false,
  hoverable = true,
  cursorable = true,
  ...props
}: GlassButtonProps) {
  const sizeMap = {
    sm: "py-2 px-3",
    md: "py-2 px-4",
    lg: "py-3 px-6",
  };

  const variantoverStyles: Record<ColorVariant, string> = {
    primary:
      "hover:to-black/20 hover:shadow-sm hover:shadow-white/20 hover:from-white/5 ",
    purple:
      "hover:to-black/20 hover:shadow-sm hover:shadow-white/20 hover:from-purple-500/30",
    blue: "hover:to-black/20 hover:shadow-sm hover:shadow-white/20 hover:from-blue-500/30",
    sky: "hover:to-black/20 hover:shadow-sm hover:shadow-white/20 hover:from-sky-600/30",
    cyan: "hover:to-black/20 hover:shadow-sm hover:shadow-white/20 hover:from-cyan-600/30",
    violet:
      "hover:to-black/20 hover:shadow-sm hover:shadow-white/20 hover:from-violet-500/30",
  };

  return (
    <GlassEffect
      variant={variant}
      onClick={onClick}
      role="button"
      tabIndex={0}
      className={`flex-center gap-2  py-2 before:rounded-xl rounded-xl   ${sizeMap[size]} ${fullWidth ? "w-full" : "w-max"} ${hoverable ? variantoverStyles[variant] : ""} 
      ${cursorable || onClick ? "cursor-pointer" : "" }  ${responsive ? "md:w-max" : ""} ${disabled ? "opacity-50 cursor-not-allowed" : ""}  ${className}`}
      {...props}
    >
      {children}
    </GlassEffect>
  );
}