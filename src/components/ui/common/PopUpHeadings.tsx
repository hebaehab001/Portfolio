import { variantStyles } from "@/types/Common";
import { PopUpHeadingsProps } from "@/types/modals";

export default function PopUpHeadings({
  className = "",
  variant = "primary",
  children,
}: PopUpHeadingsProps) {
  return (
    <h4
      className={`text-responsive-xl font-bold capitalize text-white  ${className} ${variantStyles[variant]}`}
    >
      {children}
    </h4>
  );
}