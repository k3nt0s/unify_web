import { motion } from 'framer-motion';
import { FaPlay, FaExpand } from 'react-icons/fa';
import { MEDIA_ITEMS } from '../data/roster';

export default function Media() {
  return (
    <section id="media" className="relative py-24">
      <div className="absolute inset-0 grid-overlay opacity-10" />
      
      <div className="relative max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="font-mono text-brand-red text-sm uppercase tracking-[0.3em] mb-2">
            // GALLERY
          </div>
          <h2 className="font-display font-black text-5xl md:text-7xl">
            MED<span className="text-brand-red">IA</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {MEDIA_ITEMS.map((item, idx) => (
            <MediaCard key={item.id} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

function MediaCard({ item, index }) {
  return (
    <motion.a
      href="#"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      whileHover={{ y: -6 }}
      className="group relative aspect-video overflow-hidden glass-card cursor-pointer"
    >
      <img
        src={item.thumbnail}
        alt={item.title}
        className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110 group-hover:opacity-40"
        onError={(e) => {
          e.target.src = `https://picsum.photos/seed/${item.id}/800/450`;
        }}
      />
      
      <div className="absolute inset-0 bg-gradient-to-t from-brand-darker via-transparent to-transparent" />
      
      {/* Play/Open icon */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 
                      transition-opacity duration-300">
        <div className="w-20 h-20 bg-brand-red/90 backdrop-blur-sm rounded-full flex items-center justify-center
                        group-hover:scale-110 transition-transform duration-300 shadow-red-glow">
          {item.type === 'video' ? (
            <FaPlay className="text-2xl text-white ml-1" />
          ) : (
            <FaExpand className="text-2xl text-white" />
          )}
        </div>
      </div>
      
      {/* Info */}
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <div className="font-mono text-[10px] text-brand-red uppercase tracking-widest mb-1">
          {item.type === 'video' ? `▶ ${item.duration}` : 'Photo'}
        </div>
        <h3 className="font-display font-bold text-lg line-clamp-1">
          {item.title}
        </h3>
      </div>

      {/* HUD corner */}
      <div className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="w-12 h-12 border-t-2 border-r-2 border-brand-red" />
      </div>
    </motion.a>
  );
}