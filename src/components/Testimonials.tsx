"use client";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Jia Min, 28",
    review: "I struggled with acne scars for years and tried everything. After 6 sessions of microneedling + chemical peels at Glow Aesthetics, my skin is finally smooth and clear. The team was so patient and explained every step. My confidence is back! 🙌",
    tag: "Acne Scar Journey",
    stars: 5,
  },
  {
    name: "Susan Ng, 45",
    review: "Was hesitant about Botox but Dr. Sarah made me feel so comfortable. The results are incredibly natural — my colleagues keep saying I look 'well-rested' but can't figure out what changed! Best decision I made for myself this year.",
    tag: "Anti-Aging",
    stars: 5,
  },
  {
    name: "Priya D., 31",
    review: "Booked the Radiance package for my wedding prep. 5 months of treatments and my skin was absolutely glowing on my big day. The bridal prep plan they customised was perfect. All my bridesmaids wanted the same treatment after! 💍",
    tag: "Bridal Prep",
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-cream">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <p className="text-rose-gold tracking-widest uppercase text-sm mb-2">Love Letters</p>
          <h2 className="text-4xl font-serif font-bold text-charcoal mb-4">What Our Clients Say</h2>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div key={t.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}
              className="bg-white rounded-3xl p-8 shadow-lg shadow-rose-gold/5">
              <div className="text-yellow-400 mb-3">{"★".repeat(t.stars)}</div>
              <p className="text-charcoal/70 mb-6 leading-relaxed">&ldquo;{t.review}&rdquo;</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-charcoal">{t.name}</p>
                  <span className="text-xs text-rose-gold">{t.tag}</span>
                </div>
                <span className="text-xs bg-cream text-charcoal/50 px-3 py-1 rounded-full">Verified</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
