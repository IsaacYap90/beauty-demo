"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-cream via-white to-blush">
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-rose-light/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-pink-soft/30 rounded-full blur-3xl" />
      <div className="absolute top-1/3 left-1/4 w-2 h-2 bg-rose-gold/40 rounded-full" />
      <div className="absolute top-1/2 right-1/3 w-3 h-3 bg-rose-gold/20 rounded-full" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block text-rose-gold text-sm tracking-[0.3em] uppercase mb-6">
            ✦ Singapore&apos;s Premier Aesthetic Clinic ✦
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-4xl sm:text-5xl md:text-7xl font-semibold leading-tight mb-6"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          Reveal Your{" "}
          <span className="italic text-rose-gold">Best Self</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-charcoal/60 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Experience AI-powered skin analysis and luxury aesthetic treatments 
          tailored to your unique beauty. Science meets elegance at Glow Aesthetics.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a href="#booking"
            className="bg-rose-gold text-white px-8 py-4 rounded-full text-base font-medium hover:shadow-lg hover:shadow-rose-gold/25 transition-all duration-300 hover:-translate-y-0.5">
            Book Consultation
          </a>
          <a href="#quiz"
            className="border-2 border-rose-gold/30 text-charcoal px-8 py-4 rounded-full text-base font-medium hover:border-rose-gold hover:text-rose-gold transition-all duration-300">
            ✨ Free Skin Analysis
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-16 flex items-center justify-center gap-8 text-sm text-charcoal/40"
        >
          <div className="text-center">
            <div className="text-2xl font-semibold text-charcoal/70">15K+</div>
            <div>Happy Clients</div>
          </div>
          <div className="w-px h-10 bg-charcoal/10" />
          <div className="text-center">
            <div className="text-2xl font-semibold text-charcoal/70">4.9★</div>
            <div>Google Rating</div>
          </div>
          <div className="w-px h-10 bg-charcoal/10" />
          <div className="text-center">
            <div className="text-2xl font-semibold text-charcoal/70">12+</div>
            <div>Years Experience</div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-charcoal/20 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-rose-gold/60 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
