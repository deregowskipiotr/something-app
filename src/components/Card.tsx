// components/Card.tsx
//import type { ButtonHTMLAttributes } from "react";
import {  forwardRef } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import Button from "./Buttons";

interface CardProps {
  title: string;
  description: string;
  buttonText?: string;
  className?: string;
}

type MotionDivProps = Omit<HTMLMotionProps<"div">, "ref">;

const Card = forwardRef<HTMLDivElement, CardProps & MotionDivProps>(
  (
    { title, description, buttonText = "Discover", className = "", ...props },
    ref,
  ) => {
    return (
      <motion.div
        ref={ref}
        className={`
          relative bg-cognac-bg/30 backdrop-blur-xl border md:border 
          border-cognac-green/20 rounded-lg p-8 max-w-md mx-auto shadow-2xl
          hover:bg-cognac-bg/30 hover:border-cognac-green/40 
          hover:shadow-[0_20px_40px_rgba(0,0,0,0.6),0_0_40px_rgba(0,255,0,0.15)]
          transition-all duration-500 ease-out cursor-pointer group
          ${className}
        `}
        
        drag={false}
        {...props}
      >
        {/* Decorative top-left glow */}
        <div className="absolute -top-2 -left-2 w-20 h-20 bg-cognac-green/10 rounded-full blur-2xl -z-10 group-hover:bg-cognac-green/30 transition-all duration-500" />

        {/* Content */}
        <div className="relative z-10">
          <h3 className="text-pearl-glow text-2xl md:text-3xl font-serif font-light tracking-tight mb-6 group-hover:text-cognac-pearl transition-colors duration-300">
            {title}
          </h3>

          <p className="text-cognac-pearl/40 text-sm md:text-base leading-relaxed mb-8 font-serif font-light max-h-32 overflow-hidden">
            {description}
          </p>

          <Button
            variant="transparent"
            size="md"
            className="flex items-center justify-center md:w-full h-10 md:h-auto mx-auto text-[12px] md:text-md font-extralight group-hover:bg-cognac-green/10"
          >
            {buttonText}
          </Button>
        </div>
      </motion.div>
    );
  },
);

Card.displayName = "CognacCard";

export { Card };
export default Card;
