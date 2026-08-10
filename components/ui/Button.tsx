"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { ReactNode } from "react";

type ButtonProps = Omit<HTMLMotionProps<"button">, "children"> & {
  children: ReactNode;
  variant?: "primary" | "secondary";
};

export default function Button({
  children,
  variant = "primary",
  className = "",
  ...rest
}: ButtonProps) {
  const primary =
    "gradient-bg text-white shadow-[0_8px_30px_rgba(139,92,246,0.35)] hover:shadow-[0_8px_40px_rgba(139,92,246,0.5)]";

  const secondary =
    "border border-white/15 bg-white/5 text-white hover:border-white/25 hover:bg-white/10";

  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={`rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 sm:px-7 sm:py-3.5 ${
        variant === "primary" ? primary : secondary
      } ${className}`}
      {...rest}
    >
      {children}
    </motion.button>
  );
}