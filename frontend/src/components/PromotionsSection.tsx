import { openWhatsApp } from '../utils/whatsapp';
import { Gift, Zap, Star, Shield, ArrowRight } from 'lucide-react';

const promotions = [
  {
    icon: <Gift size={32} className="text-gold" />,
    title: 'Welcome Bonus',
    subtitle: 'Up to ₹10,000',
    description: 'Get a 100% match bonus on your first deposit. Start your winning journey with double the funds!',
    cta: 'Claim Bonus',
    highlight: true,
    badge: '🔥 Most Popular',
  },
  {
    icon: <Zap size={32} className="text-gold" />,
    title: 'Daily Cashback',
    subtitle: '10% Every Day',
    description: 'Receive 10% cashback on your daily losses. We\'ve got your back every single day!',
    cta: 'Get Cashback',
    highlight: false,
    badge: '⚡ Daily Offer',
  },
  {
    icon: <Star size={32} className="text-gold" />,
    title: 'Loyalty Rewards',
    subtitle: 'VIP Points System',
    description: 'Earn points on every bet. Redeem for cash, free bets, and exclusive VIP privileges.',
    cta: 'Join VIP',
    highlight: false,
    badge: '👑 VIP Exclusive',
  },
  {
    icon: <Shield size={32} className="text-gold" />,
    title: 'Refer & Earn',
    subtitle: '₹500 Per Referral',
    description: 'Invite friends and earn ₹500 for every successful referral. No limit on earnings!',
    cta: 'Refer Now',
    highlight: false,
    badge: '💎 Unlimited',
  },
];

export default function PromotionsSection() {
  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/assets/generated/promo-banner.dim_1440x400.png')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-near-black via-near-black/92 to-near-black" />
      <div className="absolute inset-0 bg-gradient-to-r from-crimson/10 via-transparent to-crimson/10" />

      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gold/15 border border-gold/30 rounded-full px-4 py-1.5 mb-4">
            <Gift size={14} className="text-gold" />
            <span className="text-gold text-sm font-semibold tracking-wide">Exclusive Offers</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-gradient-gold mb-4">
            Bonuses & Promotions
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Maximize your winnings with our exclusive bonuses. New offers every day — don't miss out!
          </p>
        </div>

        {/* Promotions Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {promotions.map((promo) => (
            <div
              key={promo.title}
              onClick={openWhatsApp}
              className={`promo-card group cursor-pointer rounded-2xl p-6 border transition-all duration-300 hover:-translate-y-2 ${
                promo.highlight
                  ? 'bg-gradient-to-b from-gold/20 to-crimson/20 border-gold/50 shadow-glow'
                  : 'bg-card-dark border-gold/15 hover:border-gold/40 hover:shadow-glow'
              }`}
            >
              {/* Badge */}
              <div className="text-xs font-bold text-white/60 mb-4 bg-white/5 rounded-full px-3 py-1 inline-block">
                {promo.badge}
              </div>

              {/* Icon */}
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 ${
                promo.highlight ? 'bg-gold/20' : 'bg-gold/10 group-hover:bg-gold/20'
              } transition-colors`}>
                {promo.icon}
              </div>

              {/* Content */}
              <h3 className="text-white font-black text-xl mb-1">{promo.title}</h3>
              <p className="text-gold font-bold text-lg mb-3">{promo.subtitle}</p>
              <p className="text-white/60 text-sm leading-relaxed mb-5">{promo.description}</p>

              {/* CTA */}
              <button
                onClick={openWhatsApp}
                className={`w-full py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer ${
                  promo.highlight
                    ? 'btn-glow text-near-black'
                    : 'border border-gold/40 text-gold hover:bg-gold/10 group-hover:border-gold'
                }`}
              >
                {promo.cta} <ArrowRight size={16} />
              </button>
            </div>
          ))}
        </div>

        {/* Bottom CTA Banner */}
        <div
          onClick={openWhatsApp}
          className="mt-12 cursor-pointer rounded-2xl bg-gradient-to-r from-crimson/40 via-crimson-dark/60 to-crimson/40 border border-gold/30 p-8 text-center hover:border-gold/60 transition-all duration-300 hover:shadow-glow"
        >
          <h3 className="text-2xl md:text-3xl font-black text-gradient-gold mb-2">
            🎉 Special Launch Offer — Limited Time!
          </h3>
          <p className="text-white/70 text-lg mb-4">
            Register today and get <span className="text-gold font-bold">₹500 FREE</span> bonus credited instantly!
          </p>
          <button
            onClick={openWhatsApp}
            className="btn-glow px-10 py-4 rounded-full text-near-black font-black text-lg cursor-pointer inline-flex items-center gap-2"
          >
            <Zap size={20} /> Claim Free Bonus Now
          </button>
        </div>
      </div>
    </section>
  );
}
