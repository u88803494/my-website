"use client";

import { MotionConfig } from "framer-motion";
import React from "react";

interface MotionProviderProps {
  children: React.ReactNode;
}

/** Turns off movement for visitors who ask for reduced motion. Opacity still animates. */
const MotionProvider: React.FC<MotionProviderProps> = ({ children }) => (
  <MotionConfig reducedMotion="user">{children}</MotionConfig>
);

export default MotionProvider;
