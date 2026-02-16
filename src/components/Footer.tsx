"use client";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">✨</span>
              <div>
                <span className="font-serif text-xl font-bold">Glow Aesthetics</span>
                <span className="text-rose-gold-light text-xs ml-1">光彩美学</span>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed">Singapore&apos;s premier aesthetic clinic. Science meets artistry for naturally beautiful results.</p>
          </div>
          <div>
            <h4 className="font-serif text-lg mb-4">Treatments</h4>
            <ul className="space-y-2 text-white/50 text-sm">
              <li>Signature Facial</li><li>Botox & Fillers</li><li>Laser Treatments</li><li>Body Sculpting</li>
            </ul>
          </div>
          <div>
            <h4 className="font-serif text-lg mb-4">Visit Us</h4>
            <div className="text-white/50 text-sm space-y-2">
              <p>📍 123 Orchard Road, #08-01<br />Singapore 238888</p>
              <p>📞 +65 6888 8888</p>
              <p>📱 +65 8888 8888 (WhatsApp)</p>
              <p>✉️ hello@glowaesthetics.sg</p>
            </div>
          </div>
          <div>
            <h4 className="font-serif text-lg mb-4">Hours</h4>
            <div className="text-white/50 text-sm space-y-2">
              <p>Mon - Fri: 10am - 8pm</p>
              <p>Saturday: 10am - 6pm</p>
              <p>Sunday: 11am - 5pm</p>
              <p>Public Holidays: Closed</p>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-xs text-white/30">
            <span>© 2025 Glow Aesthetics SG</span>
            <span>MOH Licensed</span>
            <span>SFA Certified</span>
          </div>
          <a href="https://ionicx.ai" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full transition-colors">
            <span className="text-xs text-white/50">Powered by</span>
            <span className="text-sm font-semibold text-rose-gold-light">IonicX AI</span>
            <span className="text-xs">⚡</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
