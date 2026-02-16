"use client";
import { motion } from "framer-motion";

const results = [
  { treatment: "Acne Scar Treatment", sessions: "6 sessions", desc: "Microneedling + Chemical Peel" },
  { treatment: "Anti-Aging Program", sessions: "8 sessions", desc: "Botox + HIFU Laser" },
  { treatment: "Pigmentation Removal", sessions: "4 sessions", desc: "Pico Laser Treatment" },
  { treatment: "Skin Rejuvenation", sessions: "5 sessions", desc: "HydraFacial + LED Therapy" },
];

export default function BeforeAfter() {
  return (
    <section id="results" className="py-20 bg-gradient-to-b from-cream to-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <p className="text-rose-gold tracking-widest uppercase text-sm mb-2">Real Results</p>
          <h2 className="text-4xl font-serif font-bold text-charcoal mb-4">Before & After</h2>
          <p className="text-charcoal/60">See the transformations our clients experience</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {results.map((r, i) => (
            <motion.div key={r.treatment} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="rounded-2xl overflow-hidden bg-white shadow-lg shadow-rose-gold/5">
              <div className="grid grid-cols-2 h-48">
                <div className="bg-gray-200 flex items-center justify-center text-charcoal/30 text-sm font-medium">Before</div>
                <div className="bg-soft-pink flex items-center justify-center text-rose-gold text-sm font-medium">After</div>
              </div>
              <div className="p-5">
                <h3 className="font-serif font-semibold mb-1">{r.treatment}</h3>
                <p className="text-sm text-charcoal/60">{r.desc}</p>
                <span className="inline-block mt-2 text-xs bg-cream text-rose-gold px-3 py-1 rounded-full">{r.sessions}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
