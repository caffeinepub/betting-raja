import { openWhatsApp } from '../utils/whatsapp';
import { MessageCircle, Star, Trophy, Zap } from 'lucide-react';

const stats = [
  { value: '10L+', label: 'Active Players', icon: '👥' },
  { value: '₹500Cr+', label: 'Winnings Paid', icon: '💰' },
  { value: '24/7', label: 'Live Support', icon: '🎧' },
  { value: '500+', label: 'Games Available', icon: '🎮' },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-[85vh] flex flex-col justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/assets/generated/hero-banner.dim_1440x600.png')" }}
      />
      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-near-black via-near-black/80 to-near-black/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-near-black via-transparent to-near-black/60" />

      {/* Animated glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-crimson/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-gold/15 border border-gold/30 rounded-full px-4 py-1.5 mb-6">
            <Star size={14} className="text-gold fill-gold" />
            <span className="text-gold text-sm font-semibold tracking-wide">India's #1 Premium Betting Platform</span>
            <Star size={14} className="text-gold fill-gold" />
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-tight mb-6">
            <span className="text-gradient-gold block">BETTING RAJA</span>
            <span className="text-white text-3xl sm:text-4xl md:text-5xl font-bold block mt-2">
              Win Big. Play Smart.
            </span>
            <span className="text-crimson-light text-2xl sm:text-3xl font-semibold block mt-1">
              Live Every Moment.
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-white/70 text-lg md:text-xl leading-relaxed mb-8 max-w-xl">
            Experience the thrill of premium sports betting, live casino games, and exclusive tournaments. 
            Join millions of winners today!
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <button
              onClick={openWhatsApp}
              className="btn-glow flex items-center justify-center gap-3 px-8 py-4 rounded-full text-lg font-black text-near-black cursor-pointer group"
            >
              <MessageCircle size={22} className="group-hover:scale-110 transition-transform" />
              Get Your ID Now
              <Zap size={18} className="group-hover:scale-110 transition-transform" />
            </button>
            <button
              onClick={openWhatsApp}
              className="flex items-center justify-center gap-3 px-8 py-4 rounded-full text-lg font-bold text-gold border-2 border-gold/50 hover:border-gold hover:bg-gold/10 transition-all duration-300 cursor-pointer"
            >
              <Trophy size={20} />
              View Promotions
            </button>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-3">
            {['🔒 100% Secure', '⚡ Instant Withdrawal', '🏆 Trusted Platform', '📱 Mobile Friendly'].map((badge) => (
              <span key={badge} className="text-xs text-white/60 bg-white/5 border border-white/10 rounded-full px-3 py-1">
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="relative z-10 bg-gradient-to-r from-crimson/80 via-crimson-dark/90 to-crimson/80 border-t border-gold/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat) => (
              <button
                key={stat.label}
                onClick={openWhatsApp}
                className="flex flex-col items-center text-center py-2 cursor-pointer hover:scale-105 transition-transform"
              >
                <span className="text-2xl mb-1">{stat.icon}</span>
                <span className="text-gold font-black text-xl md:text-2xl">{stat.value}</span>
                <span className="text-white/70 text-xs md:text-sm">{stat.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
