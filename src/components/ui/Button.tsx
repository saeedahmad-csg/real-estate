"use client";

import React from "react";
import { motion } from "framer-motion";

interface ButtonProps {
  variant?: "gold" | "outline" | "glass" | "text";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}

export default function Button({
  variant = "gold",
  size = "md",
  children,
  className = "",
  onClick,
  disabled,
  type = "button",
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-sans font-medium tracking-wider uppercase transition-all duration-300 rounded-none cursor-pointer focus:outline-none";

  const sizeStyles = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3.5 text-xs sm:text-sm",
    lg: "px-10 py-5 text-sm sm:text-base",
  };

  const variantStyles = {
    gold: "bg-gold text-luxury-bg border border-gold hover:bg-gold-hover hover:border-gold-hover shadow-lg hover:shadow-gold/20 font-bold",
    outline:
      "bg-transparent text-white border border-white/20 hover:border-gold hover:text-gold hover:shadow-lg hover:shadow-gold/10",
    glass:
      "bg-white/5 backdrop-blur-md text-white border border-white/10 hover:bg-white/10 hover:border-gold/50 hover:text-gold",
    text: "bg-transparent text-white hover:text-gold px-0 py-0 border-none",
  };

  return (
    <motion.button
      whileHover={{ scale: variant === "text" ? 1.02 : 1.03 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      onClick={onClick}
      disabled={disabled}
      type={type}
    >
      {children}
    </motion.button>
  );
}
