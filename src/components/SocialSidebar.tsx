import { motion, AnimatePresence } from 'framer-motion';
import { Youtube, Instagram, Facebook, Linkedin } from 'lucide-react';

const socials = [
  {
    id: 'instagram',
    icon: Instagram,
    label: 'Follow Us',
    color: 'radial-gradient(circle at 35% 90%, #feda77, #f58529 35%, #dd2a7b 50%, #8134af 75%, #515bd4 100%)',
    // OFFICIAL: Techzone Instagram
    url: 'https://www.instagram.com/techzone_academy/'
  },
  {
    id: 'youtube',
    icon: Youtube,
    label: 'Watch Us',
    color: '#FF0000',
    // OFFICIAL: Techzone YouTube Channel
    url: 'https://www.youtube.com/channel/UC8mt8uDPU1zrx2CLla3NmNQ'
  },
  {
    id: 'linkedin',
    icon: Linkedin,
    label: 'Connect With Us',
    color: '#0A66C2',
    // OFFICIAL: Techzone LinkedIn
    url: 'https://www.linkedin.com/company/techzone-academy/'
  },
  {
    id: 'facebook',
    icon: Facebook,
    label: 'Join Us',
    color: '#1877F2',
    // OFFICIAL: Techzone Facebook
    url: 'https://www.facebook.com/academytechzone/'
  }
];

export function SocialSidebar() {
  return (
    <>
      {/* Desktop Sidebar */}
      <div className="fixed right-0 bottom-12 z-[60] hidden md:flex flex-col gap-3 pr-4">
        {socials.map((social) => (
          <motion.a
            key={social.id}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center justify-end"
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* Label */}
            <span 
              className="absolute right-12 px-4 py-2 rounded-full text-white text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-300 pointer-events-none shadow-lg"
              style={{ background: social.color }}
            >
              {social.label}
              {/* Arrow pointer */}
              <span 
                className="absolute right-[-4px] top-1/2 -translate-y-1/2 w-2 h-2 rotate-45"
                style={{ background: social.color }}
              />
            </span>

            {/* Icon Circle */}
            <div 
              className="w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-2xl group-hover:scale-110 opacity-75 group-hover:opacity-100 transition-all duration-300 overflow-hidden border border-white/20"
              style={{ background: social.color }}
            >
              <social.icon size={22} className="relative z-10" />
            </div>
          </motion.a>
        ))}
      </div>

      {/* Mobile Floating Sidebar */}
      <div className="fixed right-1.5 bottom-8 z-[60] md:hidden flex flex-col gap-2">
        {socials.map((social) => (
          <a
            key={social.id}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-white active:scale-95 opacity-70 active:opacity-100 transition-all shadow-xl overflow-hidden relative border border-white/10"
            style={{ background: social.color }}
          >
            <social.icon size={18} className="relative z-10" />
          </a>
        ))}
      </div>
    </>
  );
}
