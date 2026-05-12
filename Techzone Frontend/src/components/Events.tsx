import { useState, useEffect, useRef } from 'react';
import { motion, useInView, AnimatePresence, Variants } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Clock,
  MapPin,
  ArrowRight,
  Video,
  CalendarX,
  Play,
  Image as ImageIcon,
  X,
} from 'lucide-react';
import { Button } from './ui/button';
import { db } from '@/lib/firebase';
import { collection, getDocs, query, where, orderBy } from 'firebase/firestore';
import { TechEvent } from '../data/events';

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

function formatDisplayDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
}

function parseEventDate(iso: string) {
  return new Date(iso);
}

// ─────────────────────────────────────────────────────────────────────────────
// Countdown Timer
// ─────────────────────────────────────────────────────────────────────────────

function useCountdown(targetDate: string) {
  const calculateTimeLeft = () => {
    const diff = parseEventDate(targetDate).getTime() - Date.now();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetDate]);

  return timeLeft;
}

function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center min-w-[60px]">
      <div
        className="text-2xl sm:text-3xl font-bold text-primary tabular-nums leading-none px-3 py-2 rounded-xl bg-primary/5 border border-primary/20"
      >
        {String(value).padStart(2, '0')}
      </div>
      <span className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-widest mt-1.5 font-medium">
        {label}
      </span>
    </div>
  );
}

function CountdownTimer({ targetDate }: { targetDate: string }) {
  const { days, hours, minutes, seconds } = useCountdown(targetDate);
  return (
    <div className="flex items-end gap-3">
      <CountdownUnit value={days} label="Days" />
      <span className="text-muted-foreground/30 text-2xl font-bold mb-3">:</span>
      <CountdownUnit value={hours} label="Hrs" />
      <span className="text-muted-foreground/30 text-2xl font-bold mb-3">:</span>
      <CountdownUnit value={minutes} label="Mins" />
      <span className="text-muted-foreground/30 text-2xl font-bold mb-3">:</span>
      <CountdownUnit value={seconds} label="Secs" />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Gradient placeholders keyed by event id (deterministic colours)
// ─────────────────────────────────────────────────────────────────────────────

const GRADIENTS = [
  'linear-gradient(135deg, #025091 0%, #00d2ff 100%)',
  'linear-gradient(135deg, #1a0050 0%, #7b2ff7 100%)',
  'linear-gradient(135deg, #005073 0%, #00c2a8 100%)',
  'linear-gradient(135deg, #16213e 0%, #025091 100%)',
  'linear-gradient(135deg, #203a43 0%, #2c5364 100%)',
];

function gradientForId(id: string) {
  let hash = 0;
  for (const c of id) hash = (hash * 31 + c.charCodeAt(0)) & 0xffffffff;
  return GRADIENTS[Math.abs(hash) % GRADIENTS.length];
}

// ─────────────────────────────────────────────────────────────────────────────
// Featured Event Banner
// ─────────────────────────────────────────────────────────────────────────────

function FeaturedEventBanner({ event }: { event: TechEvent }) {
  const gradient = gradientForId(event.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full rounded-3xl overflow-hidden mb-10 shadow-xl border border-border/50"
      style={{ minHeight: 340 }}
    >
      {/* Background */}
      {event.image ? (
        <img
          src={event.image}
          alt={event.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        <div className="absolute inset-0" style={{ background: gradient }} />
      )}
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Animated blob accents */}
      <motion.div
        className="absolute -top-12 -right-12 w-64 h-64 rounded-full blur-3xl"
        style={{ background: 'rgba(0,210,255,0.2)' }}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Content */}
      <div className="relative z-10 p-8 sm:p-12 flex flex-col gap-5 h-full">
        <div className="flex flex-wrap items-center gap-3">
          <span
            className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full text-[#001f3f]"
            style={{ background: 'var(--accent-cyan)' }}
          >
            ★ Featured Event
          </span>
          <span className="text-white/80 text-sm flex items-center gap-1.5 font-medium">
            <MapPin size={13} />
            {event.location}
          </span>
        </div>

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-white max-w-2xl leading-tight">
          {event.title}
        </h2>
        <p className="text-white/85 max-w-xl text-sm sm:text-base leading-relaxed">
          {event.description}
        </p>

        <div className="flex flex-wrap gap-4 text-white/90 text-sm font-medium">
          <span className="flex items-center gap-1.5">
            <Calendar size={14} />
            {formatDisplayDate(event.date)}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock size={14} />
            {event.time}
          </span>
        </div>

        {/* Countdown */}
        <div>
          <p className="text-white/60 text-xs uppercase tracking-widest mb-3 font-bold">
            Event starts in
          </p>
          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl inline-block border border-white/20">
            <div className="flex items-end gap-3">
              <div className="flex flex-col items-center min-w-[60px]">
                <div className="text-2xl sm:text-3xl font-bold text-white tabular-nums leading-none">
                  {String(useCountdown(event.date).days).padStart(2, '0')}
                </div>
                <span className="text-[10px] text-white/60 uppercase tracking-widest mt-1.5 font-medium">Days</span>
              </div>
              <span className="text-white/40 text-2xl font-bold mb-1">:</span>
              <div className="flex flex-col items-center min-w-[60px]">
                <div className="text-2xl sm:text-3xl font-bold text-white tabular-nums leading-none">
                  {String(useCountdown(event.date).hours).padStart(2, '0')}
                </div>
                <span className="text-[10px] text-white/60 uppercase tracking-widest mt-1.5 font-medium">Hrs</span>
              </div>
              <span className="text-white/40 text-2xl font-bold mb-1">:</span>
              <div className="flex flex-col items-center min-w-[60px]">
                <div className="text-2xl sm:text-3xl font-bold text-white tabular-nums leading-none">
                  {String(useCountdown(event.date).minutes).padStart(2, '0')}
                </div>
                <span className="text-[10px] text-white/60 uppercase tracking-widest mt-1.5 font-medium">Mins</span>
              </div>
              <span className="text-white/40 text-2xl font-bold mb-1">:</span>
              <div className="flex flex-col items-center min-w-[60px]">
                <div className="text-2xl sm:text-3xl font-bold text-white tabular-nums leading-none">
                  {String(useCountdown(event.date).seconds).padStart(2, '0')}
                </div>
                <span className="text-[10px] text-white/60 uppercase tracking-widest mt-1.5 font-medium">Secs</span>
              </div>
            </div>
          </div>
        </div>

        {event.registrationLink && (
          <div className="mt-2">
            <Link to={event.registrationLink}>
              <Button
                className="text-primary-foreground rounded-full px-8 py-3 text-sm font-semibold hover:-translate-y-1 hover:scale-105 hover:shadow-[0_0_30px_var(--accent-cyan)] transition-all duration-300"
                style={{ background: 'var(--gradient-primary)' }}
              >
                Register Now <ArrowRight size={16} className="ml-1" />
              </Button>
            </Link>
          </div>
        )}
      </div>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Event Card
// ─────────────────────────────────────────────────────────────────────────────

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

function EventCard({ event, index, isPast }: { event: TechEvent; index: number; isPast: boolean }) {
  const gradient = gradientForId(event.id);
  const [isHovered, setIsHovered] = useState(false);
  const [playingVideo, setPlayingVideo] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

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
      }`}
    >
      {/* Thumbnail - Now the only trigger for the lightbox */}
      <div 
        className="relative h-52 overflow-hidden shrink-0 cursor-pointer"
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
            alt={event.title}
            className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110`}
          />
        ) : (
          <div
            className="w-full h-full opacity-90"
            style={{ background: gradient }}
          />
        )}

        {/* Hover Hint Overlay for Past Events */}
        {isPast && (
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
            <div className="px-5 py-2.5 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-white text-[10px] font-bold uppercase tracking-[0.2em] transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
              Hover to Explore
            </div>
          </div>
        )}

        {/* Date pill */}
        <div
          className="absolute top-3 left-3 z-10 flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full text-white backdrop-blur-md bg-black/30 border border-white/20"
        >
          <Calendar size={11} />
          {formatDisplayDate(event.date)}
        </div>

        {/* ── Hover Lightbox Overlay (Child of Thumbnail) ─────────────────── */}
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
                {/* Header */}
                <div className="p-5 pb-3 border-b border-border/30">
                  <h2 className="text-lg sm:text-xl font-heading font-bold text-foreground mb-1 leading-tight">
                    {event.title}
                  </h2>
                  <div className="flex flex-wrap items-center gap-3 text-[12px] text-muted-foreground font-medium">
                    <span className="flex items-center gap-1"><Calendar size={14} className="text-primary" /> {formatDisplayDate(event.date)}</span>
                    <span className="flex items-center gap-1"><MapPin size={14} className="text-primary" /> {event.location}</span>
                  </div>
                </div>

                {/* Scrollable Content Area */}
                <div className="flex-1 overflow-y-auto p-5 pt-4 custom-scrollbar">
                  <div className="space-y-5">
                    {/* Media Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {/* Video Section */}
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

                    {/* Photos & Additional Videos */}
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

                    {/* Description */}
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

        {/* Fullscreen Image Overlay */}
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
      <div className="flex flex-col flex-1 p-6 gap-3">
        <h3 className={`font-heading font-bold text-lg leading-snug text-foreground`}>
          {event.title}
        </h3>
        <p className={`text-sm leading-relaxed flex-1 text-muted-foreground`}>
          {event.description}
        </p>

        {/* Meta */}
        <div className={`flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-semibold text-muted-foreground/80`}>
          <span className="flex items-center gap-1.5">
            <Clock size={12} className="text-primary" />
            {event.time}
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin size={12} className="text-primary" />
            {event.location}
          </span>
        </div>

        {/* CTA (Upcoming only) */}
        {!isPast && event.registrationLink && (
          <div className="pt-2">
            <Link to={event.registrationLink}>
              <Button
                size="sm"
                className="w-full text-primary-foreground rounded-xl font-bold text-xs hover:-translate-y-0.5 transition-all duration-300"
                style={{ background: 'var(--gradient-primary)' }}
              >
                Register Now <ArrowRight size={13} className="ml-1" />
              </Button>
            </Link>
          </div>
        )}
      </div>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Empty State
// ─────────────────────────────────────────────────────────────────────────────

function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="col-span-full flex flex-col items-center justify-center py-20 gap-4 text-center"
    >
      <div
        className="w-20 h-20 rounded-3xl flex items-center justify-center mb-2 bg-primary/5 border border-primary/10"
      >
        <CalendarX size={32} className="text-primary/40" />
      </div>
      <h3 className="text-2xl font-heading font-bold text-foreground">
        No upcoming events right now
      </h3>
      <p className="text-muted-foreground text-base max-w-sm leading-relaxed">
        Check back soon — we're always planning something exciting! Follow us on social media to stay in the loop.
      </p>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main Events Component
// ─────────────────────────────────────────────────────────────────────────────

type Tab = 'upcoming' | 'past';

export function Events() {
  const [activeTab, setActiveTab] = useState<Tab>('upcoming');
  const [events, setEvents] = useState<TechEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const headerRef = useRef(null);
  const ctaRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });
  const ctaInView = useInView(ctaRef, { once: true, margin: '-60px' });

  useEffect(() => {
    async function fetchEvents() {
      try {
        const q = query(collection(db, "events"), orderBy("date", "desc"));
        const querySnapshot = await getDocs(q);
        const fetchedEvents = querySnapshot.docs.map(doc => ({
          ...doc.data(),
          id: doc.id
        })) as TechEvent[];
        setEvents(fetchedEvents);
      } catch (error) {
        console.error("Error fetching events:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchEvents();
  }, []);

  const upcoming = events.filter(e => e.type === 'upcoming').sort(
    (a, b) => parseEventDate(a.date).getTime() - parseEventDate(b.date).getTime()
  );
  const past = events.filter(e => e.type === 'past').sort(
    (a, b) => parseEventDate(b.date).getTime() - parseEventDate(a.date).getTime()
  );

  const featured = upcoming.find(e => e.featured) ?? upcoming[0];
  const gridEvents = activeTab === 'upcoming'
    ? upcoming.filter(e => e.id !== featured?.id)
    : past;

  return (
    <div
      className="min-h-screen bg-background"
    >
      {/* ── Page Header ───────────────────────────────────────────────────── */}
      <div ref={headerRef} className="relative pt-36 pb-16 px-4 overflow-hidden bg-background">
        {/* Decorative blobs */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <motion.div
            className="absolute top-20 left-1/4 w-[500px] h-[500px] rounded-full blur-[120px]"
            style={{ background: 'rgba(0,210,255,0.05)' }}
            animate={{ y: [0, -30, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute top-0 right-1/4 w-[400px] h-[400px] rounded-full blur-[100px]"
            style={{ background: 'rgba(2,80,145,0.08)' }}
            animate={{ y: [0, 20, 0], scale: [1, 0.9, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
          />
        </div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block text-sm font-bold uppercase tracking-wider px-4 py-1.5 rounded-full mb-6 bg-primary/5 text-primary border border-primary/10"
          >
            TechZone Academy Events
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold text-foreground leading-tight mb-6"
          >
            Where Learning Meets{' '}
            <span className="gradient-text">Experience</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed"
          >
            Join our workshops, bootcamps, and placement drives to kickstart your journey in the world of AI.
          </motion.p>
        </div>
      </div>

      {/* ── Filter Tabs ───────────────────────────────────────────────────── */}
      <div className="sticky top-[72px] z-30 px-4 backdrop-blur-xl border-y border-border/40 bg-background/80">
        <div className="max-w-5xl mx-auto flex gap-4">
          {(['upcoming', 'past'] as Tab[]).map(tab => (
            <button
              key={tab}
              id={`events-tab-${tab}`}
              onClick={() => setActiveTab(tab)}
              className="relative py-5 px-4 text-sm font-bold capitalize transition-colors duration-200 outline-none"
              style={{
                color: activeTab === tab ? 'var(--primary)' : 'var(--muted-foreground)',
              }}
            >
              {tab === 'upcoming' ? 'Upcoming Events' : 'Past Events'}
              {activeTab === tab && (
                <motion.div
                  layoutId="tab-indicator"
                  className="absolute bottom-0 left-0 right-0 h-[3px] rounded-full bg-primary"
                  transition={{ type: 'spring', stiffness: 380, damping: 35 }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* ── Events Content ────────────────────────────────────────────────── */}
      <div className="max-w-5xl mx-auto px-4 py-16">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
            <p className="text-muted-foreground animate-pulse">Loading amazing events...</p>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Featured banner (upcoming only) */}
              {activeTab === 'upcoming' && featured && (
                <FeaturedEventBanner event={featured} />
              )}

              {/* Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {gridEvents.length === 0 && activeTab === 'upcoming' ? (
                  <EmptyState />
                ) : (
                  gridEvents.map((event, i) => (
                    <EventCard
                      key={event.id}
                      event={event}
                      index={i}
                      isPast={activeTab === 'past'}
                    />
                  ))
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      {/* ── CTA Section ───────────────────────────────────────────────────── */}
      <div ref={ctaRef} className="px-4 pb-24 pt-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={ctaInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl mx-auto rounded-[32px] px-8 py-16 text-center relative overflow-hidden glass-card border border-primary/10"
        >
          {/* Decorative gradients */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-cyan/5 rounded-full blur-3xl" />
          </div>

          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground mb-4 leading-tight">
              Want to host or sponsor an event with us?
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-10 leading-relaxed">
              Partner with TechZone Academy to reach the next generation of AI and data leaders. Let's create something meaningful together.
            </p>
            <Link to="/contact">
              <Button
                size="lg"
                className="text-primary-foreground rounded-full px-10 py-4 text-base font-bold hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
                style={{ background: 'var(--gradient-primary)' }}
              >
                Get in Touch <ArrowRight size={18} className="ml-2" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}


