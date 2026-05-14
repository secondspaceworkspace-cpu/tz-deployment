import { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import {
  Calendar,
  Clock,
  MapPin,
  ArrowRight,
  Play,
  X,
} from 'lucide-react';
import { Button } from '../ui/button';
import { TechEvent } from '../../data/events';
import { useEnroll } from '@/contexts/EnrollContext';
import { useEventRegistration } from '@/contexts/EventRegistrationContext';

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

export function formatDisplayDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
}

const GRADIENTS = [
  'linear-gradient(135deg, #025091 0%, #00d2ff 100%)',
  'linear-gradient(135deg, #1a0050 0%, #7b2ff7 100%)',
  'linear-gradient(135deg, #005073 0%, #00c2a8 100%)',
  'linear-gradient(135deg, #16213e 0%, #025091 100%)',
  'linear-gradient(135deg, #203a43 0%, #2c5364 100%)',
];

export function gradientForId(id: string) {
  let hash = 0;
  for (const c of id) hash = (hash * 31 + c.charCodeAt(0)) & 0xffffffff;
  return GRADIENTS[Math.abs(hash) % GRADIENTS.length];
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

interface EventCardProps {
  event: TechEvent;
  index: number;
  isPast: boolean;
  isCompact?: boolean;
}

export function EventCard({ event, index, isPast, isCompact }: EventCardProps) {
  const gradient = gradientForId(event.id);
  const [isHovered, setIsHovered] = useState(false);
  const [playingVideo, setPlayingVideo] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const { openModal } = useEnroll();
  const { openEventModal } = useEventRegistration();

  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0, y: 20, transition: { duration: 0.2 } }}
      className={`relative glass-card rounded-2xl overflow-hidden flex flex-col transition-all duration-300 group border border-border/50 ${
        isPast
          ? 'opacity-95 hover:opacity-100'
          : 'hover:-translate-y-1.5 hover:shadow-xl'
      } ${isCompact ? 'max-w-[320px]' : ''}`}
    >
      {/* Thumbnail */}
      <div 
        className={`relative ${event.title ? (isCompact ? 'h-24' : 'h-52') : 'h-auto'} overflow-hidden shrink-0 cursor-pointer`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          setPlayingVideo(false);
          setSelectedImage(null);
        }}
      >
        {event.image ? (
          <img
            src={event.image}
            alt={event.title || 'Event Flyer'}
            className={`w-full ${event.title ? 'h-full object-cover' : 'h-auto object-contain'} transition-transform duration-700 group-hover:scale-105`}
          />
        ) : (
          <div
            className="w-full h-full opacity-90"
            style={{ background: gradient }}
          />
        )}

        {isPast && (
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
            <div className={`px-5 py-2.5 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-white text-[10px] font-bold uppercase tracking-[0.2em] transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 ${isCompact ? 'scale-75' : ''}`}>
              Hover to Explore
            </div>
          </div>
        )}

        {event.title && (
          <div
            className={`absolute top-2 left-2 z-10 flex items-center gap-1.5 text-[10px] font-bold px-2 py-1 rounded-full text-white backdrop-blur-md bg-black/30 border border-white/20 ${isCompact ? 'scale-90 origin-top-left' : ''}`}
          >
            <Calendar size={10} />
            {formatDisplayDate(event.date)}
          </div>
        )}

        <AnimatePresence>
          {isPast && isHovered && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="fixed inset-0 z-[100] flex items-center justify-center p-8 bg-black/40 backdrop-blur-md pointer-events-none cursor-default"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="max-w-3xl w-full bg-background border border-primary/10 rounded-[24px] shadow-[0_20px_80px_rgba(0,0,0,0.25)] overflow-hidden flex flex-col max-h-[80vh] pointer-events-auto">
                <div className="p-5 pb-3 border-b border-border/30">
                  <h2 className="text-lg sm:text-xl font-heading font-bold text-foreground mb-1 leading-tight">
                    {event.title}
                  </h2>
                  <div className="flex flex-wrap items-center gap-3 text-[12px] text-muted-foreground font-medium">
                    <span className="flex items-center gap-1"><Calendar size={14} className="text-primary" /> {formatDisplayDate(event.date)}</span>
                    <span className="flex items-center gap-1"><MapPin size={14} className="text-primary" /> {event.location}</span>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto p-5 pt-4 custom-scrollbar">
                  <div className="space-y-5">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {event.video && (
                        <div className={`relative rounded-xl overflow-hidden bg-black shadow-md border border-white/5 ${playingVideo ? 'col-span-full aspect-video' : 'aspect-square'}`}>
                          {playingVideo ? (
                            <video 
                              src={event.video} 
                              controls 
                              autoPlay
                              className="w-full h-full object-contain"
                            />
                          ) : (
                            <div 
                              className="w-full h-full relative cursor-pointer group/video"
                              onClick={() => setPlayingVideo(true)}
                            >
                              <video 
                                src={event.video} 
                                className="w-full h-full object-cover brightness-[0.5] group-hover/video:scale-105 transition-transform duration-700" 
                                preload="metadata"
                                muted
                              />
                              <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-10 h-10 rounded-full bg-primary/90 flex items-center justify-center text-white shadow-lg group-hover/video:scale-110 transition-transform">
                                  <Play size={20} fill="currentColor" className="ml-1" />
                                </div>
                              </div>
                              <div className="absolute bottom-2 inset-x-2">
                                <span className="text-[7px] font-black text-white uppercase tracking-[0.2em] bg-black/40 backdrop-blur-md px-2 py-1 rounded-full border border-white/10">Play Recap</span>
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {event.gallery?.map((item, idx) => {
                        const isVideo = item.toLowerCase().endsWith('.mp4') || item.toLowerCase().endsWith('.webm');
                        return (
                          <motion.div 
                            key={idx}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: idx * 0.04 }}
                            className="aspect-square rounded-xl overflow-hidden border border-border/50 group shadow-sm bg-black/20"
                          >
                            {isVideo ? (
                              <div className="w-full h-full relative group/gal-video cursor-pointer">
                                <video 
                                  src={item} 
                                  className="w-full h-full object-cover brightness-75 group-hover/gal-video:scale-105 transition-transform duration-700" 
                                />
                                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                  <div className="w-8 h-8 rounded-full bg-primary/80 flex items-center justify-center text-white shadow-lg">
                                    <Play size={16} fill="currentColor" className="ml-0.5" />
                                  </div>
                                </div>
                                <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-colors duration-300" 
                                     onClick={(e) => {
                                       const video = e.currentTarget.parentElement?.querySelector('video');
                                       if (video) {
                                         if (video.paused) video.play(); else video.pause();
                                       }
                                     }}
                                />
                              </div>
                            ) : (
                              <img 
                                src={item} 
                                alt="" 
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 cursor-pointer" 
                                onClick={() => setSelectedImage(item)}
                              />
                            )}
                          </motion.div>
                        );
                      })}
                    </div>

                    <div className="bg-primary/5 rounded-[20px] p-4 border border-primary/10 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-3xl -mr-12 -mt-12" />
                      <p className="text-foreground/90 text-xs sm:text-sm leading-relaxed italic relative z-10 font-medium">
                        "{event.description}"
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[110] flex items-center justify-center bg-black/95 backdrop-blur-xl cursor-zoom-out p-4 pointer-events-auto"
              onClick={() => setSelectedImage(null)}
            >
              <motion.img
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                src={selectedImage}
                className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                alt="Fullscreen"
              />
              <button 
                className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors p-2 bg-white/10 rounded-full backdrop-blur-md"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedImage(null);
                }}
              >
                <X size={24} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Body */}
      <div className={`flex flex-col flex-1 ${isCompact ? 'p-3 gap-1.5' : 'p-6 gap-3'}`}>
        {event.title && (
          <h3 className={`font-heading font-bold leading-tight text-foreground ${isCompact ? 'text-[14px]' : 'text-lg'}`}>
            {event.title}
          </h3>
        )}
        {event.description && !isCompact && (
          <p className="leading-relaxed flex-1 text-muted-foreground text-sm">
            {event.description}
          </p>
        )}

        {(event.time || event.location || !event.title) && (
          <div className={`flex flex-wrap gap-x-2.5 gap-y-1 text-muted-foreground/80 ${isCompact ? 'text-[9px]' : 'text-xs font-semibold'}`}>
            {!event.title && (
              <span className="flex items-center gap-1">
                <Calendar size={isCompact ? 9 : 12} className="text-primary" />
                {formatDisplayDate(event.date)}
              </span>
            )}
            {event.time && (
              <span className="flex items-center gap-1">
                <Clock size={isCompact ? 9 : 12} className="text-primary" />
                {event.time}
              </span>
            )}
            {event.location && (
              <span className="flex items-center gap-1">
                <MapPin size={isCompact ? 9 : 12} className="text-primary" />
                {event.location}
              </span>
            )}
          </div>
        )}

        {!isPast && event.registrationLink && (
          <div className={isCompact ? 'pt-0.5' : 'pt-2'}>
            <Button
              size="sm"
              onClick={() => openEventModal(event)}
              className={`w-full text-primary-foreground rounded-xl font-bold hover:-translate-y-0.5 transition-all duration-300 ${isCompact ? 'text-[9px] h-7' : 'text-xs'}`}
              style={{ background: 'var(--gradient-primary)' }}
            >
              Register Now <ArrowRight size={isCompact ? 10 : 13} className="ml-1" />
            </Button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
