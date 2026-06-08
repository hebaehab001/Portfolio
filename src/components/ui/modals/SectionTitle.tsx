import { ColorVariant } from "@/types/Common";
import { SectionTitleProps } from "@/types/modals";

export default function SectionTitle({ 
    className = "",
    children,
    variant = "primary",
    ...props }: SectionTitleProps) {

    const variantStyles: Record<ColorVariant, string> = {
        primary: "text-shadow-white",
        purple: "text-shadow-purple-500",
        blue: "text-shadow-blue-500",
        teal: "text-shadow-teal-300",
        violet: "text-shadow-violet-500",
        cyan: "text-shadow-cyan-600"
    };
    const baseStyles = `text-responsive-4xl font-semibold mb-5 lg:mb-10 text-center capitalize text-white text-shadow-md`;
    const combinedClasses = `${baseStyles} ${variantStyles[variant]} ${className}`.trim();

    return (
        <h2 className={combinedClasses} {...props}>{children}</h2>
    )
}
