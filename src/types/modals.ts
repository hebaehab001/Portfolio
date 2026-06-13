import React, { ReactNode } from "react";
import { ColorVariant } from "./Common";

export interface PopUpProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  btnTitle: string;
  cardTitle?: string;
  btnFullWidth?: boolean;
  btnClassName?: string;
  responsive?: boolean;
  variant?: ColorVariant;
}
export interface PopUpDetailsProps extends React.HTMLAttributes<HTMLDivElement> {
  data: {
    description?: string[];
    technologies?: string[];
    [key: string]: any;
  };
  variant?: ColorVariant;
}

export interface PopUpHeadingsProps extends React.HTMLAttributes<HTMLHeadingElement> {
  children: ReactNode;
  variant?: ColorVariant;
}

export interface SectionTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  children: ReactNode;
  variant?: ColorVariant;
}
