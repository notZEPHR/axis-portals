"use client"

import dynamic from "next/dynamic";

export const MotionDiv = dynamic(
    () => import("motion/react").then(m => m.motion.div),
    {ssr: false}
)

export const AnimatePresence = dynamic(
    () => import("motion/react").then(m => m.AnimatePresence),
    {ssr: false}
)