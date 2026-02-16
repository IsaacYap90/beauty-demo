"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { href: "#treatments", label: "Treatments" },
  { href: "#packages", label: "Packages" },
  { href: "#results", label: "Results" },
  { href: "#team", label: "Our Team" },
  { href: "#testimonials", label: "Reviews" },
  { href: "#booking", label: "Book Now" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-soft-pink/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        <a href="#" className="flex items-center gap-2">
          <span className="text-2xl">✨</span>
          <div>
            <span className="font-serif text-xl font-bold text-charcoal">Glow Aesthetics</span>
            <span className="text-xs text-rose-gold ml-1">光彩美学</span>
          </div>
        </a>
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-charcoal/70 hover:text-rose-gold transition-colors">
              {l.label}
            </a>
          ))}
          <a href="#skin-quiz" className="bg-rose-gold text-white px-5 py-2 rounded-full text-sm hover:bg-rose-gold-light transition-colors">
            Free Skin Analysis
          </a>
        </div>
        <button onClick={() => setOpen(!open)} className="md:hidden text-charcoal" aria-label="Menu">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {open ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="md:hidden bg-white border-t border-soft-pink/50 px-4 py-4 space-y-3">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block text-charcoal/70 hover:text-rose-gold transition-colors">
                {l.label}
              </a>
            ))}
            <a href="#skin-quiz" onClick={() => setOpen(false)} className="block bg-rose-gold text-white text-center px-5 py-2 rounded-full text-sm">
              Free Skin Analysis
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
