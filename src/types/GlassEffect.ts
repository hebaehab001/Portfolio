import { ReactNode } from "react";
import { ColorVariant } from "./Common";

export interface GlassEffectProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: ColorVariant;
}

export interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: ColorVariant;
  children: React.ReactNode;
  hoverable?: boolean;
}

export interface GlassButtonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: ColorVariant;
  children?: React.ReactNode;
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  responsive?: boolean;
  disabled?: boolean;
  hoverable?: boolean;
  cursorable?: boolean;
}
