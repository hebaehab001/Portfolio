import { GlassCardProps } from "@/types/GlassEffect";
import GlassEffect from "./GlassEffect";

export default function GlassCard({
    variant = "primary",
    children,
    className = "",
    onClick,
    hoverable = true,
    ...props
}: GlassCardProps) {
    return (
        <GlassEffect
            variant={variant}
            onClick={onClick}
            className={`${hoverable ? 'card-hover' : ''} ${className}`}
            {...props}
        >
            {children}
        </GlassEffect>
    );
}