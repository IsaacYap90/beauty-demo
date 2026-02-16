"use client";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white/70">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl text-rose-gold">✦</span>
              <div>
                <span className="text-xl font-semibold text-white" style={{ fontFamily: "Playfair Display, serif" }}>
                  Glow Aesthetics
                </span>
                <span className="text-[10px] block text-rose-gold tracking-[0.3em]">光彩美学</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed">
              Singapore&apos;s premier AI-powered aesthetic clinic. Where science meets beauty for transformative results.
            </p>
          </div>

          {/* Treatments */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Treatments</h4>
            <ul className="space-y-2 text-sm">
              {["Luxury Facials", "Botox & Fillers", "Laser Treatments", "Chemical Peels", "Microneedling", "Body Sculpting"].map((t) => (
                <li key={t}>
                  <a href="#treatments" className="hover:text-rose-gold transition-colors">{t}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Visit Us</h4>
            <ul className="space-y-3 text-sm">
              <li>📍 391B Orchard Road, #12-01<br />Ngee Ann City Tower B<br />Singapore 238874</li>
              <li>📞 +65 8888 8888</li>
              <li>📧 hello@glowaesthetics.sg</li>
              <li>🕐 Mon–Sat: 10AM–8PM<br />Sun: 10AM–5PM</li>
            </ul>
          </div>

          {/* Certifications */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Certifications</h4>
            <ul className="space-y-2 text-sm">
              <li>✓ MOH Licensed</li>
              <li>✓ SFA Certified</li>
              <li>✓ ISO 9001:2015</li>
              <li>✓ CIDESCO Certified Staff</li>
              <li>✓ Allergan Partner</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            © 2025 Glow Aesthetics SG. All rights reserved. This is a demo website.
          </p>
          <a
            href="https://ionicx.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full transition-colors group"
          >
            <span className="text-xs text-white/50 group-hover:text-white/70">Powered by</span>
            <span className="text-sm font-semibold text-rose-gold">IonicX AI</span>
            <span className="text-xs">⚡</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
