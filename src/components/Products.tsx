// components/Products.tsx
import { motion } from "framer-motion";
import Card from "./Card";
import Button from "./Buttons";

const products = [
  {
    title: "Réserve Légendaire 1925",
    description:
      "Ultra-rare vintage from the golden era, aged 98 years in first-fill Limousin oak. Triple-distilled masterpiece revealing profound rancio, dried fig, and toasted almond symphony.",
    buttonText: "Reserve Now",
  },
  {
    title: "Étoile Impériale",
    description:
      "Crown jewel blend of Grande Champagne 1970s vintages. Paradis cellar-aged with celestial notes of candied orange, Ceylon cinnamon, and infinite velvet finish.",
    buttonText: "Discover Heritage",
  },
  {
    title: "Nuit Éternelle",
    description:
      "Midnight-distilled under lunar cycles from century-old Borderies vines. Black truffle, dark chocolate, and graphite minerality in perfect shadowy harmony.",
    buttonText: "Taste Mystery",
  },
  {
    title: "Paradis Perdu",
    description:
      "Lost paradise rediscovered—forgotten 1947 casks from family archives. Explosive dried apricot, immortelle, and ancient cognac patina unlike anything living.",
    buttonText: "Unlock Archive",
  },
  {
    title: "Trésor Familial",
    description:
      "Three-generation family reserve blending patriarch's 1930s eaux-de-vie with daughter's 1980s masterpieces. Perfect lineage continuity in liquid form.",
    buttonText: "Family Legacy",
  },
  {
    title: "Cristal Infini",
    description:
      "Baccarat crystal masterpiece containing Petite Champagne elixir aged through three millennia turns. Light-bending translucency meets liquid gold perfection.",
    buttonText: "View Masterpiece",
  },
];

export default function Products() {
  return (
    <section
      id="products"
      className="min-h-screen bg-cognac-nebula py-24 px-8 md:px-12 lg:px-24 "
    >
      <div className="max-w-7xl mx-auto text-center">
        {/* Title */}
        <motion.h2
          className="text-3xl md:text-6xl lg:text-7xl uppercase tracking-widest leading-none mb-12 max-w-4xl mx-auto animate-gradient-shine-slow bg-linear-to-r from-cognac-pearl via-cognac-pearl-glow to-cognac-green bg-size-[200%_100%] bg-clip-text text-transparent drop-shadow-2xl"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          OUR COLLECTION
        </motion.h2>

        {/* Subtitle + Invitation */}
        <motion.div
          className="max-w-3xl mx-auto mb-24 space-y-2 text-left md:text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h3 className="text-lg md:text-2xl font-light text-cognac-pearl/80">
            Six centuries of mastery distilled into unforgettable elixirs.
          </h3>
          <p className="text-lg font-light text-cognac-pearl/70 leading-relaxed">
            Explore our portfolio of rare, small-batch cognacs—each bottle a
            testament to time, terroir, and tradition.
          </p>
          <Button variant="green" size="lg" className="flex items-center justify-center md:w-56 md:h-14 text-sm md:text-[14px] mx-auto mt-6">
            VIEW PORTFOLIO
          </Button>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, staggerChildren: 0.1 }}
          viewport={{ once: true }}
        >
          {products.map((product) => (
            <motion.div
              key={product.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card {...product} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
