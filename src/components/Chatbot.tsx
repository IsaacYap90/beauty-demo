"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  from: "user" | "bot";
  text: string;
}

const responses: Record<string, string> = {
  botox: "💉 Botox starts from $388 per area. It's a quick 15-30 min procedure with minimal downtime — most clients return to work immediately! Results appear within 3-7 days and last 3-6 months. Would you like to book a consultation?",
  filler: "✨ Dermal fillers range from $588-$2,888 depending on the area and amount needed. Treatment takes 30-45 min with results visible immediately! Common areas include lips, cheeks, chin, and under-eyes. Mild swelling for 1-2 days is normal.",
  facial: "🧖‍♀️ Our Luxury Facials start from $88! We offer deep cleansing, hydrating, and anti-aging facials ranging 60-90 minutes. Zero downtime — perfect for a lunch break glow-up! Our most popular is the Glass Skin Facial at $188.",
  laser: "⚡ Laser treatments range from $288-$1,888 per session. We use the latest technology for pigmentation, acne scars, and rejuvenation. Mild redness for 1-3 days. A consultation helps us recommend the right laser for your concerns.",
  peel: "🌿 Chemical peels start from $128. They're excellent for dullness, uneven texture, and mild scarring. Light peels have no downtime; medium peels may have 3-5 days of peeling. Results are amazing — fresh, glowing skin!",
  microneedling: "🔬 Microneedling starts at $188 per session. It's fantastic for acne scars, large pores, and overall rejuvenation. Expect mild redness for 1-2 days. We recommend 4-6 sessions spaced 4 weeks apart for optimal results.",
  price: "💰 Our treatments range from $88 (facials) to $2,888 (premium fillers & body sculpting). We also have packages: Glow Up ($388), Radiance ($1,888 for 5 sessions), and Total Transform ($4,888 for 12 sessions). What's your budget range?",
  downtime: "⏱ Downtime varies: Facials & Botox = zero downtime. Fillers = 1-2 days mild swelling. Laser = 1-3 days redness. Chemical peels = 3-5 days peeling. Microneedling = 1-2 days redness. We'll give you detailed aftercare for every treatment!",
  product: "🧴 We recommend medical-grade skincare to maintain your results! Our top picks: SkinCeuticals CE Ferulic (vitamin C), La Roche-Posay SPF50 (sunscreen), and Obagi Retinol. We'll create a custom skincare routine during your consultation.",
  book: "📅 You can book directly on our website by scrolling to the booking section, or WhatsApp us at +65 8888 8888! Consultations are FREE and commitment-free. We'd love to discuss your beauty goals!",
};

function getBotResponse(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes("botox")) return responses.botox;
  if (lower.includes("filler")) return responses.filler;
  if (lower.includes("facial")) return responses.facial;
  if (lower.includes("laser")) return responses.laser;
  if (lower.includes("peel")) return responses.peel;
  if (lower.includes("microneedl") || lower.includes("needle")) return responses.microneedling;
  if (lower.includes("price") || lower.includes("cost") || lower.includes("how much") || lower.includes("package")) return responses.price;
  if (lower.includes("downtime") || lower.includes("recovery") || lower.includes("how long")) return responses.downtime;
  if (lower.includes("product") || lower.includes("skincare") || lower.includes("cream") || lower.includes("recommend")) return responses.product;
  if (lower.includes("book") || lower.includes("appointment") || lower.includes("schedule") || lower.includes("consult")) return responses.book;
  if (lower.includes("hi") || lower.includes("hello") || lower.includes("hey")) return "Hello gorgeous! 💕 I'm Bella, your beauty assistant. I can help with treatment info, pricing, downtime details, or product recommendations. What would you like to know?";
  return "Great question! 💕 I'd recommend chatting with our beauty consultants for personalized advice. You can ask me about: treatments (botox, fillers, facials, laser, peels, microneedling), pricing, downtime, skincare products, or booking. How can I help?";
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { from: "bot", text: "Hi! I'm Bella 💕 Your AI beauty assistant. Ask me about treatments, pricing, downtime, or skincare recommendations!" },
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { from: "user", text: userMsg }]);
    setTimeout(() => {
      setMessages((prev) => [...prev, { from: "bot", text: getBotResponse(userMsg) }]);
    }, 600);
  };

  return (
    <>
      {/* Toggle button */}
      <motion.button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-rose-gold text-white rounded-full shadow-lg shadow-rose-gold/30 flex items-center justify-center text-2xl hover:scale-110 transition-transform"
        whileTap={{ scale: 0.9 }}
        aria-label="Chat with Bella"
      >
        {open ? "✕" : "💬"}
      </motion.button>

      {/* Chat window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-96 bg-white rounded-3xl shadow-2xl shadow-charcoal/10 overflow-hidden border border-charcoal/5"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-rose-gold to-pink-accent p-4 text-white">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-lg">🤖</div>
                <div>
                  <h4 className="font-semibold">Bella — AI Beauty Assistant</h4>
                  <p className="text-xs text-white/80">Online • Typically replies instantly</p>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="h-80 overflow-y-auto p-4 space-y-3 bg-cream/30">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    m.from === "user"
                      ? "bg-rose-gold text-white rounded-br-sm"
                      : "bg-white text-charcoal/80 border border-charcoal/5 rounded-bl-sm"
                  }`}>
                    {m.text}
                  </div>
                </div>
              ))}
              <div ref={endRef} />
            </div>

            {/* Quick replies */}
            <div className="px-4 py-2 flex gap-2 overflow-x-auto border-t border-charcoal/5 bg-white">
              {["Pricing", "Botox", "Downtime", "Book"].map((q) => (
                <button key={q} onClick={() => { setInput(q); }}
                  className="shrink-0 text-xs px-3 py-1.5 rounded-full border border-rose-gold/30 text-rose-gold hover:bg-rose-gold hover:text-white transition-all">
                  {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="p-3 bg-white border-t border-charcoal/5">
              <div className="flex gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && send()}
                  placeholder="Ask about treatments..."
                  className="flex-1 px-4 py-2.5 rounded-full bg-blush/50 border border-charcoal/5 focus:border-rose-gold focus:outline-none text-sm"
                />
                <button onClick={send}
                  className="w-10 h-10 bg-rose-gold text-white rounded-full flex items-center justify-center hover:shadow-md transition-all">
                  →
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
