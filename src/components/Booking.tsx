"use client";
import { useState } from "react";
import { motion } from "framer-motion";

const treatments = ["Luxury Facial", "Botox", "Dermal Fillers", "Laser Treatment", "Chemical Peel", "Microneedling", "Body Sculpting", "Hair Removal", "Not sure — need consultation"];

export default function Booking() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="booking" className="py-20 md:py-28 bg-gradient-to-b from-white to-blush/50">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <span className="text-rose-gold text-sm tracking-[0.2em] uppercase">Get Started</span>
          <h2 className="text-3xl md:text-5xl font-semibold mt-2" style={{ fontFamily: "Playfair Display, serif" }}>
            Book Your Consultation
          </h2>
          <p className="text-charcoal/60 mt-4 max-w-xl mx-auto">
            Take the first step towards your beauty goals. Consultations are complimentary and commitment-free.
          </p>
        </motion.div>

        {!submitted ? (
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
            className="bg-white rounded-3xl shadow-xl shadow-rose-gold/5 p-8 md:p-12"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2 text-charcoal/70">Full Name *</label>
                <input type="text" required placeholder="Your name"
                  className="w-full px-4 py-3 rounded-xl border border-charcoal/10 focus:border-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/10 transition-all" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-charcoal/70">Phone Number *</label>
                <input type="tel" required placeholder="+65 9XXX XXXX"
                  className="w-full px-4 py-3 rounded-xl border border-charcoal/10 focus:border-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/10 transition-all" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-charcoal/70">Email *</label>
                <input type="email" required placeholder="you@email.com"
                  className="w-full px-4 py-3 rounded-xl border border-charcoal/10 focus:border-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/10 transition-all" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-charcoal/70">Preferred Date</label>
                <input type="date"
                  className="w-full px-4 py-3 rounded-xl border border-charcoal/10 focus:border-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/10 transition-all" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-charcoal/70">Treatment Interest *</label>
                <select required defaultValue=""
                  className="w-full px-4 py-3 rounded-xl border border-charcoal/10 focus:border-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/10 transition-all bg-white">
                  <option value="" disabled>Select a treatment</option>
                  {treatments.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-charcoal/70">Main Skin Concern</label>
                <input type="text" placeholder="e.g., acne scars, wrinkles, pigmentation"
                  className="w-full px-4 py-3 rounded-xl border border-charcoal/10 focus:border-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/10 transition-all" />
              </div>
            </div>
            <button type="submit"
              className="w-full mt-8 bg-rose-gold text-white py-4 rounded-full text-lg font-medium hover:shadow-lg hover:shadow-rose-gold/25 transition-all hover:-translate-y-0.5">
              Book My Free Consultation ✨
            </button>
            <p className="text-center text-xs text-charcoal/40 mt-4">We respect your privacy. No spam, ever.</p>
          </motion.form>
        ) : (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl shadow-xl p-12 text-center">
            <div className="text-5xl mb-4">💝</div>
            <h3 className="text-2xl font-semibold mb-3" style={{ fontFamily: "Playfair Display, serif" }}>
              Booking Received!
            </h3>
            <p className="text-charcoal/60 max-w-md mx-auto">
              Thank you for choosing Glow Aesthetics. Our team will contact you within 2 hours to confirm your appointment. We can&apos;t wait to meet you!
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
