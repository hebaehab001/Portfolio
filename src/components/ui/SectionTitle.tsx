import React from 'react'
import { ReactNode } from "react";

type SectionTitleVariant = "primary" | "purple" | "blue" | "teal";
interface SectionTitleProps {
    className?: string;
    children: ReactNode;
    variant?: SectionTitleVariant;
}
export default function SectionTitle({ 
    className = "",
    children,
    variant = "primary",
    ...props }: SectionTitleProps) {

    const variantStyles: Record<SectionTitleVariant, string> = {
        primary: "text-shadow-white",
        purple: "text-shadow-purple-500",
        blue: "text-shadow-blue-500",
        teal: "text-shadow-teal-300",
    };
    const baseStyles = `text-4xl md:text-5xl lg:text-6xl font-semibold mb-5 lg:mb-10 text-center capitalize text-white text-shadow-md`;
    const combinedClasses = `${baseStyles} ${variantStyles[variant]} ${className}`.trim();

    return (
        <h2 className={combinedClasses} {...props}>{children}</h2>
    )
}
