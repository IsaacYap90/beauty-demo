"use client";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Rachel Lim",
    age: 28,
    treatment: "Acne Scar Journey",
    rating: 5,
    text: "I struggled with acne scars for years and tried everything. After 6 sessions of microneedling and laser at Glow Aesthetics, my skin has completely transformed. My colleagues keep asking what skincare I use — it's honestly life-changing. Dr. Sarah really understood my skin and customized each session. So grateful I found this place!",
    avatar: "👩🏻",
  },
  {
    name: "Margaret Ong",
    age: 52,
    treatment: "Anti-Aging Program",
    rating: 5,
    text: "At 52, I was skeptical about aesthetic treatments — worried about looking 'done'. But the Radiance package gave me such natural results! The Botox and fillers are so subtle, I just look well-rested and refreshed. My husband noticed I looked happier but couldn't pinpoint why 😄 That's exactly what I wanted. The team here is so professional and reassuring.",
    avatar: "👩🏻‍🦱",
  },
  {
    name: "Aisha Binte Rahman",
    age: 31,
    treatment: "Bridal Prep Package",
    rating: 5,
    text: "Started my bridal prep 6 months before my wedding with the Total Transform package. By my big day, my skin was absolutely glowing — my MUA said it was the best canvas she'd ever worked with! The customized facial and chemical peel combo worked wonders. Every bride-to-be needs this. Thank you Glow Aesthetics for making me feel like a queen! 👰",
    avatar: "🧕🏽",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-gradient-to-b from-blush/30 to-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="text-rose-gold text-sm tracking-[0.2em] uppercase">Love Letters</span>
          <h2 className="text-3xl md:text-5xl font-semibold mt-2" style={{ fontFamily: "Playfair Display, serif" }}>
            Client Stories
          </h2>
          <p className="text-charcoal/60 mt-4">Real experiences from our beautiful community</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-white rounded-3xl p-8 border border-charcoal/5 hover:shadow-xl hover:shadow-rose-gold/10 transition-all duration-500"
            >
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <span key={j} className="text-amber-400 text-sm">★</span>
                ))}
              </div>
              <p className="text-charcoal/70 text-sm leading-relaxed mb-6">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center gap-3 border-t border-charcoal/5 pt-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-soft to-rose-light/60 flex items-center justify-center text-lg">
                  {t.avatar}
                </div>
                <div>
                  <p className="font-semibold text-sm">{t.name}</p>
                  <p className="text-xs text-rose-gold">{t.treatment}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
