"use client";
import { motion } from "framer-motion";

const treatments = [
  { name: "Luxury Facial", icon: "🧖‍♀️", price: "$88–$288", desc: "Deep cleansing, hydration, and glow-boosting treatments for radiant skin.", time: "60–90 min" },
  { name: "Botox", icon: "💉", price: "$388–$1,288", desc: "Precision wrinkle-relaxing injections for a naturally refreshed appearance.", time: "15–30 min" },
  { name: "Dermal Fillers", icon: "✨", price: "$588–$2,888", desc: "Restore volume and sculpt facial contours with premium hyaluronic acid fillers.", time: "30–45 min" },
  { name: "Laser Treatment", icon: "⚡", price: "$288–$1,888", desc: "Advanced laser technology for pigmentation, rejuvenation, and skin resurfacing.", time: "30–60 min" },
  { name: "Chemical Peel", icon: "🌿", price: "$128–$488", desc: "Medical-grade peels to reveal fresh, smooth, and even-toned skin.", time: "30–45 min" },
  { name: "Microneedling", icon: "🔬", price: "$188–$688", desc: "Collagen-inducing therapy for scars, pores, and overall skin rejuvenation.", time: "45–60 min" },
  { name: "Body Sculpting", icon: "💎", price: "$488–$2,888", desc: "Non-invasive fat reduction and body contouring for your ideal silhouette.", time: "45–90 min" },
  { name: "Hair Removal", icon: "🌸", price: "$88–$888", desc: "Permanent laser hair removal with the latest diode technology. Smooth, forever.", time: "15–60 min" },
];

export default function Treatments() {
  return (
    <section id="treatments" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="text-rose-gold text-sm tracking-[0.2em] uppercase">Our Expertise</span>
          <h2 className="text-3xl md:text-5xl font-semibold mt-2" style={{ fontFamily: "Playfair Display, serif" }}>
            Premium Treatments
          </h2>
          <p className="text-charcoal/60 mt-4 max-w-xl mx-auto">
            Curated treatments delivered by certified aestheticians using the latest technology and premium products.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {treatments.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="group bg-white rounded-2xl p-6 border border-charcoal/5 hover:border-rose-gold/30 hover:shadow-xl hover:shadow-rose-gold/10 transition-all duration-500"
            >
              <div className="text-4xl mb-4">{t.icon}</div>
              <h3 className="text-lg font-semibold mb-1">{t.name}</h3>
              <p className="text-rose-gold font-medium text-sm mb-3">{t.price}</p>
              <p className="text-charcoal/60 text-sm leading-relaxed mb-4">{t.desc}</p>
              <div className="flex items-center justify-between text-xs text-charcoal/40">
                <span>⏱ {t.time}</span>
                <a href="#booking" className="text-rose-gold opacity-0 group-hover:opacity-100 transition-opacity">Book →</a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
