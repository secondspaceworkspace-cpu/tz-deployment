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
  },
  {
    id: 'whatsapp',
    icon: ({ size, className }: { size: number; className?: string }) => (
      <svg width={size} height={size} className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    ),
    label: 'Chat With Us',
    color: '#25D366',
    url: 'https://wa.me/916304872757'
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
      <div className="fixed right-4 bottom-6 z-[70] md:hidden flex flex-col gap-2">
        {socials.map((social) => (
          <a
            key={social.id}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-xl flex items-center justify-center text-white active:scale-95 opacity-80 active:opacity-100 transition-all shadow-2xl overflow-hidden relative border border-white/20 backdrop-blur-sm"
            style={{ background: social.color }}
          >
            <social.icon size={20} className="relative z-10" />
          </a>
        ))}
      </div>
    </>
  );
}

