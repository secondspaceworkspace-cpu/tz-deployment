import { motion, useInView, Variants, AnimatePresence } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { ArrowRight, Calendar, X, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';
import { Counter } from './Counter';
import { Link } from 'react-router-dom';
import { CountdownBanner } from './CountdownBanner';
import { db } from '@/lib/firebase';
import { collection, getDocs } from 'firebase/firestore';
import { TechEvent } from '../data/events';
import { EventCard } from './shared/EventCard';
import { isEventExpired } from '@/utils/eventUtils';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [upcomingEvents, setUpcomingEvents] = useState<TechEvent[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    async function fetchUpcomingEvents() {
      try {
        const querySnapshot = await getDocs(collection(db, "events"));
        const allEvents = querySnapshot.docs.map(doc => ({
          ...doc.data(),
          id: doc.id
        })) as TechEvent[];
        
        // Filter and sort events
        const upcoming = allEvents
          .filter(e => e.type === 'upcoming' && !isEventExpired(e))
          .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
        
        setUpcomingEvents(upcoming);
        
        // Open sidebar on desktop only if there are upcoming events
        if (upcoming.length > 0 && window.innerWidth >= 768) {
          setIsSidebarOpen(true);
        }
      } catch (error) {
        console.error("Error fetching hero events:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchUpcomingEvents();

    // Check for expired events every minute to ensure real-time removal
    const expiryInterval = setInterval(() => {
      setUpcomingEvents(prev => {
        const filtered = prev.filter(e => !isEventExpired(e));
        if (filtered.length !== prev.length) {
          // If the current event was removed, reset index or keep it within bounds
          setCurrentIndex(curr => Math.min(curr, Math.max(0, filtered.length - 1)));
        }
        return filtered;
      });
    }, 60000);

    // (Removed default mobile check as it now starts closed and only opens on desktop conditionally)

    return () => clearInterval(expiryInterval);
  }, []);

  // Handle auto-rotation
  useEffect(() => {
    if (upcomingEvents.length <= 1 || isPaused || !isSidebarOpen) return;

    const rotationInterval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % upcomingEvents.length);
    }, 4000);

    return () => clearInterval(rotationInterval);
  }, [upcomingEvents.length, isPaused, isSidebarOpen]);

  const currentEvent = upcomingEvents[currentIndex];

  return (
    <section id="hero" ref={ref} className="relative min-h-[85vh] md:min-h-screen flex items-center justify-center pt-44 pb-12 md:pt-36 overflow-hidden" style={{ clipPath: 'inset(0)' }}>
      {/* Background Video */}
      <div className="fixed inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/Hero page video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(0,31,63,0.8) 0%, rgba(0,31,63,0.4) 50%, rgba(0,31,63,0.8) 100%)' }} />
      </div>

      <div className="fixed inset-0 -z-10" style={{ background: 'linear-gradient(135deg, #001f3f 0%, #025091 50%, #00d2ff 100%)' }} />

      <motion.div
        className="absolute top-20 left-10 w-40 h-40 rounded-full bg-accent-blue/30 blur-3xl"
        animate={{ y: [0, -20, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-32 right-16 w-56 h-56 rounded-full bg-accent-cyan/20 blur-3xl"
        animate={{ y: [0, 20, 0], scale: [1, 0.9, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />

      {/* Mobile Overlay Backdrop */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[90] md:hidden"
          />
        )}
      </AnimatePresence>

      {/* Fixed Left Event Sidebar */}
      <div className="fixed left-0 top-[65%] -translate-y-1/2 z-[100] pointer-events-none">
        <AnimatePresence mode="wait">
          {isSidebarOpen ? (
            <motion.div
              key="sidebar-panel"
              initial={{ x: '-110%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '-110%', opacity: 0 }}
              transition={{ ease: "easeInOut", duration: 0.4 }}
              className="pointer-events-auto"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <div className="relative group max-w-[280px] sm:max-w-[320px]">
                <div 
                  onClick={() => setIsSidebarOpen(false)}
                  className="absolute -top-2 -right-2 w-8 h-8 bg-black/20 backdrop-blur-md hover:bg-black/40 text-white rounded-full flex items-center justify-center cursor-pointer shadow-xl z-[110] transition-all duration-200 hover:scale-110 border-2 border-white/50"
                >
                  <X size={16} strokeWidth={3} />
                </div>

                <AnimatePresence mode="wait">
                  {currentEvent ? (
                    <motion.div
                      key={currentEvent.id}
                      initial={{ opacity: 0, scale: 0.95, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 1.05, y: -10 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                    >
                      <EventCard 
                        event={currentEvent} 
                        index={currentIndex} 
                        isPast={false} 
                        isCompact={true}
                      />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="no-event"
                      initial={{ opacity: 0, scale: 0.95, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 1.05, y: -10 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                      className="bg-[#001f3f]/95 backdrop-blur-xl border border-white/20 p-6 rounded-[2rem] text-center shadow-2xl relative overflow-hidden flex flex-col items-center justify-center min-h-[250px] w-[280px] sm:w-[320px]"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
                      <Calendar size={40} className="text-white/40 mb-4" />
                      <h3 className="text-xl font-bold text-white mb-2">No Upcoming Events</h3>
                      <p className="text-white/70 text-sm">Stay tuned for future updates and announcements.</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ) : (
            <motion.button
              key="sidebar-tab"
              initial={{ x: '-100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '-100%', opacity: 0 }}
              whileHover={{ x: 4 }}
              onClick={() => setIsSidebarOpen(true)}
              className="pointer-events-auto group flex items-center"
            >
              <div 
                className="w-12 h-28 rounded-r-[2rem] flex flex-col items-center justify-center text-white shadow-[10px_0_30px_rgba(0,0,0,0.3)] transition-all duration-500 border border-white/20 border-l-0 bg-gradient-to-b from-primary/95 to-accent-blue/95 backdrop-blur-xl relative overflow-hidden group-hover:shadow-[15px_0_40px_rgba(0,210,255,0.3)]"
              >
                {/* Subtle animated pulse/glow */}
                <div className="absolute inset-0 bg-accent-cyan/10 animate-pulse" />
                
                <motion.div
                  animate={{ y: [0, -2, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Calendar size={24} className="mb-3 text-accent-yellow drop-shadow-[0_0_8px_rgba(255,215,0,0.5)]" />
                </motion.div>
                
                <span className="[writing-mode:vertical-lr] text-[11px] font-black uppercase tracking-[0.3em] rotate-180 mb-2">
                  Events
                </span>
              </div>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      <div className={`relative z-10 max-w-7xl mx-auto px-4 w-full transition-all duration-500 ${isSidebarOpen ? 'xl:pl-80 lg:pl-64' : ''}`}>
        <div className="flex flex-col items-center text-center space-y-12 max-w-3xl mx-auto">
          <div className="space-y-8 w-full">
            <div className="space-y-6">
              <motion.h1
                custom={1}
                variants={fadeUp}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                className="text-[28px] xs:text-3xl sm:text-5xl md:text-5xl lg:text-7xl font-heading font-bold leading-[1.2] text-white drop-shadow-lg"
              >
                Learn AI &amp; Become Part of the{' '}
                <span className="text-accent-yellow">AI Revolution</span>
              </motion.h1>

              <motion.div
                custom={1.5}
                variants={fadeUp}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                className="text-xl sm:text-2xl md:text-3xl font-bold text-accent-cyan tracking-wider uppercase drop-shadow-md"
              >
                Learn AI or get replaced by AI
              </motion.div>

              <motion.p
                custom={2}
                variants={fadeUp}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                className="text-base sm:text-lg md:text-xl text-white/85 max-w-3xl mx-auto px-2"
              >
                Join industry-ready courses in Data Analytics, Data Science, AI, and Digital Marketing with Generative AI. Get hands-on experience and placement support.
              </motion.p>

              <motion.div
                custom={3}
                variants={fadeUp}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center"
              >
                <Button
                  asChild
                  className="w-full sm:w-auto btn-primary-hero group hover:-translate-y-1 hover:scale-105 hover:shadow-[0_0_30px_var(--accent-cyan)] gentle-animation px-8 py-6 text-base"
                >
                  <Link to="/courses">
                    Explore Courses
                    <ArrowRight size={18} className="group-hover:translate-x-1 gentle-animation" />
                  </Link>
                </Button>
                <Button
                  asChild
                  className="w-full sm:w-auto btn-secondary-hero group hover:-translate-y-1 hover:scale-105 hover:bg-white/15 transition-all duration-300 px-8 py-6 text-base"
                >
                  <Link to="/contact">
                    Get Free Career Guidance
                  </Link>
                </Button>
              </motion.div>
            </div>

            <motion.div
              custom={4}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="pt-4"
            >
              <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
                {[
                  { num: 10000, suffix: '+', label: 'Graduates' },
                  { num: 95, suffix: '%', label: 'Placement Rate' },
                  { num: 20, suffix: '+', label: 'Years Experience' },
                ].map((s, i) => (
                  <div key={i} className="flex flex-col items-center">
                    <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-none">
                      <Counter end={s.num} suffix={s.suffix} />
                    </div>
                    <div className="text-[10px] sm:text-[11px] font-medium text-white/60 uppercase tracking-[2px] mt-2">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 md:mt-20"
        >
          <CountdownBanner />
        </motion.div>
      </div>
    </section>
  );
}
