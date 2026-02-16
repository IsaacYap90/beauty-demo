"use client";
import { motion } from "framer-motion";

const team = [
  {
    name: "Dr. Sarah Chen",
    title: "Medical Director",
    credentials: "MBBS, M.Med (Dermatology), Fellowship in Aesthetic Medicine",
    specialties: ["Injectables", "Laser Treatments", "Anti-Aging Programs"],
    exp: "15 years",
    emoji: "👩🏻‍⚕️",
  },
  {
    name: "Priya Menon",
    title: "Senior Aesthetician",
    credentials: "CIDESCO Diploma, ITEC Level 4, Certified Laser Safety Officer",
    specialties: ["Advanced Facials", "Chemical Peels", "Skin Analysis"],
    exp: "10 years",
    emoji: "👩🏽‍⚕️",
  },
  {
    name: "Nicole Tan",
    title: "Beauty Therapist",
    credentials: "BSc Biomedical Science, CIBTAC Aesthetic Treatments",
    specialties: ["Microneedling", "Body Sculpting", "Hair Removal"],
    exp: "7 years",
    emoji: "👩🏻‍⚕️",
  },
];

export default function Team() {
  return (
    <section id="team" className="py-20 md:py-28 bg-gradient-to-b from-white to-blush/30">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="text-rose-gold text-sm tracking-[0.2em] uppercase">Expert Care</span>
          <h2 className="text-3xl md:text-5xl font-semibold mt-2" style={{ fontFamily: "Playfair Display, serif" }}>
            Meet Our Team
          </h2>
          <p className="text-charcoal/60 mt-4">Certified professionals dedicated to your beauty goals</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {team.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-white rounded-3xl p-8 text-center border border-charcoal/5 hover:shadow-xl hover:shadow-rose-gold/10 transition-all duration-500 group"
            >
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-pink-soft to-rose-light/60 flex items-center justify-center mx-auto mb-5 text-4xl group-hover:scale-110 transition-transform duration-500">
                {m.emoji}
              </div>
              <h3 className="text-xl font-semibold" style={{ fontFamily: "Playfair Display, serif" }}>{m.name}</h3>
              <p className="text-rose-gold text-sm font-medium mt-1">{m.title}</p>
              <p className="text-xs text-charcoal/50 mt-3 leading-relaxed">{m.credentials}</p>
              <div className="flex flex-wrap justify-center gap-1.5 mt-4">
                {m.specialties.map((s) => (
                  <span key={s} className="bg-blush text-charcoal/60 text-xs px-3 py-1 rounded-full">{s}</span>
                ))}
              </div>
              <p className="text-xs text-charcoal/40 mt-4">{m.exp} experience</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
