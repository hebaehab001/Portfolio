"use client";

import { useState, useEffect } from "react";
import GlassEffect from "../GlassEffect/GlassEffect";
import { IoClose } from "react-icons/io5";
import { createPortal } from "react-dom";
import GlassButton from "../GlassEffect/GlassButton";
import { PopUpProps } from "@/types/modals";

export default function PopUp({
    className = "",
    children,
    btnTitle = "",
    btnFullWidth = false,
    btnClassName = "",
    responseive = false,
    variant = "primary",
    onClick,
    ...props
}: PopUpProps) {
    const [PopUpState, setPopUpState] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setMounted(true);
    }, []);

    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === "Escape" && PopUpState) {
                setPopUpState(false);
            }
        };
        window.addEventListener("keydown", handleEscape);
        return () => window.removeEventListener("keydown", handleEscape);
    }, [PopUpState]);

    function handleTriggerPopUp() {
        setPopUpState(!PopUpState);
    }

    const modalContent = PopUpState && (
        <div
            className="fixed inset-0 top-0 z-50 flex items-center justify-center  "
            onClick={handleTriggerPopUp}
        >
            <GlassEffect
                variant={variant}
                className="h-[95vh] max-w-[80%] z-50 flex flex-col items-center px-10 py-10 overflow-y-auto "
                onClick={(e) => e.stopPropagation()}
                {...props}
            >
                <div className="flex justify-end w-full mb-6">
                    <GlassButton
                        onClick={handleTriggerPopUp}
                        variant={variant}
                        size="sm"
                        className="flex-center"
                    >
                        <IoClose className="size-6" />
                    </GlassButton>
                </div>
                <div className="w-full">{children}</div>
            </GlassEffect>
        </div>
    );

    return (
        <div className={className}>
            <GlassButton
                onClick={handleTriggerPopUp}
                variant={variant}
                responseive={responseive}
                fullWidth={btnFullWidth}
                className={btnClassName}
            >
                {btnTitle}
            </GlassButton>
            {mounted && createPortal(modalContent, document.body)}
        </div>
    );
}