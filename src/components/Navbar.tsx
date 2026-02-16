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
    <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-rose-light/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="#" className="flex items-center gap-2">
            <span className="text-2xl">✦</span>
            <div>
              <span className="text-lg md:text-xl font-semibold tracking-tight" style={{ fontFamily: "Playfair Display, serif" }}>
                Glow Aesthetics
              </span>
              <span className="text-[10px] block text-rose-gold -mt-1 tracking-[0.3em]">光彩美学</span>
            </div>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="text-sm text-charcoal/70 hover:text-rose-gold transition-colors duration-300">
                {l.label}
              </a>
            ))}
            <a href="#booking" className="bg-rose-gold text-white px-5 py-2 rounded-full text-sm hover:bg-rose-gold/90 transition-all">
              Book Consultation
            </a>
          </div>

          <button onClick={() => setOpen(!open)} className="md:hidden p-2" aria-label="Menu">
            <div className="w-6 flex flex-col gap-1.5">
              <span className={`block h-0.5 bg-charcoal transition-all duration-300 ${open ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block h-0.5 bg-charcoal transition-all duration-300 ${open ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 bg-charcoal transition-all duration-300 ${open ? "-rotate-45 -translate-y-2" : ""}`} />
            </div>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-rose-light/30 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-3">
              {links.map((l) => (
                <a key={l.href} href={l.href} onClick={() => setOpen(false)}
                  className="block text-charcoal/70 hover:text-rose-gold py-2 transition-colors">
                  {l.label}
                </a>
              ))}
              <a href="#booking" onClick={() => setOpen(false)}
                className="block bg-rose-gold text-white text-center px-5 py-3 rounded-full mt-2">
                Book Consultation
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
