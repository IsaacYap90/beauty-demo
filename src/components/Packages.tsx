"use client";
import { motion } from "framer-motion";

const packages = [
  {
    name: "Glow Up",
    price: "$388",
    period: "Single Session",
    desc: "Perfect introduction to premium aesthetics",
    features: ["1 Signature Treatment", "Skin Analysis Consultation", "Personalized Skincare Advice", "Post-Treatment Care Kit"],
    highlight: false,
  },
  {
    name: "Radiance",
    price: "$1,888",
    period: "5 Sessions",
    desc: "Our most popular program for visible transformation",
    features: ["5 Customized Treatments", "AI Skin Progress Tracking", "Priority Booking", "Premium Skincare Set", "Dedicated Beauty Consultant"],
    highlight: true,
  },
  {
    name: "Total Transform",
    price: "$4,888",
    period: "12 Sessions + Extras",
    desc: "The ultimate beauty transformation journey",
    features: ["12 Premium Treatments", "Monthly AI Skin Analysis", "VIP Priority Access", "Full Skincare Regiment", "Quarterly Touch-ups", "Exclusive Member Events"],
    highlight: false,
  },
];

export default function Packages() {
  return (
    <section id="packages" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="text-rose-gold text-sm tracking-[0.2em] uppercase">Value Packages</span>
          <h2 className="text-3xl md:text-5xl font-semibold mt-2" style={{ fontFamily: "Playfair Display, serif" }}>
            Choose Your Journey
          </h2>
          <p className="text-charcoal/60 mt-4 max-w-xl mx-auto">Invest in yourself with our curated treatment programs</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`rounded-3xl p-8 relative ${
                pkg.highlight
                  ? "bg-gradient-to-b from-charcoal to-charcoal/95 text-white shadow-2xl shadow-charcoal/20 scale-105 z-10"
                  : "bg-white border border-charcoal/10 hover:border-rose-gold/30 hover:shadow-xl transition-all"
              }`}
            >
              {pkg.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-rose-gold text-white text-xs px-4 py-1 rounded-full">
                  Most Popular
                </div>
              )}
              <h3 className="text-xl font-semibold" style={{ fontFamily: "Playfair Display, serif" }}>{pkg.name}</h3>
              <p className={`text-sm mt-1 ${pkg.highlight ? "text-white/60" : "text-charcoal/60"}`}>{pkg.desc}</p>
              <div className="mt-6 mb-6">
                <span className="text-4xl font-bold">{pkg.price}</span>
                <span className={`text-sm ml-2 ${pkg.highlight ? "text-white/60" : "text-charcoal/40"}`}>{pkg.period}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <span className="text-rose-gold mt-0.5">✓</span>
                    <span className={pkg.highlight ? "text-white/80" : "text-charcoal/70"}>{f}</span>
                  </li>
                ))}
              </ul>
              <a href="#booking"
                className={`block text-center py-3 rounded-full font-medium transition-all ${
                  pkg.highlight
                    ? "bg-rose-gold text-white hover:shadow-lg"
                    : "border-2 border-rose-gold/30 text-rose-gold hover:bg-rose-gold hover:text-white"
                }`}>
                Get Started
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
