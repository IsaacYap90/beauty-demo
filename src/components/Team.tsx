"use client";
import { motion } from "framer-motion";

const team = [
  { name: "Dr. Sarah Chen", role: "Medical Director", credentials: "MBBS, Dip Derm (UK)", specialty: "Injectables & Laser", emoji: "👩‍⚕️" },
  { name: "Rachel Lim", role: "Senior Aesthetician", credentials: "CIDESCO, ITEC Certified", specialty: "Facials & Skin Analysis", emoji: "💆‍♀️" },
  { name: "Amanda Tan", role: "Beauty Therapist", credentials: "CIBTAC, Laser Safety Cert", specialty: "Body Sculpting & Hair Removal", emoji: "✨" },
];

export default function Team() {
  return (
    <section id="team" className="py-20 bg-gradient-to-b from-white to-cream">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <p className="text-rose-gold tracking-widest uppercase text-sm mb-2">Expert Care</p>
          <h2 className="text-4xl font-serif font-bold text-charcoal mb-4">Meet Our Team</h2>
          <p className="text-charcoal/60">Certified professionals dedicated to your beauty goals</p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-8">
          {team.map((m, i) => (
            <motion.div key={m.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}
              className="bg-white rounded-3xl p-8 text-center hover:shadow-xl hover:shadow-rose-gold/5 transition-all">
              <div className="w-24 h-24 bg-soft-pink rounded-full flex items-center justify-center text-4xl mx-auto mb-6">{m.emoji}</div>
              <h3 className="font-serif text-xl font-semibold mb-1">{m.name}</h3>
              <p className="text-rose-gold text-sm mb-2">{m.role}</p>
              <p className="text-xs text-charcoal/50 mb-3">{m.credentials}</p>
              <span className="inline-block bg-cream text-charcoal/70 text-xs px-4 py-1.5 rounded-full">{m.specialty}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
