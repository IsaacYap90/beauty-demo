"use client";
import { motion } from "framer-motion";

const packages = [
  {
    name: "Glow Up",
    price: "$388",
    period: "Single Session",
    features: ["1 Signature Facial", "Skin Analysis Report", "Personalized Skincare Plan", "Post-Treatment Kit"],
    popular: false,
  },
  {
    name: "Radiance",
    price: "$1,888",
    period: "5 Sessions",
    features: ["5 Premium Treatments", "AI Skin Tracking", "Monthly Progress Review", "Priority Booking", "Product Discounts 15%"],
    popular: true,
  },
  {
    name: "Total Transform",
    price: "$4,888",
    period: "12 Sessions",
    features: ["12 Any Treatments", "Dedicated Aesthetician", "Bi-weekly Check-ins", "VIP Priority Access", "Product Discounts 25%", "Complimentary Touch-ups"],
    popular: false,
  },
];

export default function Packages() {
  return (
    <section id="packages" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <p className="text-rose-gold tracking-widest uppercase text-sm mb-2">Value Packages</p>
          <h2 className="text-4xl font-serif font-bold text-charcoal mb-4">Choose Your Journey</h2>
          <p className="text-charcoal/60">Flexible packages designed for every stage of your beauty journey</p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((pkg, i) => (
            <motion.div key={pkg.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}
              className={`relative rounded-3xl p-8 ${pkg.popular ? "bg-charcoal text-white shadow-2xl scale-105" : "bg-cream border border-gray-100"}`}>
              {pkg.popular && <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-rose-gold text-white text-xs px-4 py-1 rounded-full">Most Popular</span>}
              <h3 className="font-serif text-2xl font-bold mb-1">{pkg.name}</h3>
              <p className={`text-sm mb-4 ${pkg.popular ? "text-white/60" : "text-charcoal/50"}`}>{pkg.period}</p>
              <div className="mb-6">
                <span className={`text-4xl font-bold ${pkg.popular ? "text-rose-gold-light" : "text-rose-gold"}`}>{pkg.price}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <span className={pkg.popular ? "text-rose-gold-light" : "text-rose-gold"}>✓</span> {f}
                  </li>
                ))}
              </ul>
              <a href="#booking" className={`block text-center py-3 rounded-full transition-all ${pkg.popular ? "bg-rose-gold text-white hover:bg-rose-gold-light" : "border-2 border-rose-gold text-rose-gold hover:bg-rose-gold hover:text-white"}`}>
                Get Started
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
