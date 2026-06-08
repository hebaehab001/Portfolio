import { GlassButtonProps } from "@/types/GlassEffect";
import GlassEffect from "./GlassEffect";

export default function GlassButton({
    variant = "primary",
    children,
    onClick,
    className = "",
    size = "md",
    fullWidth = false,
    responseive = false,
    disabled = false,
    ...props
}: GlassButtonProps) {
    const sizeMap = {
        sm: "py-2 px-3",
        md: "py-2 px-4",
        lg: "py-3 px-6",
    };

    return (
        <GlassEffect
            variant={variant}
            onClick={onClick}
            className={`flex-center gap-2 cursor-pointer py-2 before:rounded-xl rounded-xl ${sizeMap[size]} ${fullWidth ? "w-full" : "w-max"
                }  ${responseive ? "md:w-max":""} ${disabled ? "opacity-50 cursor-not-allowed" : "hover-opacity"} ${className}`}
            {...props}
        >
            {children}
        </GlassEffect>
    );
}