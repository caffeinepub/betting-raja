import { openWhatsApp } from '../utils/whatsapp';
import { ArrowRight, Flame } from 'lucide-react';

const games = [
  {
    id: 'cricket',
    title: 'Cricket Betting',
    description: 'Bet on IPL, T20 World Cup, and all major cricket tournaments with the best odds.',
    image: '/assets/generated/game-card-cricket.dim_400x300.png',
    badge: 'HOT',
    badgeColor: 'bg-crimson',
    players: '2.5L+ Active',
    tag: '🏏',
  },
  {
    id: 'casino',
    title: 'Live Casino',
    description: 'Experience real-time roulette, blackjack, baccarat with live dealers 24/7.',
    image: '/assets/generated/game-card-casino.dim_400x300.png',
    badge: 'LIVE',
    badgeColor: 'bg-green-700',
    players: '1.8L+ Active',
    tag: '🎰',
  },
  {
    id: 'football',
    title: 'Football Betting',
    description: 'Premier League, Champions League, ISL — bet on every match with live odds.',
    image: '/assets/generated/game-card-football.dim_400x300.png',
    badge: 'POPULAR',
    badgeColor: 'bg-gold/80',
    players: '3.2L+ Active',
    tag: '⚽',
  },
  {
    id: 'poker',
    title: 'Poker Rooms',
    description: 'Join high-stakes poker tables with players from across India. Win big pots!',
    image: '/assets/generated/game-card-poker.dim_400x300.png',
    badge: 'NEW',
    badgeColor: 'bg-purple-700',
    players: '90K+ Active',
    tag: '🃏',
  },
];

export default function GamesGrid() {
  return (
    <section className="py-16 md:py-24 bg-near-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-crimson/20 border border-crimson/40 rounded-full px-4 py-1.5 mb-4">
            <Flame size={14} className="text-crimson-light" />
            <span className="text-crimson-light text-sm font-semibold tracking-wide">Featured Games</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-gradient-gold mb-4">
            Play & Win Big
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Choose from hundreds of games and sports. The best odds, the biggest wins — only at Betting Raja.
          </p>
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {games.map((game) => (
            <div
              key={game.id}
              onClick={openWhatsApp}
              className="game-card group cursor-pointer rounded-xl overflow-hidden bg-card-dark border border-gold/15 hover:border-gold/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-glow"
            >
              {/* Image */}
              <div className="relative overflow-hidden h-48">
                <img
                  src={game.image}
                  alt={game.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-near-black/80 via-transparent to-transparent" />
                {/* Badge */}
                <span className={`absolute top-3 left-3 ${game.badgeColor} text-white text-xs font-black px-2.5 py-1 rounded-full tracking-wider`}>
                  {game.badge}
                </span>
                {/* Tag */}
                <span className="absolute top-3 right-3 text-2xl">{game.tag}</span>
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="text-gold font-black text-lg mb-2 group-hover:text-gradient-gold transition-all">
                  {game.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed mb-3">
                  {game.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-white/40 font-medium">{game.players}</span>
                  <span className="flex items-center gap-1 text-gold text-sm font-bold group-hover:gap-2 transition-all">
                    Play Now <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-10">
          <button
            onClick={openWhatsApp}
            className="btn-glow px-10 py-4 rounded-full text-near-black font-black text-lg cursor-pointer inline-flex items-center gap-2"
          >
            View All Games <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
