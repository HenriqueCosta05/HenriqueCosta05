"use client";

import { MotionConfig as FramerMotionConfig } from "framer-motion";
import { MotionConfig } from "motion/react";

export default function MotionProvider({ children }: { children: React.ReactNode }) {
    return (
        <FramerMotionConfig reducedMotion="user">
            <MotionConfig reducedMotion="user">{children}</MotionConfig>
        </FramerMotionConfig>
    );
}
