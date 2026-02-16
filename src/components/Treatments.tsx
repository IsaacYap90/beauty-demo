"use client";
import { motion } from "framer-motion";

const treatments = [
  { icon: "💆", name: "Signature Facial", desc: "Deep cleansing HydraFacial with LED therapy for instant glow", price: "$88 - $288", duration: "60 min" },
  { icon: "💉", name: "Botox", desc: "Precision anti-wrinkle injections for a naturally youthful look", price: "$388 - $1,288", duration: "30 min" },
  { icon: "✨", name: "Dermal Fillers", desc: "Restore volume and contour with premium hyaluronic acid fillers", price: "$588 - $2,888", duration: "45 min" },
  { icon: "🔬", name: "Laser Treatment", desc: "Advanced Pico & fractional laser for pigmentation and rejuvenation", price: "$288 - $1,888", duration: "45 min" },
  { icon: "🧪", name: "Chemical Peel", desc: "Medical-grade peels for smoother, brighter, more even-toned skin", price: "$128 - $488", duration: "30 min" },
  { icon: "🪡", name: "Microneedling", desc: "Collagen induction therapy for scars, pores, and skin texture", price: "$188 - $688", duration: "60 min" },
  { icon: "🏋️", name: "Body Sculpting", desc: "Non-invasive fat reduction and body contouring treatments", price: "$388 - $2,888", duration: "60 min" },
  { icon: "⚡", name: "Laser Hair Removal", desc: "Permanent hair reduction with latest diode laser technology", price: "$88 - $888", duration: "30 min" },
];

export default function Treatments() {
  return (
    <section id="treatments" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <p className="text-rose-gold tracking-widest uppercase text-sm mb-2">Our Services</p>
          <h2 className="text-4xl font-serif font-bold text-charcoal mb-4">Premium Treatments</h2>
          <p className="text-charcoal/60 max-w-xl mx-auto">Evidence-based aesthetic treatments delivered with precision and care</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {treatments.map((t, i) => (
            <motion.div key={t.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="group bg-cream hover:bg-white rounded-2xl p-6 border border-transparent hover:border-rose-gold/20 hover:shadow-xl hover:shadow-rose-gold/5 transition-all cursor-pointer">
              <div className="text-4xl mb-4">{t.icon}</div>
              <h3 className="font-serif text-lg font-semibold mb-2 group-hover:text-rose-gold transition-colors">{t.name}</h3>
              <p className="text-sm text-charcoal/60 mb-4">{t.desc}</p>
              <div className="flex items-center justify-between text-sm">
                <span className="text-rose-gold font-semibold">{t.price}</span>
                <span className="text-charcoal/40">{t.duration}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
