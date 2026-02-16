"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const questions = [
  { q: "What's your skin type?", opts: ["Oily", "Dry", "Combination", "Sensitive", "Normal"] },
  { q: "What's your main concern?", opts: ["Acne & Scars", "Fine Lines & Wrinkles", "Pigmentation", "Dull Skin", "Pores & Texture"] },
  { q: "What's your age range?", opts: ["18-25", "26-35", "36-45", "46-55", "55+"] },
  { q: "What's your budget per session?", opts: ["Under $200", "$200-$500", "$500-$1,000", "$1,000-$2,000", "$2,000+"] },
  { q: "Treatment preference?", opts: ["Non-invasive only", "Minimal downtime", "Open to all options", "Quick lunchtime treatments", "Comprehensive program"] },
];

const recommendations: Record<string, { title: string; treatments: string[]; price: string }> = {
  "Acne & Scars": { title: "Clear Skin Revival", treatments: ["Chemical Peel", "Microneedling", "LED Therapy"], price: "$388 - $1,888" },
  "Fine Lines & Wrinkles": { title: "Age-Defying Luxe", treatments: ["Botox", "Dermal Fillers", "HIFU Laser"], price: "$588 - $2,888" },
  "Pigmentation": { title: "Brightening Program", treatments: ["Pico Laser", "Chemical Peel", "Vitamin C Infusion"], price: "$288 - $1,288" },
  "Dull Skin": { title: "Radiance Boost", treatments: ["HydraFacial", "Microneedling", "Oxygen Facial"], price: "$188 - $888" },
  "Pores & Texture": { title: "Skin Refinement", treatments: ["Fractional Laser", "Microneedling", "Chemical Peel"], price: "$388 - $1,588" },
};

export default function SkinQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (opt: string) => {
    const newAnswers = [...answers, opt];
    setAnswers(newAnswers);
    if (step < questions.length - 1) setStep(step + 1);
  };

  const handleSubmit = () => {
    if (name && email) setShowResult(true);
  };

  const rec = recommendations[answers[1]] || recommendations["Dull Skin"];

  return (
    <section id="skin-quiz" className="py-20 bg-gradient-to-b from-white to-cream">
      <div className="max-w-3xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <p className="text-rose-gold tracking-widest uppercase text-sm mb-2">AI-Powered</p>
          <h2 className="text-4xl font-serif font-bold text-charcoal mb-4">Skin Analysis Quiz</h2>
          <p className="text-charcoal/60">Discover your personalized treatment plan in 60 seconds</p>
        </motion.div>

        <div className="bg-white rounded-3xl shadow-xl shadow-rose-gold/5 p-8 sm:p-12">
          {!showResult && answers.length < questions.length && (
            <AnimatePresence mode="wait">
              <motion.div key={step} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
                <div className="flex gap-1 mb-8">
                  {questions.map((_, i) => (
                    <div key={i} className={`h-1.5 flex-1 rounded-full transition-colors ${i <= step ? "bg-rose-gold" : "bg-gray-200"}`} />
                  ))}
                </div>
                <p className="text-sm text-rose-gold mb-2">Question {step + 1} of {questions.length}</p>
                <h3 className="text-2xl font-serif mb-6">{questions[step].q}</h3>
                <div className="grid gap-3">
                  {questions[step].opts.map((opt) => (
                    <button key={opt} onClick={() => handleAnswer(opt)} className="text-left px-6 py-4 rounded-2xl border border-gray-200 hover:border-rose-gold hover:bg-blush transition-all text-charcoal/80 hover:text-rose-gold">
                      {opt}
                    </button>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          )}

          {!showResult && answers.length >= questions.length && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h3 className="text-2xl font-serif mb-2">Almost there! ✨</h3>
              <p className="text-charcoal/60 mb-6">Enter your details to receive your personalized treatment plan</p>
              <div className="space-y-4">
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-rose-gold focus:ring-1 focus:ring-rose-gold outline-none" />
                <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email address" className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-rose-gold focus:ring-1 focus:ring-rose-gold outline-none" />
                <button onClick={handleSubmit} className="w-full bg-rose-gold text-white py-4 rounded-xl text-lg hover:bg-rose-gold-light transition-colors">
                  Get My Treatment Plan →
                </button>
              </div>
            </motion.div>
          )}

          {showResult && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
              <div className="text-5xl mb-4">🎉</div>
              <h3 className="text-3xl font-serif mb-2">Your Plan: {rec.title}</h3>
              <p className="text-charcoal/60 mb-6">Based on your skin profile, we recommend:</p>
              <div className="bg-cream rounded-2xl p-6 mb-6">
                <div className="space-y-3">
                  {rec.treatments.map((t) => (
                    <div key={t} className="flex items-center gap-3">
                      <span className="w-2 h-2 bg-rose-gold rounded-full" />
                      <span>{t}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-rose-gold font-semibold text-lg">{rec.price}</p>
              </div>
              <a href="#booking" className="inline-block bg-rose-gold text-white px-8 py-3 rounded-full hover:bg-rose-gold-light transition-colors">
                Book Your Consultation
              </a>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
