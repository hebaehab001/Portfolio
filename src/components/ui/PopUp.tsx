"use client";

import React, { ReactNode, useState, useEffect } from "react";
import GlassEffect from "./GlassEffect";
import { IoClose } from "react-icons/io5";
import { createPortal } from "react-dom";

type PopUpVariant = "primary" | "purple" | "blue" | "teal" | "cyan";
interface PopUpProps {
    className?: string;
    children: ReactNode;
    btnTitle: string;
    btnFullWidth?: boolean;
    variant?: PopUpVariant;
    onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
}

export default function PopUp({
    className = "",
    children,
    btnTitle = "",
    btnFullWidth = false,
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
                    <GlassEffect
                        onClick={handleTriggerPopUp}
                        variant={variant}
                        className="flex items-center justify-center w-max py-3 px-2 before:rounded-xl rounded-xl cursor-pointer hover:opacity-80 transition-opacity"
                    >
                        <IoClose className="size-6" />
                    </GlassEffect>
                </div>
                <div className="w-full">{children}</div>
            </GlassEffect>
        </div>
    );

    return (
        <div className={className}>
            <GlassEffect
                onClick={handleTriggerPopUp}
                variant={variant}
                className={` h-max cursor-pointer py-2 text-md text-center ${btnFullWidth ? "w-full" : "md:w-max"}`}
            >
                {btnTitle}
            </GlassEffect>
            {mounted && createPortal(modalContent, document.body)}
        </div>
    );
}