// components/Buttons.tsx
import type { ButtonHTMLAttributes } from "react";
import { type ReactNode, forwardRef } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";

interface BaseButtonProps {
  children: ReactNode;
  className?: string;
  variant?: "green" | "transparent";
  size?: "sm" | "md" | "lg" | "xl";
}

const sizeStyles = {
  sm: "px-4 py-2 text-sm ",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
  xl: "px-12 py-5 text-xl",
} as const;

type MotionButtonProps = Omit<HTMLMotionProps<"button">, "ref"> &
  Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    keyof HTMLMotionProps<"button">
  >;

const Button = forwardRef<
  HTMLButtonElement,
  BaseButtonProps & MotionButtonProps
>(
  (
    { children, className = "", variant = "green", size = "md", ...props },
    ref,
  ) => {
    const baseClasses = `font-serif font-light tracking-normal border-0 uppercase transition-all duration-300 ease-out hover:duration-200 relative overflow-hidden ${sizeStyles[size]}`;

    const greenClasses = `bg-cognac-green text-cognac-bg/90 hover:bg-[var(--color-cognac-green-glow)] border-[1px] rounded-md md:border-cognac-green/50 shadow-green-shimmer hover:shadow-[0_0_40px_rgba(0,255,0,0.5)] backdrop-blur-sm cursor-pointer`;

    const transparentClasses = `bg-transparent text-cognac-pearl/70 border-[1px] rounded-md md:border-cognac-green/30 hover:bg-cognac-green/5 hover:border-cognac-green/50 hover:shadow-green-shimmer backdrop-blur-md hover:backdrop-blur-none cursor-pointer`;

    return (
      <motion.button
        ref={ref}
        className={`${baseClasses} ${variant === "green" ? greenClasses : transparentClasses} ${className}`}
        {...props}
      >
        <span className="relative z-10">{children}</span>
        {/* Subtle shine overlay */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-linear-to-r from-transparent via-white/20 to-transparent transition-opacity duration-500 -skew-x-12 -translate-x-full group-hover:translate-x-full top-0 left-0" />
      </motion.button>
    );
  },
);

Button.displayName = "CognacButton";

export { Button };
export default Button;
