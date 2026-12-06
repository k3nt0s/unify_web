import AnimatedNumber from './AnimatedNumber';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaTrophy, FaCrosshairs, FaStar } from 'react-icons/fa';
import { ROSTER } from '../data/roster';
import { fetchAllPlayers, extractPlayerStats } from '../services/faceitApi';

export default function Roster() {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const nicknames = ROSTER.map((r) => r.nickname);
      const results = await fetchAllPlayers(nicknames);

      const merged = ROSTER.map((roster) => {
        const faceitResult = results.find((r) => r.value?.nickname === roster.nickname);
        const faceitData = faceitResult?.status === 'fulfilled' ? faceitResult.value : null;
        const stats = faceitData?.success ? extractPlayerStats(faceitData) : null;

        return {
          ...roster,
          faceit: faceitData,
          stats: stats || {
            kd: '1.00',
            rating: '1.00',
            winrate: '50%',
            elo: 1000,
            matches: 0,
            adr: '0.0',
            skillLevel: 1,
          },
        };
      });

      setPlayers(merged);
      setLoading(false);
    }
    load();
    const interval = setInterval(load, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="roster" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 grid-overlay opacity-20" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="font-mono text-brand-red text-sm uppercase tracking-[0.3em] mb-2">
            // THE SQUAD
          </div>
          <h2 className="font-display font-black text-5xl md:text-7xl mb-4">
            LINE-<span className="text-brand-red">UP</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Элитные бойцы. Тактики. Стрелки. Каждый — мастер своего дела.
          </p>
          {loading && (
            <div className="mt-4 text-brand-orange font-mono text-sm animate-pulse">
              ⟳ Обновление статистики с FACEIT...
            </div>
          )}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {players.map((player, idx) => (
            <PlayerCard key={player.id} player={player} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PlayerCard({ player, index }) {
  return (
     <motion.a
      href={`https://www.faceit.com/ru/players/${player.nickname}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group relative glass-card p-0 overflow-hidden cursor-pointer"
    >
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-brand-red to-transparent group-hover:via-brand-orange transition-all duration-500" />

      <div className="relative aspect-[4/5] overflow-hidden bg-brand-dark">
        <img
          src={player.avatar}
          alt={player.nickname}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          onError={(e) => {
            // Своих фото ещё нет → временная заглушка с инициалами
            e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(player.nickname)}&background=e63946&color=fff&size=400`;
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-darker via-brand-darker/50 to-transparent" />

        <div className="absolute top-3 left-3 right-3 flex justify-between items-start">
          <div className="font-mono text-xs text-brand-red tracking-widest">
            #{String(index + 1).padStart(2, '0')}
          </div>
          <div className="bg-brand-red/90 backdrop-blur-sm px-2 py-1 font-mono text-xs font-bold">
            LV {player.stats?.skillLevel || '?'}
          </div>
        </div>

        <div className="absolute bottom-3 left-3 font-mono">
          <div className="text-brand-orange text-xs uppercase tracking-widest">ELO</div>
          <div className="font-display font-black text-2xl text-white">
            <AnimatedNumber value={player.stats?.elo || 0} />
          </div>
        </div>

        <div className="absolute bottom-3 right-3 drop-shadow-[0_0_6px_rgba(0,0,0,0.8)]">
          <Flag code={player.country} />
        </div>
      </div>

      <div className="p-4 border-t border-brand-red/20">
        <div className="font-mono text-xs text-brand-red/70 uppercase tracking-widest mb-1">
          {player.role}
        </div>
        <div className="flex items-center justify-between mb-1">
          <h3 className="font-display font-black text-2xl group-hover:text-brand-red transition-colors">
            {player.nickname}
          </h3>
        </div>
        <div className="text-white/50 text-sm mb-4">{player.realName}</div>

        <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10">
          <StatItem icon={<FaCrosshairs />} label="K/D" value={player.stats?.kd || '—'} />
          <StatItem icon={<FaStar />} label="Rating" value={player.stats?.rating || '—'} />
          <StatItem icon={<FaTrophy />} label="Win" value={player.stats?.winrate || '—'} />
        </div>
      </div>

      <div className="absolute bottom-0 right-0 w-16 h-16 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="absolute bottom-2 right-2 w-8 h-8 border-b-2 border-r-2 border-brand-red" />
      </div>
    </motion.a>
  );
}

function StatItem({ icon, label, value }) {
  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-1 text-brand-red mb-1">
        <span className="text-xs">{icon}</span>
      </div>
      <div className="font-mono font-bold text-sm text-white">
        <AnimatedNumber value={value} />
      </div>
      <div className="font-mono text-[10px] text-white/40 uppercase">{label}</div>
    </div>
  );
}

// Мини-флаги SVG (эмодзи-флаги не работают на Windows)
function Flag({ code = 'RU' }) {
  const flags = {
    RU: (
      <svg viewBox="0 0 9 6" className="w-7 h-5 border border-white/20" aria-label="Россия">
        <rect width="9" height="2" fill="#ffffff" />
        <rect y="2" width="9" height="2" fill="#0039a6" />
        <rect y="4" width="9" height="2" fill="#d52b1e" />
      </svg>
    ),
    PT: (
      <svg viewBox="0 0 12 8" className="w-7 h-5 border border-white/20" aria-label="Португалия">
        <rect width="12" height="8" fill="#da291c" />
        <rect width="5" height="8" fill="#046a38" />
        <circle cx="5" cy="4" r="1.7" fill="#ffe900" />
      </svg>
    ),
    UA: (
      <svg viewBox="0 0 12 8" className="w-7 h-5 border border-white/20" aria-label="Украина">
        <rect width="12" height="4" fill="#005bbb" />
        <rect y="4" width="12" height="4" fill="#ffd500" />
      </svg>
    ),
    US: (
      <svg viewBox="0 0 12 8" className="w-7 h-5 border border-white/20" aria-label="США">
        <rect width="12" height="8" fill="#b22234" />
        <rect y="1" width="12" height="1" fill="#fff" />
        <rect y="3" width="12" height="1" fill="#fff" />
        <rect y="5" width="12" height="1" fill="#fff" />
        <rect width="5" height="4" fill="#3c3b6e" />
      </svg>
    ),
  };
  return flags[code] || flags.RU;
}

// === END OF FILE ===