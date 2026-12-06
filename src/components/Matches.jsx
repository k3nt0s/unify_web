import { motion } from 'framer-motion';
import { FaCalendarAlt, FaClock, FaMapMarkerAlt, FaExternalLinkAlt } from 'react-icons/fa';
import { UPCOMING_MATCHES, RECENT_RESULTS } from '../data/roster';

const TEAM_LOGO = '/public/logos/unify.png';
const FACEIT_TEAM_URL = 'https://www.faceit.com/ru/teams/b3420958-9b32-4069-b6e5-3a789b4abee9';

export default function Matches() {
  const hasUpcoming = UPCOMING_MATCHES.length > 0;
  const hasResults = RECENT_RESULTS.length > 0;

  return (
    <section id="matches" className="relative py-24 bg-gradient-to-b from-transparent via-brand-dark/50 to-transparent">
      <div className="absolute inset-0 grid-overlay opacity-10" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="font-mono text-brand-red text-sm uppercase tracking-[0.3em] mb-2">
            // BATTLEFIELD
          </div>
          <h2 className="font-display font-black text-5xl md:text-7xl">
            MATCH<span className="text-brand-red">ES</span>
          </h2>
        </motion.div>

        {/* Кнопка на FACEIT команду */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <a
            href={FACEIT_TEAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-brand-red/10 border-2 border-brand-red 
                       text-white font-display font-bold uppercase tracking-wider hover:bg-brand-red 
                       hover:shadow-red-glow transition-all duration-300"
          >
            <FaExternalLinkAlt />
            <span>Наша команда на FACEIT</span>
          </a>
        </motion.div>

        {/* Upcoming */}
        {hasUpcoming ? (
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-2 h-8 bg-brand-orange" />
              <h3 className="font-display font-black text-3xl uppercase tracking-wider">
                Upcoming Matches
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {UPCOMING_MATCHES.map((match, idx) => (
                <UpcomingCard key={match.id} match={match} index={idx} />
              ))}
            </div>
          </div>
        ) : (
          <div className="mb-16 text-center py-12 glass-card">
            <div className="font-mono text-brand-orange text-lg uppercase tracking-widest mb-2">
              Пока нет запланированных матчей
            </div>
            <div className="text-white/60 text-sm">
              Матчи появятся здесь, когда команда зарегистрируется на турниры
            </div>
          </div>
        )}

        {/* Recent */}
        {hasResults ? (
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-2 h-8 bg-brand-red" />
              <h3 className="font-display font-black text-3xl uppercase tracking-wider">
                Latest Results
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {RECENT_RESULTS.map((match, idx) => (
                <ResultCard key={match.id} match={match} index={idx} />
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-12 glass-card">
            <div className="font-mono text-brand-red text-lg uppercase tracking-widest mb-2">
              Пока нет сыгранных матчей
            </div>
            <div className="text-white/60 text-sm">
              Результаты появятся после первых турнирных игр
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function UpcomingCard({ match, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="glass-card hud-corner p-6"
    >
      <div className="font-mono text-xs text-brand-orange uppercase tracking-widest mb-4">
        {match.tournament}
      </div>
      
      <div className="flex items-center justify-between mb-6">
        <div className="flex-1 text-center">
          <img src={TEAM_LOGO} alt="Unify" 
               className="w-16 h-16 mx-auto mb-2 object-contain"
               onError={(e) => {
                 e.target.src = 'https://ui-avatars.com/api/?name=UNIFY&background=e63946&color=fff&size=100';
               }} />
          <div className="font-display font-bold text-lg">UNIFY</div>
        </div>
        
        <div className="px-4">
          <div className="font-display font-black text-2xl text-brand-red">VS</div>
        </div>
        
        <div className="flex-1 text-center">
          <img src={match.opponentLogo} alt={match.opponent} 
               className="w-16 h-16 mx-auto mb-2 object-contain grayscale hover:grayscale-0 transition-all"
               onError={(e) => {
                 e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(match.opponent)}&background=1a1a1a&color=fff&size=100`;
               }} />
          <div className="font-display font-bold text-lg">{match.opponent}</div>
        </div>
      </div>
      
      <div className="grid grid-cols-3 gap-2 pt-4 border-t border-white/10 text-center">
        <div className="flex items-center justify-center gap-1 text-white/60 text-xs font-mono">
          <FaCalendarAlt className="text-brand-red" />
          {new Date(match.date).toLocaleDateString('ru-RU')}
        </div>
        <div className="flex items-center justify-center gap-1 text-white/60 text-xs font-mono">
          <FaClock className="text-brand-red" />
          {new Date(match.date).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}
        </div>
        <div className="flex items-center justify-center gap-1 text-white/60 text-xs font-mono">
          <FaMapMarkerAlt className="text-brand-red" />
          {match.map}
        </div>
      </div>
    </motion.div>
  );
}

function ResultCard({ match, index }) {
  const isWin = match.result === 'win';
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className="glass-card p-4 relative overflow-hidden"
    >
      <div className={`absolute top-0 left-0 right-0 h-1 ${isWin ? 'bg-brand-red' : 'bg-white/30'}`} />
      
      <div className="flex items-center justify-between">
        <img src={TEAM_LOGO} alt="Unify" 
             className="w-12 h-12 object-contain"
             onError={(e) => {
               e.target.src = 'https://ui-avatars.com/api/?name=U&background=e63946&color=fff&size=100';
             }} />
        
        <div className="text-center px-3 flex-1">
          <div className="font-mono text-[10px] text-white/50 uppercase tracking-widest mb-1">
            {match.tournament}
          </div>
          <div className="font-display font-black text-2xl">
            <span className={isWin ? 'text-brand-red' : 'text-white/50'}>
              {match.score.split(':')[0]}
            </span>
            <span className="text-white/30 mx-2">:</span>
            <span className={!isWin ? 'text-brand-red' : 'text-white/50'}>
              {match.score.split(':')[1]}
            </span>
          </div>
          <div className={`inline-block mt-1 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest
                          ${isWin ? 'bg-brand-red/20 text-brand-red' : 'bg-white/10 text-white/50'}`}>
            {isWin ? 'VICTORY' : 'DEFEAT'}
          </div>
        </div>
        
        <img src={match.opponentLogo} alt={match.opponent} 
             className="w-12 h-12 object-contain grayscale"
             onError={(e) => {
               e.target.src = `https://ui-avatars.com/api/?name=${match.opponent[0]}&background=1a1a1a&color=fff&size=100`;
             }} />
      </div>
      
      <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between">
        <span className="font-mono text-xs text-white/50">{match.opponent}</span>
        <span className="font-mono text-xs text-brand-orange">{match.map}</span>
      </div>
    </motion.div>
  );
}