"use client";

import { useState } from "react";
import { TbDownload, TbCheck } from "react-icons/tb";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { downloadResume } from "@/lib/downloadHandler";
import GlassButton from "../GlassEffect/GlassButton";
import { GlassButtonProps } from "@/types/GlassEffect";

export default function ResumeButton({
  variant = "primary",
  onClick,
  className = "",
  size = "md",
  fullWidth = false,
  responsive = false,
  disabled = false,
  ...props
}: GlassButtonProps) {
  const [downloadState, setDownloadState] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  async function handleResumeDownload() {
    setDownloadState("loading");
    const success = await downloadResume();

    if (success) {
      setDownloadState("success");
      setTimeout(() => {
        setDownloadState("idle");
      }, 4000);
    } else {
      setDownloadState("error");
      setTimeout(() => {
        setDownloadState("idle");
      }, 4000);
    }
  }

  const getButtonIcon = () => {
    switch (downloadState) {
      case "loading":
        return <AiOutlineLoading3Quarters className="animate-spin" />;
      case "success":
        return <TbCheck className="text-green-600" />;
      case "error":
        return <TbDownload className="text-red-500" />;
      default:
        return <TbDownload />;
    }
  };

  const getButtonText = () => {
    switch (downloadState) {
      case "loading":
        return "Downloading...";
      case "success":
        return "Downloaded";
      case "error":
        return "Failed";
      default:
        return "Resume";
    }
  };

  return (
    <GlassButton
      onClick={handleResumeDownload}
      variant="cyan"
      responsive={responsive}
      fullWidth={fullWidth}
      className={`text-2xl flex-center gap-2 ${downloadState === "loading" ? "opacity-75" : ""} ${className}`}
    >
      {getButtonIcon()} {getButtonText()}
    </GlassButton>
  );
}