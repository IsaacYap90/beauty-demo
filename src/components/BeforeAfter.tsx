"use client";
import { motion } from "framer-motion";

const results = [
  { treatment: "Acne Scar Treatment", sessions: "6 sessions", label: "Microneedling + Laser" },
  { treatment: "Anti-Aging Program", sessions: "8 sessions", label: "Botox + Fillers" },
  { treatment: "Pigmentation Removal", sessions: "4 sessions", label: "Laser + Chemical Peel" },
  { treatment: "Skin Rejuvenation", sessions: "5 sessions", label: "Facial + Microneedling" },
];

export default function BeforeAfter() {
  return (
    <section id="results" className="py-20 md:py-28 bg-gradient-to-b from-blush/30 to-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="text-rose-gold text-sm tracking-[0.2em] uppercase">Real Results</span>
          <h2 className="text-3xl md:text-5xl font-semibold mt-2" style={{ fontFamily: "Playfair Display, serif" }}>
            Before & After
          </h2>
          <p className="text-charcoal/60 mt-4">See the transformations our clients experience</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {results.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl overflow-hidden group"
            >
              <div className="relative">
                <div className="flex h-56">
                  <div className="flex-1 bg-gradient-to-br from-charcoal/10 to-charcoal/5 flex items-center justify-center relative">
                    <span className="text-charcoal/30 text-sm">Before</span>
                    <span className="absolute top-2 left-2 bg-white/80 text-[10px] px-2 py-0.5 rounded-full text-charcoal/60">BEFORE</span>
                  </div>
                  <div className="w-px bg-white" />
                  <div className="flex-1 bg-gradient-to-br from-rose-light/30 to-pink-soft/40 flex items-center justify-center relative">
                    <span className="text-rose-gold/50 text-sm">After</span>
                    <span className="absolute top-2 right-2 bg-rose-gold/10 text-[10px] px-2 py-0.5 rounded-full text-rose-gold">AFTER</span>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
                  <span className="text-white text-sm">{r.sessions}</span>
                </div>
              </div>
              <div className="bg-white p-4 border border-charcoal/5 border-t-0 rounded-b-2xl">
                <h4 className="font-semibold text-sm">{r.treatment}</h4>
                <p className="text-xs text-rose-gold mt-1">{r.label}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-xs text-charcoal/40 mt-8">
          * Results vary per individual. Photos shown with patient consent. Actual client photos available during consultation.
        </p>
      </div>
    </section>
  );
}
