export type ColorVariant = "primary" | "purple" | "blue" | "sky" | "cyan" | "violet";

export const variantStyles: Record<ColorVariant, string> = {
  primary: "text-shadow-white",
  purple: "text-shadow-purple-500",
  blue: "text-shadow-blue-500",
  sky: "text-shadow-sky-600",
  violet: "text-shadow-violet-500",
  cyan: "text-shadow-cyan-600",
};