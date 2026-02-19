// components/About.tsx
import { motion } from "framer-motion";
import Button from "./Buttons";

export default function About() {
  const contentRows = [
    {
      text: "Our legacy spans three centuries of masterful craftsmanship, where each barrel is hand-selected from the finest Limousin oak forests of France. Every drop undergoes meticulous double-distillation in traditional copper pot stills, capturing the essence of Grande Champagne terroir. Aged in small batches for decades, our cognacs develop unparalleled complexity and depth.",
      imageSide: "right", // image right, text left
      imageSrc: "/cognac-barrels.jpg", // replace with your image
      imageAlt: "Aged cognac barrels in cellar",
    },
    {
      text: "Master blender Henri Dubois, with 45 years of expertise, orchestrates perfect harmony between rare vintages. From floral Grande Champagne eaux-de-vie to rich Petite Champagne reserves, each blend reveals layers of dried fruit, spice, and subtle vanilla oak. Our signature double-aging process in humid cellars creates velvety textures unmatched by modern production.",
      imageSide: "left", // image left, text right
      imageSrc: "/master-blender.jpg",
      imageAlt: "Master blender at work",
    },
    {
      text: "Sustainability defines our philosophy—100% estate-grown Ugni Blanc grapes from family-owned vineyards. Solar-powered distillation and rainwater harvesting preserve our pristine environment. Each limited edition bottle uses recycled crystal glass, handcrafted by artisans in Baccarat tradition. Heritage meets responsibility in perfect balance.",
      imageSide: "right",
      imageSrc: "/vineyard-estate.jpg",
      imageAlt: "Family vineyard estate",
    },
  ];

  return (
    <section
      id="about"
      className="min-h-screen bg-cognac-nebula py-24 px-4 md:px-12 lg:px-24"
    >
      <div className="max-w-7xl mx-auto">
        {/* Title - Center with gradient (no animation) */}
        <div className="text-center mb-24 max-w-4xl mx-auto">
          <h2
            className={`
    text-3xl md:text-6xl lg:text-7xl uppercase tracking-widest leading-none
    bg-linear-to-r from-cognac-pearl via-cognac-pearl-glow to-cognac-green 
    bg-size-[200%_100%] bg-clip-text text-transparent drop-shadow-2xl animate-gradient-shine-slow 
  `}
          >
            ABOUT LEGACY
          </h2>
        </div>

        {/* Content Rows */}
        <div className="space-y-24 mx-4 md:mx-auto">
          {contentRows.map(({ text, imageSide, imageSrc, imageAlt }, index) => (
            <motion.div
              key={imageAlt}
              className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-24"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              {/* Text Column */}
              <motion.div
                className={`space-y-6 ${imageSide === "right" ? "lg:order-1" : "lg:order-2"}`}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <p className="text-lg md:text-xl lg:text-2xl font-light text-cognac-pearl/80 leading-relaxed max-w-2xl">
                  {text}
                </p>
                <Button variant="transparent" size="lg" className="mt-8 md:w-56 md:h-14 flex items-center justify-center text-sm md:text-[14px]">
                  {imageSide === "right" ? "DISCOVER PROCESS" : "MEET OUR TEAM"}
                </Button>
              </motion.div>

              {/* Image Column */}
              <motion.div
                className={`${imageSide === "right" ? "lg:order-2" : "lg:order-1"}`}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <div className="relative group">
                  <div className="aspect-3/2 w-full rounded-xl overflow-hidden bg-cognac-bg/50 backdrop-blur-xl border border-cognac-green/20 group-hover:border-cognac-green/10 transition-all duration-500 shadow-2xl group-hover:shadow-[0_35px_70px_rgba(0,0,0,0.8)]">
                    <img
                      src={imageSrc}
                      alt={imageAlt}
                      className="object-cover group-hover:scale-105 transition-transform duration-1000"
                    />
                  </div>
                  <div className="absolute -inset-2 bg-linear-to-r from-cognac-green/20 rounded-3xl -z-10 opacity-0 group-hover:opacity-100 transition-all duration-500 blur-xl" />
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
