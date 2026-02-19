// components/Hero.tsx
import { motion } from "framer-motion";
import Button from "./Buttons";

const words = ["YOUR", "FUTURE", "LANDING", "PAGE"];

export default function Hero() {
  return (
    <section className="min-h-screen bg-cognac-nebula flex items-center justify-center px-4 py-10 -mt-8 md:mt-0">
      <div className="text-center mx-auto relative z-10 w-full">
        {/* Title - Word-by-word stagger animation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="mb-16 md:mb-20"
        >
          <div className="flex flex-wrap  items-center justify-center gap-6 lg:gap-8 mx-4">
            {words.map((word, index) => (
              <motion.h1
                key={word}
                className="text-3xl md:text-6xl lg:text-7xl font-bold uppercase tracking-widest bg-linear-to-r from-cognac-green via-cognac-pearl-glow to-cognac-green/30 bg-size-[200%_100%] animate-gradient-shine bg-clip-text text-transparent drop-shadow-2xl leading-5 md:leading-none"
                initial={{ y: 80, opacity: 0, scale: 0.9 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                transition={{
                  duration: 1,
                  ease: [0.25, 0.46, 0.45, 0.94],
                  delay: index * 0.2,
                }}
              >
                {word}
              </motion.h1>
            ))}
          </div>
        </motion.div>

        {/* Description - Smooth zoom + fade */}
        <motion.p
          className="text-cognac-pearl/80 text-lg text-start md:text-center md:text-xl lg:text-2xl font-light leading-6 md:max-w-4xl mx-auto md:leading-9 mb-12 md:mb-16 px-4"
          initial={{ scale: 0.85, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            ease: [0.25, 0.46, 0.45, 0.94],
            delay: 1.4,
          }}
        >
          Experience unparalleled luxury design crafted with modern React 19,
          TailwindCSS v4, and Framer Motion. Every pixel is meticulously
          engineered for sophistication and performance. Your vision, elevated
          to opulent digital perfection.
        </motion.p>

        {/* Buttons - Staggered entrance */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 md:gap-2 justify-center items-center max-w-full mx-4 md:mx-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 2.2,
          }}
        >
          <Button
            variant="green"
            size="lg"
            className="w-full md:w-75 h-12 flex items-center justify-center"
          >
            Get Started
          </Button>
          <Button
            variant="transparent"
            size="lg"
            className="w-full md:w-75 h-12 flex items-center justify-center"
          >
            VIEW FEATURES
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
