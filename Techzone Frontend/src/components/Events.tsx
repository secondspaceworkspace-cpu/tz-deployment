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
import { isEventExpired } from '@/utils/eventUtils';
import { useEnroll } from '@/contexts/EnrollContext';
import { EventCard, formatDisplayDate, gradientForId } from './shared/EventCard';
import { FeaturedEventBanner } from './shared/EventFeatures';

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

function parseEventDate(iso: string) {
  return new Date(iso);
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

    // Refresh events periodically to handle real-time expiry
    const interval = setInterval(() => {
      setEvents(prev => [...prev]); // Trigger re-render to apply new expiry check
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  const upcoming = events.filter(e => e.type === 'upcoming' && !isEventExpired(e)).sort((a, b) => {
    const timeA = parseEventDate(a.date).getTime();
    const timeB = parseEventDate(b.date).getTime();
    const isNanA = isNaN(timeA);
    const isNanB = isNaN(timeB);
    if (isNanA && isNanB) return 0;
    if (isNanA) return 1;
    if (isNanB) return -1;
    return timeA - timeB;
  });
  const past = events.filter(e => e.type === 'past').sort((a, b) => {
    const timeA = parseEventDate(a.date).getTime();
    const timeB = parseEventDate(b.date).getTime();
    const isNanA = isNaN(timeA);
    const isNanB = isNaN(timeB);
    if (isNanA && isNanB) return 0;
    if (isNanA) return 1;
    if (isNanB) return -1;
    return timeB - timeA;
  });

  const featured = upcoming.find(e => e.featured && e.title) ?? upcoming.find(e => e.title);
  const gridEvents = activeTab === 'upcoming'
    ? upcoming.filter(e => e.id !== (featured?.id))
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
              {activeTab === 'upcoming' && featured && featured.title && (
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


