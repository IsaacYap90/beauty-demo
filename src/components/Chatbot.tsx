"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const quickReplies = ["Treatment prices", "Downtime info", "Product recs", "Book now"];

const responses: Record<string, string> = {
  "treatment prices": "Here are our popular treatments:\n\n💆 Facial: $88-$288\n💉 Botox: $388-$1,288\n✨ Fillers: $588-$2,888\n🔬 Laser: $288-$1,888\n🧪 Chemical Peel: $128-$488\n🪡 Microneedling: $188-$688\n\nWould you like to book a free consultation?",
  "downtime info": "Great question! Here's a quick guide:\n\n💆 Facial: No downtime\n💉 Botox: Minimal, 24h no exercise\n✨ Fillers: Slight swelling 2-3 days\n🔬 Laser: 3-5 days redness\n🧪 Chemical Peel: 2-7 days peeling\n🪡 Microneedling: 1-2 days redness\n\nWe'll give you detailed aftercare instructions!",
  "product recs": "Based on our most popular skincare picks:\n\n🧴 Cleanser: Gentle amino acid cleanser\n💧 Serum: Vitamin C + Hyaluronic Acid\n☀️ SPF: SPF50 mineral sunscreen (a must!)\n🌙 Night: Retinol 0.5% cream\n\nVisit us for a personalized skincare consultation!",
  "book now": "I'd love to help you book! 📅\n\nYou can:\n1. Fill out our booking form below\n2. WhatsApp us at +65 8888 8888\n3. Call us at +65 6888 8888\n\nFirst consultation is FREE! ✨",
};

type Message = { role: "bot" | "user"; text: string };

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "bot", text: "Hi! I'm Bella 🌸 your beauty assistant. Ask me about treatments, pricing, or downtime!" },
  ]);
  const [input, setInput] = useState("");

  const send = (text: string) => {
    const userMsg: Message = { role: "user", text };
    const key = Object.keys(responses).find((k) => text.toLowerCase().includes(k));
    const botMsg: Message = { role: "bot", text: key ? responses[key] : "Thanks for your question! For personalized advice, I'd recommend booking a free consultation with our team. They can assess your needs in person. 😊\n\nShall I help you book?" };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-4 sm:right-6 w-[340px] sm:w-[380px] bg-white rounded-3xl shadow-2xl z-50 overflow-hidden border border-soft-pink/50">
            <div className="bg-gradient-to-r from-rose-gold to-rose-gold-light p-4 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-lg">🌸</div>
                  <div>
                    <p className="font-semibold">Bella</p>
                    <p className="text-xs text-white/80">Beauty Assistant • Online</p>
                  </div>
                </div>
                <button onClick={() => setOpen(false)} className="text-white/80 hover:text-white">✕</button>
              </div>
            </div>
            <div className="h-72 overflow-y-auto p-4 space-y-3">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm whitespace-pre-line ${m.role === "user" ? "bg-rose-gold text-white rounded-br-md" : "bg-cream text-charcoal rounded-bl-md"}`}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>
            <div className="px-4 py-2 flex gap-2 flex-wrap">
              {quickReplies.map((qr) => (
                <button key={qr} onClick={() => send(qr)} className="text-xs px-3 py-1.5 rounded-full border border-rose-gold/30 text-rose-gold hover:bg-rose-gold hover:text-white transition-colors">
                  {qr}
                </button>
              ))}
            </div>
            <div className="p-3 border-t border-gray-100">
              <form onSubmit={(e) => { e.preventDefault(); if (input.trim()) send(input); }} className="flex gap-2">
                <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask Bella anything..." className="flex-1 px-4 py-2 rounded-full bg-cream text-sm outline-none" />
                <button type="submit" className="w-10 h-10 bg-rose-gold text-white rounded-full flex items-center justify-center hover:bg-rose-gold-light transition-colors">→</button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <button onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-4 sm:right-6 w-14 h-14 bg-rose-gold text-white rounded-full shadow-lg shadow-rose-gold/30 flex items-center justify-center text-2xl hover:bg-rose-gold-light transition-all z-50 hover:scale-110">
        {open ? "✕" : "🌸"}
      </button>
    </>
  );
}
