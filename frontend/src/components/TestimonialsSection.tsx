import { openWhatsApp } from '../utils/whatsapp';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Rahul S.',
    location: 'Mumbai',
    avatar: '👨‍💼',
    rating: 5,
    text: 'Won ₹2.5 lakhs on IPL betting! Betting Raja has the best odds and instant withdrawals. Highly recommended!',
    won: '₹2,50,000',
  },
  {
    name: 'Priya M.',
    location: 'Delhi',
    avatar: '👩‍💻',
    rating: 5,
    text: 'The live casino experience is incredible. Real dealers, smooth gameplay, and amazing bonuses every week!',
    won: '₹85,000',
  },
  {
    name: 'Arjun K.',
    location: 'Bangalore',
    avatar: '👨‍🎓',
    rating: 5,
    text: 'Customer support is top-notch. Got my withdrawal in 5 minutes! This is the most trusted platform I\'ve used.',
    won: '₹1,20,000',
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-near-black to-near-black/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black text-gradient-gold mb-3">
            Winners Speak
          </h2>
          <p className="text-white/60 text-lg">Real players, real winnings, real stories</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              onClick={openWhatsApp}
              className="cursor-pointer bg-card-dark border border-gold/15 hover:border-gold/40 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-glow group"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center text-2xl">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-white font-bold">{t.name}</p>
                  <p className="text-white/40 text-sm">{t.location}</p>
                </div>
                <div className="ml-auto text-right">
                  <p className="text-gold font-black text-lg">{t.won}</p>
                  <p className="text-white/40 text-xs">Total Won</p>
                </div>
              </div>
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={14} className="text-gold fill-gold" />
                ))}
              </div>
              <p className="text-white/70 text-sm leading-relaxed italic">"{t.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
