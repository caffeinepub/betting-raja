import { openWhatsApp } from '../utils/whatsapp';
import { Activity } from 'lucide-react';

const liveMatches = [
  { sport: '🏏', team1: 'India', team2: 'Australia', score1: '287/4', score2: '245/8', status: 'LIVE', overs: '42.3 ov' },
  { sport: '⚽', team1: 'Mumbai City', team2: 'Bengaluru FC', score1: '2', score2: '1', status: 'LIVE', overs: "67'" },
  { sport: '🎾', team1: 'Djokovic', team2: 'Alcaraz', score1: '6-4, 3', score2: '6-2, 5', status: 'LIVE', overs: 'Set 3' },
  { sport: '🏀', team1: 'Lakers', team2: 'Warriors', score1: '98', score2: '102', status: 'LIVE', overs: 'Q4 8:32' },
];

export default function LiveScoresSection() {
  return (
    <section className="py-10 bg-near-black/80 border-y border-gold/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="flex items-center gap-2 bg-crimson/20 border border-crimson/40 rounded-full px-3 py-1">
            <Activity size={14} className="text-crimson-light animate-pulse" />
            <span className="text-crimson-light text-sm font-bold">LIVE SCORES</span>
          </div>
          <div className="h-px flex-1 bg-gradient-to-r from-gold/20 to-transparent" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {liveMatches.map((match, i) => (
            <div
              key={i}
              onClick={openWhatsApp}
              className="cursor-pointer bg-card-dark border border-gold/10 hover:border-gold/40 rounded-xl p-4 transition-all duration-300 hover:shadow-glow group"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xl">{match.sport}</span>
                <span className="text-xs font-black text-crimson-light bg-crimson/20 px-2 py-0.5 rounded-full animate-pulse">
                  ● {match.status}
                </span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-white font-semibold text-sm">{match.team1}</span>
                  <span className="text-gold font-black text-sm">{match.score1}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white font-semibold text-sm">{match.team2}</span>
                  <span className="text-gold font-black text-sm">{match.score2}</span>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-white/5 flex justify-between items-center">
                <span className="text-white/40 text-xs">{match.overs}</span>
                <span className="text-gold text-xs font-bold group-hover:underline">Bet Now →</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
