import { ReactNode } from "react";
import { ColorVariant } from "./Common";

export interface GlassEffectProps {
  className?: string;
  children: ReactNode;
  variant?: ColorVariant;
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
}

export interface GlassCardProps {
  variant?: ColorVariant;
  children: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent) => void;
  hoverable?: boolean; 
}

export interface GlassButtonProps {
  variant?: ColorVariant;
  children?: React.ReactNode;
  onClick?: (e: React.MouseEvent) => void;
  className?: string;
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  responseive?: boolean;
  disabled?: boolean;
}
