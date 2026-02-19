// components/Navbar.tsx - Adapted with your styling + cognac colors & Button component
import { useState, useEffect } from "react";
import Button from "./Buttons";
import { motion, AnimatePresence } from "framer-motion";
import { BiMenu, BiX } from "react-icons/bi";



const navbarLinks = [
  { name: "Home", href: "#" },
  { name: "About", href: "#about" },
  { name: "Products", href: "#products" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("Home");
  
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "products", "experience", "contact"];
      let current = "";

      sections.forEach((section) => {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 100) {
            current = section.charAt(0).toUpperCase() + section.slice(1);
          }
        }
      });

      if (current && navbarLinks.some((link) => link.name === current)) {
        setActiveLink(current);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  
  const onLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        id="home"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className={`
          fixed top-0 left-0 right-0 z-50
          backdrop-blur-xl bg-transparent border-b border-cognac-green/20
          select-none py-3 px-6 md:px-12 lg:px-18
          flex items-center justify-between  md:mx-36 mx-0
        `}
        role="navigation"
        aria-label="Main Navigation"
      >
        {/* Left: Logo */}
        <div className="flex items-center space-x-3 shrink-0">
          <h2 className="text-xl md:text-[22px] font-serif text-cognac-green tracking-widest italic cursor-pointer">
            PD
          </h2>
        </div>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center space-x-8 mx-12 lg:mx-16 font-serif">
          {navbarLinks.map(({ name: label, href }, index) => (
            <li key={label}>
              <motion.a
                href={href}
                className={`
          text-base lg:text-lg font-medium uppercase relative cursor-pointer group py-2
          ${
            activeLink === label
              ? "text-cognac-green"
              : "text-cognac-pearl/50 hover:text-cognac-green"
          }
          transition-all duration-300
        `}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                {label}
                <span
                  className={`
          absolute bottom-0 left-0 h-px bg-cognac-green transition-all duration-300
          ${activeLink === label ? "w-full" : "w-0 group-hover:w-full"}
        `}
                />
              </motion.a>
            </li>
          ))}
        </ul>

        {/* Right: Green Sign In Button (Desktop) */}
        <motion.div
          className="hidden md:block"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Button
            variant="green"
            size="md"
            className="w-28 h-10 flex items-center justify-center text-[16px]"
          >
            Sign In
          </Button>
        </motion.div>

        
        {/* Mobile Hamburger - PERFECTLY ALIGNED */}
        <motion.button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-3 backdrop-blur-sm relative w-12 h-12 flex items-center justify-center"
          whileTap={{ scale: 0.95 }}
        >
          {/* Hamburger */}
          <BiMenu
            className={`w-6 h-6 text-cognac-green transition-opacity duration-200 ${menuOpen ? "opacity-0" : "opacity-100"}`}
          />

          {/* X */}
          <BiX
            className={`w-6 h-6 text-cognac-green absolute transition-opacity duration-200 ${menuOpen ? "opacity-100" : "opacity-0"}`}
          />
        </motion.button>
      </motion.nav>

      {/* Mobile Menu */}
      {/* Mobile Menu - FIXED */}
      {/* Mobile Menu - CINEMATIC ANIMATION */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            className="fixed top-16 left-0 right-0 backdrop-blur-2xl bg-cognac-bg/95 border-t border-cognac-green/30 md:hidden shadow-2xl z-9999"
            initial={{ opacity: 0, y: -2, height: 0 }}
            animate={{
              opacity: 1,
              y: 0,
              height: "100vh",
              transition: {
                type: "spring",
                stiffness: 300,
                damping: 30,
                duration: 0.6,
              },
            }}
            exit={{
              opacity: 0,
              y: -20,
              height: 0,
              transition: { duration: 0.3 },
            }}
          >
            <div className="h-full flex flex-col justify-center items-center py-10 px-6 space-y-8">
              {/* Links - Staggered cascade */}
              <div className="space-y-6 w-full max-w-md -mt-72">
                {navbarLinks.map(({ name, href }, index) => (
                  <motion.a
                    key={name}
                    href={href}
                    className={`
                block w-full text-md font-serif font-light uppercase py-2 px-4 text-left rounded-md transition-all duration-300
                ${
                  activeLink === name
                    ? "text-cognac-green border border-cognac-green/50 shadow-[0_0_20px_rgba(0,255,0,0.2)]"
                    : "text-cognac-pearl/60 hover:text-cognac-green hover:bg-cognac-bg/50 border border-transparent hover:border-cognac-green/30"
                }
              `}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.2 + index * 0.08,
                    }}
                    onClick={onLinkClick}
                  >
                    {name}
                  </motion.a>
                ))}
              </div>

              {/* Button - Final entrance */}
              <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.4, delay: 0.7 }}
                className="w-full max-w-md"
              >
                <Button
                  variant="green"
                  size="md"
                  className="h-12 w-full flex items-center justify-center"
                  onClick={onLinkClick}
                >
                  Sign In
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
