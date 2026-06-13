import { ColorVariant, variantStyles } from "@/types/Common";
import { SectionTitleProps } from "@/types/modals";

export default function SectionTitle({
  className = "",
  children,
  variant = "primary",
  ...props
}: SectionTitleProps) {
  const baseStyles = `text-responsive-4xl font-semibold mb-5 lg:mb-10 text-center capitalize text-white text-shadow-md`;
  const combinedClasses =
    `${baseStyles} ${variantStyles[variant]} ${className}`.trim();

  return (
    <h2 className={combinedClasses} {...props}>
      {children}
    </h2>
  );
}