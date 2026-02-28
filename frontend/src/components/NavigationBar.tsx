import { useState } from 'react';
import { Menu, X, Crown, MessageCircle } from 'lucide-react';
import { openWhatsApp } from '../utils/whatsapp';

const navLinks = [
  { label: 'Sports', icon: '⚽' },
  { label: 'Casino', icon: '🎰' },
  { label: 'Live Games', icon: '🎮' },
  { label: 'Promotions', icon: '🎁' },
  { label: 'Support', icon: '💬' },
];

export default function NavigationBar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-nav border-b border-gold/20 shadow-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button
            onClick={openWhatsApp}
            className="flex items-center gap-2 md:gap-3 group cursor-pointer"
          >
            <div className="relative w-10 h-10 md:w-12 md:h-12 flex-shrink-0">
              <img
                src="/assets/generated/logo-icon.dim_128x128.png"
                alt="Betting Raja Logo"
                className="w-full h-full object-contain rounded-full ring-2 ring-gold/60 group-hover:ring-gold transition-all duration-300"
              />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-xl md:text-2xl font-black tracking-wider text-gradient-gold">
                BETTING RAJA
              </span>
              <span className="text-[10px] md:text-xs text-gold/60 tracking-widest uppercase font-medium">
                Premium Gaming Platform
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={openWhatsApp}
                className="nav-link group flex items-center gap-1.5 px-4 py-2 rounded-md text-sm font-semibold text-white/80 hover:text-gold transition-all duration-200 hover:bg-gold/10 cursor-pointer"
              >
                <span className="text-base">{link.icon}</span>
                {link.label}
              </button>
            ))}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={openWhatsApp}
              className="hidden sm:flex items-center gap-2 btn-glow px-4 py-2 rounded-full text-sm font-bold text-near-black cursor-pointer"
            >
              <MessageCircle size={16} />
              Join Now
            </button>
            <button
              className="md:hidden text-gold p-2 rounded-md hover:bg-gold/10 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-nav border-t border-gold/20 px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={(e) => { openWhatsApp(e); setMobileOpen(false); }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-white/80 hover:text-gold hover:bg-gold/10 transition-all duration-200 font-semibold cursor-pointer"
            >
              <span className="text-lg">{link.icon}</span>
              {link.label}
            </button>
          ))}
          <button
            onClick={openWhatsApp}
            className="w-full mt-3 btn-glow py-3 rounded-full font-bold text-near-black flex items-center justify-center gap-2 cursor-pointer"
          >
            <MessageCircle size={18} />
            Join Now on WhatsApp
          </button>
        </div>
      )}
    </header>
  );
}
