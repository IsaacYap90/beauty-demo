"use client";
import { useState } from "react";
import { motion } from "framer-motion";

const treatmentOptions = ["Signature Facial", "Botox", "Dermal Fillers", "Laser Treatment", "Chemical Peel", "Microneedling", "Body Sculpting", "Laser Hair Removal"];

export default function Booking() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="booking" className="py-20 bg-gradient-to-b from-white to-cream">
      <div className="max-w-3xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <p className="text-rose-gold tracking-widest uppercase text-sm mb-2">Get Started</p>
          <h2 className="text-4xl font-serif font-bold text-charcoal mb-4">Book Your Consultation</h2>
          <p className="text-charcoal/60">First consultation is complimentary. We&apos;ll create a personalized plan just for you.</p>
        </motion.div>
        {!submitted ? (
          <motion.form initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
            className="bg-white rounded-3xl shadow-xl shadow-rose-gold/5 p-8 sm:p-12 space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <input required placeholder="Full Name *" className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-rose-gold focus:ring-1 focus:ring-rose-gold outline-none" />
              <input required placeholder="Phone Number *" type="tel" className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-rose-gold focus:ring-1 focus:ring-rose-gold outline-none" />
            </div>
            <input required placeholder="Email Address *" type="email" className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-rose-gold focus:ring-1 focus:ring-rose-gold outline-none" />
            <select className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-rose-gold focus:ring-1 focus:ring-rose-gold outline-none text-charcoal/70">
              <option value="">Treatment Interest</option>
              {treatmentOptions.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
            <textarea placeholder="Describe your skin concern..." rows={3} className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-rose-gold focus:ring-1 focus:ring-rose-gold outline-none resize-none" />
            <input type="date" className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-rose-gold focus:ring-1 focus:ring-rose-gold outline-none text-charcoal/70" />
            <button type="submit" className="w-full bg-rose-gold text-white py-4 rounded-xl text-lg font-medium hover:bg-rose-gold-light transition-colors">
              Book Free Consultation ✨
            </button>
            <p className="text-xs text-center text-charcoal/40">We&apos;ll respond within 2 hours during business hours</p>
          </motion.form>
        ) : (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-3xl shadow-xl p-12 text-center">
            <div className="text-5xl mb-4">💝</div>
            <h3 className="text-2xl font-serif mb-2">Thank You!</h3>
            <p className="text-charcoal/60">We&apos;ve received your booking request. Our team will contact you within 2 hours to confirm your appointment.</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
