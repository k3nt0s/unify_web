import {
  FaTwitch, FaYoutube, FaTwitter, FaDiscord, FaTelegram, FaVk, FaInstagram,
} from 'react-icons/fa';

export default function Footer() {
  const navLinks = [
    { name: 'Line-up', href: '#roster' },
    { name: 'Matches', href: '#matches' },
    { name: 'Media', href: '#media' },
  ];

  const socials = [
    { icon: <FaTwitch />, name: 'Twitch', url: 'https://twitch.tv/', color: 'hover:text-purple-500' },
    { icon: <FaYoutube />, name: 'YouTube', url: 'https://youtube.com/', color: 'hover:text-red-500' },
    { icon: <FaTwitter />, name: 'X / Twitter', url: 'https://x.com/', color: 'hover:text-blue-400' },
    { icon: <FaDiscord />, name: 'Discord', url: 'https://discord.gg/', color: 'hover:text-indigo-400' },
    { icon: <FaTelegram />, name: 'Telegram', url: 'https://t.me/', color: 'hover:text-sky-400' },
    { icon: <FaVk />, name: 'VK', url: 'https://vk.com/', color: 'hover:text-blue-500' },
    { icon: <FaInstagram />, name: 'Instagram', url: 'https://instagram.com/', color: 'hover:text-pink-500' },
  ];

  return (
    <footer id="contact" className="relative border-t border-brand-red/20 bg-brand-darker pt-16 pb-8">
      <div className="absolute inset-0 grid-overlay opacity-5" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img 
  src="/logos/unify.png" 
  alt="Unify eSports"
  className="w-12 h-12 object-contain"
/>
              <div>
                <div className="font-display font-black text-xl">UNIFY</div>
                <div className="font-mono text-xs text-brand-red/80 tracking-widest">ESPORTS.CS2</div>
              </div>
            </div>
            <p className="text-white/60 max-w-md leading-relaxed">
              Профессиональная киберспортивная команда по Counter-Strike 2.
              Тактика. Мастерство. Победа.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display font-black text-lg mb-4 uppercase tracking-wider">Навигация</h4>
            <ul className="space-y-2">
              {navLinks.map((item) => (
                <li key={item.name}>
                  <a href={item.href}
                     className="text-white/60 hover:text-brand-red transition-colors font-mono text-sm">
                    › {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-display font-black text-lg mb-4 uppercase tracking-wider">Соц. сети</h4>
            <div className="flex flex-wrap gap-3">
              {socials.map((social) => (
                <a key={social.name}
                   href={social.url}
                   target="_blank"
                   rel="noopener noreferrer"
                   aria-label={social.name}
                   className={`w-11 h-11 glass-card flex items-center justify-center text-white/70
                             transition-all duration-300 ${social.color} hover:shadow-red-glow-sm`}>
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom — только копирайт, без ссылок */}
        <div className="pt-8 border-t border-white/10 flex items-center justify-center">
          <div className="font-mono text-xs text-white/40">
            © 2025—2027 UNIFY eSports. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}