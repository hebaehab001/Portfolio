import React, { ReactNode} from "react";
import { ColorVariant } from "./Common";

export interface PopUpProps {
  className?: string;
  children: ReactNode;
  btnTitle: string;
  btnFullWidth?: boolean;
  btnClassName?: string;
  responseive?: boolean;
  variant?: ColorVariant;
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
}

export interface SectionTitleProps {
  className?: string;
  children: ReactNode;
  variant?: ColorVariant;
}