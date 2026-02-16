"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const questions = [
  {
    q: "What's your skin type?",
    options: ["Oily", "Dry", "Combination", "Sensitive", "Normal"],
  },
  {
    q: "What's your main concern?",
    options: ["Acne & Scars", "Wrinkles & Fine Lines", "Pigmentation", "Dullness", "Pores & Texture"],
  },
  {
    q: "What's your age range?",
    options: ["18–25", "26–35", "36–45", "46–55", "55+"],
  },
  {
    q: "What's your budget per session?",
    options: ["Under $200", "$200–$500", "$500–$1,000", "$1,000–$2,000", "$2,000+"],
  },
  {
    q: "Treatment preference?",
    options: ["Non-invasive only", "Minimal downtime", "Open to all options", "Quick lunchtime treatments", "Comprehensive programs"],
  },
];

const recommendations: Record<string, { title: string; treatments: string[]; desc: string }> = {
  "Acne & Scars": {
    title: "Clear Skin Program",
    treatments: ["Chemical Peel", "Microneedling", "Laser Resurfacing"],
    desc: "A targeted program to clear active acne and fade scars, revealing smooth, confident skin.",
  },
  "Wrinkles & Fine Lines": {
    title: "Age-Defying Program",
    treatments: ["Botox", "Dermal Fillers", "Laser Rejuvenation"],
    desc: "Turn back the clock with our premium anti-aging treatments for naturally youthful results.",
  },
  "Pigmentation": {
    title: "Radiance Restore Program",
    treatments: ["Laser Treatment", "Chemical Peel", "Luxury Facial"],
    desc: "Even out your skin tone and restore luminous, glass-like skin with our brightening protocol.",
  },
  "Dullness": {
    title: "Glow Revival Program",
    treatments: ["Luxury Facial", "Microneedling", "Chemical Peel"],
    desc: "Revive tired, dull skin with our signature glow-boosting treatments for instant radiance.",
  },
  "Pores & Texture": {
    title: "Silk Skin Program",
    treatments: ["Microneedling", "Laser Treatment", "Chemical Peel"],
    desc: "Refine pores and smooth skin texture for a flawless, airbrushed finish.",
  },
};

export default function SkinQuiz() {
  const [step, setStep] = useState(-1); // -1 = intro
  const [answers, setAnswers] = useState<string[]>([]);
  const [lead, setLead] = useState({ name: "", email: "", phone: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleAnswer = (ans: string) => {
    const next = [...answers, ans];
    setAnswers(next);
    setStep(step + 1);
  };

  const concern = answers[1] || "Dullness";
  const rec = recommendations[concern] || recommendations["Dullness"];

  return (
    <section id="quiz" className="py-20 md:py-28 bg-gradient-to-b from-white to-blush/50">
      <div className="max-w-3xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-rose-gold text-sm tracking-[0.2em] uppercase">AI-Powered</span>
          <h2 className="text-3xl md:text-4xl font-semibold mt-2" style={{ fontFamily: "Playfair Display, serif" }}>
            Skin Analysis Quiz
          </h2>
          <p className="text-charcoal/60 mt-3">Discover your personalized treatment plan in 60 seconds</p>
        </motion.div>

        <div className="bg-white rounded-3xl shadow-xl shadow-rose-gold/5 p-8 md:p-12 min-h-[400px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {step === -1 && (
              <motion.div key="intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center">
                <div className="text-6xl mb-6">🔬</div>
                <h3 className="text-2xl font-semibold mb-3" style={{ fontFamily: "Playfair Display, serif" }}>
                  Ready for Your Skin Analysis?
                </h3>
                <p className="text-charcoal/60 mb-8 max-w-md mx-auto">
                  Answer 5 quick questions and our AI will recommend the perfect treatment plan for your skin goals.
                </p>
                <button onClick={() => setStep(0)}
                  className="bg-rose-gold text-white px-8 py-3 rounded-full hover:shadow-lg transition-all">
                  Start Quiz ✨
                </button>
              </motion.div>
            )}

            {step >= 0 && step < 5 && (
              <motion.div key={`q-${step}`} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                className="w-full">
                <div className="flex gap-1 mb-8">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-500 ${i <= step ? "bg-rose-gold" : "bg-charcoal/10"}`} />
                  ))}
                </div>
                <p className="text-sm text-rose-gold mb-2">Question {step + 1} of 5</p>
                <h3 className="text-xl md:text-2xl font-semibold mb-6" style={{ fontFamily: "Playfair Display, serif" }}>
                  {questions[step].q}
                </h3>
                <div className="grid gap-3">
                  {questions[step].options.map((opt) => (
                    <button key={opt} onClick={() => handleAnswer(opt)}
                      className="text-left px-6 py-4 rounded-2xl border border-charcoal/10 hover:border-rose-gold hover:bg-blush/50 transition-all duration-300 group">
                      <span className="group-hover:text-rose-gold transition-colors">{opt}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step >= 5 && !submitted && (
              <motion.div key="result" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full">
                <div className="text-center mb-8">
                  <div className="text-4xl mb-4">✨</div>
                  <h3 className="text-2xl font-semibold" style={{ fontFamily: "Playfair Display, serif" }}>
                    Your Recommended Plan
                  </h3>
                  <p className="text-rose-gold font-medium mt-1">{rec.title}</p>
                  <p className="text-charcoal/60 mt-3 max-w-md mx-auto text-sm">{rec.desc}</p>
                </div>
                <div className="flex flex-wrap gap-2 justify-center mb-8">
                  {rec.treatments.map((t) => (
                    <span key={t} className="bg-blush text-rose-gold px-4 py-2 rounded-full text-sm">{t}</span>
                  ))}
                </div>
                <div className="border-t border-charcoal/10 pt-6">
                  <p className="text-sm text-charcoal/60 mb-4 text-center">Get your full personalized plan — enter your details:</p>
                  <div className="grid gap-3 max-w-sm mx-auto">
                    <input type="text" placeholder="Your name" value={lead.name} onChange={(e) => setLead({ ...lead, name: e.target.value })}
                      className="px-4 py-3 rounded-xl border border-charcoal/10 focus:border-rose-gold focus:outline-none transition-colors" />
                    <input type="email" placeholder="Email" value={lead.email} onChange={(e) => setLead({ ...lead, email: e.target.value })}
                      className="px-4 py-3 rounded-xl border border-charcoal/10 focus:border-rose-gold focus:outline-none transition-colors" />
                    <input type="tel" placeholder="Phone (optional)" value={lead.phone} onChange={(e) => setLead({ ...lead, phone: e.target.value })}
                      className="px-4 py-3 rounded-xl border border-charcoal/10 focus:border-rose-gold focus:outline-none transition-colors" />
                    <button onClick={() => setSubmitted(true)}
                      className="bg-rose-gold text-white py-3 rounded-xl hover:shadow-lg transition-all mt-2">
                      Get My Plan →
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {submitted && (
              <motion.div key="thanks" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
                <div className="text-5xl mb-4">💝</div>
                <h3 className="text-2xl font-semibold mb-3" style={{ fontFamily: "Playfair Display, serif" }}>
                  Thank You, {lead.name || "Beautiful"}!
                </h3>
                <p className="text-charcoal/60 max-w-md mx-auto">
                  We&apos;ll send your personalized {rec.title} to your email within 24 hours. 
                  A beauty consultant will reach out to schedule your first session.
                </p>
                <a href="#booking" className="inline-block mt-6 bg-rose-gold text-white px-8 py-3 rounded-full hover:shadow-lg transition-all">
                  Book Now — Skip the Wait
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
