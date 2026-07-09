"use client";

import { motion, type Variants } from "framer-motion";
import type { CSSProperties, ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

const directionOffset: Record<
  "up" | "left" | "right" | "none",
  { x: number; y: number }
> = {
  up: { x: 0, y: 24 },
  left: { x: -24, y: 0 },
  right: { x: 24, y: 0 },
  none: { x: 0, y: 0 },
};

type FadeInProps = {
  children: ReactNode;
  direction?: "up" | "left" | "right" | "none";
  delay?: number;
  className?: string;
  style?: CSSProperties;
};

export const FadeIn = ({
  children,
  direction = "up",
  delay = 0,
  className,
  style,
}: FadeInProps) => {
  const offset = directionOffset[direction];

  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, x: offset.x, y: offset.y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
};

const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: EASE },
  },
};

type StaggerContainerProps = {
  children: ReactNode;
  className?: string;
};

export const StaggerGrid = ({ children, className }: StaggerContainerProps) => (
  <motion.div
    className={className}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: false, amount: 0.15 }}
    variants={staggerContainerVariants}
  >
    {children}
  </motion.div>
);

export const StaggerItem = ({ children, className }: StaggerContainerProps) => (
  <motion.div className={className} variants={staggerItemVariants}>
    {children}
  </motion.div>
);
