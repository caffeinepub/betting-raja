import { openWhatsApp } from '../utils/whatsapp';
import { MessageCircle, Phone, Mail, Shield, Award } from 'lucide-react';
import { SiInstagram, SiYoutube, SiTelegram, SiWhatsapp } from 'react-icons/si';

const quickLinks = [
  'Sports Betting', 'Live Casino', 'Poker Rooms', 'Football Betting',
  'Cricket Betting', 'Promotions', 'VIP Program', 'Refer & Earn',
];

const supportLinks = [
  'How to Register', 'Deposit Methods', 'Withdrawal Guide',
  'Responsible Gaming', 'Terms & Conditions', 'Privacy Policy', 'FAQ',
];

export default function Footer() {
  const year = new Date().getFullYear();
  const appId = encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'betting-raja');

  return (
    <footer className="bg-footer border-t border-gold/20">
      {/* Top CTA Strip */}
      <div className="bg-gradient-to-r from-crimson-dark via-crimson to-crimson-dark py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-white font-black text-xl md:text-2xl">Ready to Start Winning?</h3>
            <p className="text-white/70 text-sm">Join 10 Lakh+ players on Betting Raja today!</p>
          </div>
          <button
            onClick={openWhatsApp}
            className="btn-glow flex items-center gap-2 px-8 py-3 rounded-full font-black text-near-black cursor-pointer whitespace-nowrap"
          >
            <MessageCircle size={20} />
            Get Your ID on WhatsApp
          </button>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <button onClick={openWhatsApp} className="flex items-center gap-2 mb-4 cursor-pointer group">
              <img
                src="/assets/generated/logo-icon.dim_128x128.png"
                alt="Betting Raja"
                className="w-10 h-10 rounded-full ring-2 ring-gold/40 group-hover:ring-gold transition-all"
              />
              <span className="text-xl font-black text-gradient-gold">BETTING RAJA</span>
            </button>
            <p className="text-white/50 text-sm leading-relaxed mb-5">
              India's most trusted premium betting and gaming platform. Secure, fast, and rewarding.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {[
                { icon: <SiWhatsapp size={18} />, label: 'WhatsApp' },
                { icon: <SiTelegram size={18} />, label: 'Telegram' },
                { icon: <SiInstagram size={18} />, label: 'Instagram' },
                { icon: <SiYoutube size={18} />, label: 'YouTube' },
              ].map((social) => (
                <button
                  key={social.label}
                  onClick={openWhatsApp}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full bg-gold/10 border border-gold/20 hover:bg-gold/20 hover:border-gold/50 text-gold flex items-center justify-center transition-all duration-200 cursor-pointer"
                >
                  {social.icon}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gold font-black text-sm uppercase tracking-widest mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link}>
                  <button
                    onClick={openWhatsApp}
                    className="text-white/50 hover:text-gold text-sm transition-colors duration-200 cursor-pointer flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-gold/40 group-hover:bg-gold transition-colors" />
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-gold font-black text-sm uppercase tracking-widest mb-4">Support</h4>
            <ul className="space-y-2">
              {supportLinks.map((link) => (
                <li key={link}>
                  <button
                    onClick={openWhatsApp}
                    className="text-white/50 hover:text-gold text-sm transition-colors duration-200 cursor-pointer flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-gold/40 group-hover:bg-gold transition-colors" />
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-gold font-black text-sm uppercase tracking-widest mb-4">Contact Us</h4>
            <div className="space-y-4">
              <button
                onClick={openWhatsApp}
                className="flex items-center gap-3 text-white/50 hover:text-gold transition-colors cursor-pointer group"
              >
                <div className="w-9 h-9 rounded-full bg-green-700/20 border border-green-700/30 flex items-center justify-center group-hover:bg-green-700/30 transition-colors">
                  <SiWhatsapp size={16} className="text-green-400" />
                </div>
                <div>
                  <p className="text-xs text-white/30">WhatsApp</p>
                  <p className="text-sm font-semibold">+91 75789 00242</p>
                </div>
              </button>
              <button
                onClick={openWhatsApp}
                className="flex items-center gap-3 text-white/50 hover:text-gold transition-colors cursor-pointer group"
              >
                <div className="w-9 h-9 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                  <Mail size={16} className="text-gold" />
                </div>
                <div>
                  <p className="text-xs text-white/30">Email</p>
                  <p className="text-sm font-semibold">support@bettingraja.com</p>
                </div>
              </button>
              <button
                onClick={openWhatsApp}
                className="flex items-center gap-3 text-white/50 hover:text-gold transition-colors cursor-pointer group"
              >
                <div className="w-9 h-9 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                  <Phone size={16} className="text-gold" />
                </div>
                <div>
                  <p className="text-xs text-white/30">24/7 Support</p>
                  <p className="text-sm font-semibold">Always Available</p>
                </div>
              </button>
            </div>

            {/* Trust Badges */}
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="flex items-center gap-1 text-xs text-white/40 bg-white/5 rounded-full px-3 py-1">
                <Shield size={10} className="text-green-400" /> SSL Secured
              </span>
              <span className="flex items-center gap-1 text-xs text-white/40 bg-white/5 rounded-full px-3 py-1">
                <Award size={10} className="text-gold" /> Licensed
              </span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent mb-6" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center">
          <p className="text-white/30 text-xs">
            © {year} Betting Raja. All rights reserved. | 18+ Only | Play Responsibly
          </p>
          <p className="text-white/30 text-xs">
            Built with{' '}
            <span className="text-crimson-light">♥</span>{' '}
            using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:text-gold/80 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
