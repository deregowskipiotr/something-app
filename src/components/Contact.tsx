// components/Contact.tsx - CORRECTED LAYOUT
import { motion } from "framer-motion";
import Button from "./Buttons";
import {
  BiLogoFacebook,
  BiLogoInstagram,
  BiLogoLinkedin,
  BiHash,
} from "react-icons/bi";

export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen bg-cognac-nebula py-24 px-4 md:px-12 lg:px-24"
    >
      <div className="max-w-6xl mx-auto">
        {/* Title - CENTER */}
        <motion.div
          className="text-center mb-16 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-6xl lg:text-7xl uppercase tracking-widest leading-none animate-gradient-shine-slow bg-linear-to-r from-cognac-pearl via-cognac-pearl-glow to-cognac-green bg-size-[200%_100%] bg-clip-text text-transparent drop-shadow-2xl">
            CONTACT US
          </h2>
        </motion.div>

        {/* Description - CENTER */}
        <motion.div
          className="text-start md:text-center mb-24 max-w-3xl mx-auto px-4 md:px-0"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
        >
          <p className="text-lg md:text-2xl font-light text-cognac-pearl/80">
            Ready to experience centuries of craftsmanship?
          </p>
          <p className="text-lg font-light text-cognac-pearl/70 leading-relaxed">
            Our master blender awaits your inquiry. Every conversation begins
            with one message.
          </p>
        </motion.div>

        {/* Main Content - Left Form + Right Quote */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-start mb-4 md:mb-8 px-4 md:px-0">
          {/* Left: Contact Form */}
          <motion.div
            className="space-y-8 md:w-115"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="bg-linear-to-tr from-cognac-bg/80 backdrop-blur-xl rounded-md p-8 md:p-12 border border-cognac-green/20 shadow-2xl">
              <form className="max-w-2xl space-y-4">
                <div>
                  <label className="block text-lg  text-cognac-pearl/70 mb-3">
                    Your Name
                  </label>
                  <input
                    type="text"
                    className="w-full h-14 px-6 rounded-md bg-cognac-bg/50 backdrop-blur-xl border border-cognac-green/20 focus:border-cognac-green/70 focus:outline-none text-xl  text-cognac-pearl/90 placeholder-cognac-pearl/40 transition-all duration-300 hover:border-cognac-green/40"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label className="block text-lg f text-cognac-pearl/70 mb-3">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="w-full h-14 px-6 rounded-md bg-cognac-bg/50 backdrop-blur-xl border border-cognac-green/20 focus:border-cognac-green/70 focus:outline-none text-xl  text-cognac-pearl/90 placeholder-cognac-pearl/40 transition-all duration-300 hover:border-cognac-green/40"
                    placeholder="your@email.com"
                  />
                </div>

                <div className="space-y-3">
                  <label className="block text-lg  text-cognac-pearl/70">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    className="w-full px-6 py-4 rounded-md bg-cognac-bg/50 backdrop-blur-xl border border-cognac-green/20 focus:border-cognac-green/70 focus:outline-none text-xl  text-cognac-pearl/90 placeholder-cognac-pearl/40 resize-vertical transition-all duration-300 hover:border-cognac-green/40"
                    placeholder="Tell us about your cognac journey..."
                  />
                </div>

                <Button
                  variant="green"
                  size="lg"
                  className="flex items-center justify-center w-full h-12 text-[16px] shadow-[0_0_30px_rgba(0,255,0,0.4)] hover:shadow-[0_0_50px_rgba(0,255,0,0.6)] tracking-widest"
                >
                  SEND MESSAGE
                </Button>
              </form>
            </div>
          </motion.div>

          {/* Right: Quote (aligned position) */}
          <motion.div
            className="px-4 md:px-0 text-left"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className=" flex flex-col justify-center">
              <div className="text-5xl md:text-6xl text-cognac-green/30 mb-8">
                “
              </div>
              <blockquote className="text-2xl md:text-3xl font-light italic text-cognac-pearl/80 leading-relaxed mb-8">
                Cognac is liquid memory—each sip resurrects forgotten summers,
                whispered conversations, and moments that shaped eternity.
              </blockquote>
              <div className="text-right">
                <span className="text-xl font-serif font-light text-cognac-pearl/60 italic">
                  — Master Blender Henri Dubois
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Social Icons - FULL WIDTH BELOW */}
        <motion.div
          className="flex justify-center space-x-12 pt-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {[
            { icon: BiLogoFacebook, href: "#", label: "Facebook" },
            { icon: BiLogoInstagram, href: "#", label: "Instagram" },
            { icon: BiLogoLinkedin, href: "#", label: "LinkedIn" },
            { icon: BiHash, href: "#", label: "Threads" },
          ].map((social, index) => (
            <motion.a
              key={social.label}
              href={social.href}
              aria-label={social.label}
              className="flex items-center justify-center text-3xl shadow-xl group relative overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{
                boxShadow: "0 20px 40px rgba(0,255,0,0.6)",
              }}
              whileTap={{ scale: 0.95 }}
            >
              {/* Green blur background */}
              <motion.div className="absolute inset-0 blur-xl -z-10 opacity-0 group-hover:opacity-100 transition-all duration-300" />
              <social.icon className="text-2xl md:text-2xl text-cognac-pearl relative z-10 group-hover:text-cognac-green transition-colors duration-300" />
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
