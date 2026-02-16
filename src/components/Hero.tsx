"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-cream via-white to-soft-pink overflow-hidden pt-16">
      {/* Decorative circles */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-rose-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-soft-pink/30 rounded-full blur-3xl" />
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-rose-gold tracking-[0.3em] uppercase text-sm mb-4">
          Singapore&apos;s Premier Aesthetic Clinic
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.8 }} className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold text-charcoal leading-tight mb-6">
          Reveal Your <br />
          <span className="text-gradient">Best Self</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="text-charcoal/60 text-lg sm:text-xl max-w-2xl mx-auto mb-10">
          Experience the perfect blend of science and artistry. Our AI-powered treatments are tailored to enhance your unique beauty.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#booking" className="bg-rose-gold text-white px-8 py-4 rounded-full text-lg hover:bg-rose-gold-light transition-all hover:shadow-lg hover:shadow-rose-gold/20">
            Book Consultation
          </a>
          <a href="#skin-quiz" className="border-2 border-rose-gold text-rose-gold px-8 py-4 rounded-full text-lg hover:bg-rose-gold hover:text-white transition-all">
            🔬 AI Skin Analysis
          </a>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="mt-12 flex items-center justify-center gap-8 text-sm text-charcoal/50">
          <div className="flex items-center gap-2"><span className="text-yellow-500">★★★★★</span> 4.9/5 Google</div>
          <div>500+ Happy Clients</div>
          <div>Est. 2020</div>
        </motion.div>
      </div>
    </section>
  );
}
