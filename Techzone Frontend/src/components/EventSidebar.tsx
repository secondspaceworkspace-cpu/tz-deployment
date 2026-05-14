import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { db } from '@/lib/firebase';
import { collection, getDocs, query, where, orderBy } from 'firebase/firestore';
import { TechEvent } from '../data/events';
import { useEventRegistration } from '@/contexts/EventRegistrationContext';
import { Button } from './ui/button';
import { Calendar, Clock, MapPin, X } from 'lucide-react';
import { isEventExpired } from '@/utils/eventUtils';

export function EventSidebar() {
  const [events, setEvents] = useState<TechEvent[]>([]);
  const { openEventModal } = useEventRegistration();
  const [isVisible, setIsVisible] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    async function fetchEvents() {
      try {
        const q = query(
          collection(db, "events"), 
          where("type", "==", "upcoming"), 
          orderBy("date", "asc")
        );
        const snapshot = await getDocs(q);
        const fetchedEvents = snapshot.docs.map(doc => ({ 
          ...doc.data(), 
          id: doc.id 
        } as TechEvent))
        .filter(e => !isEventExpired(e));
        
        setEvents(fetchedEvents);
      } catch (error) {
        console.error("Error fetching sidebar events:", error);
      }
    }
    fetchEvents();

    // Check for expired events every minute
    const expiryInterval = setInterval(() => {
      setEvents(prev => {
        const filtered = prev.filter(e => !isEventExpired(e));
        if (filtered.length !== prev.length) {
          setCurrentIndex(curr => Math.min(curr, Math.max(0, filtered.length - 1)));
        }
        return filtered;
      });
    }, 60000);

    return () => clearInterval(expiryInterval);
  }, []);

  // Handle auto-rotation
  useEffect(() => {
    if (events.length <= 1 || isPaused || !isVisible) return;

    const rotationInterval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % events.length);
    }, 4000);

    return () => clearInterval(rotationInterval);
  }, [events.length, isPaused, isVisible]);

  if (events.length === 0 || !isVisible) return null;

  const event = events[currentIndex];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ x: -300, opacity: 0, scale: 0.9 }}
        animate={{ x: 0, opacity: 1, scale: 1 }}
        exit={{ x: -300, opacity: 0, scale: 0.9 }}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="fixed left-4 bottom-4 z-[100] flex flex-col w-[260px] xs:w-[300px] pointer-events-auto"
      >
        <div className="relative glass-card p-4 rounded-[28px] border border-primary/20 shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden group">
          {/* Header Accent */}
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
          
          {/* Close Button */}
          <button 
            onClick={() => setIsVisible(false)}
            className="absolute top-3 right-3 w-7 h-7 flex items-center justify-center rounded-full bg-black/20 hover:bg-black/40 text-white transition-all z-20 backdrop-blur-md"
          >
            <X size={14} />
          </button>

          {/* Label */}
          <div className="flex items-center gap-2 mb-4">
            <div className="relative">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <div className="absolute inset-0 w-2 h-2 rounded-full bg-primary animate-ping" />
            </div>
            <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">Upcoming Events</span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              {/* Image/Flyer */}
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-4 shadow-lg border border-white/5">
                <img 
                  src={event.image || '/images/techzone-logo.png'} 
                  alt={event.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Info (only if title exists, else just show button) */}
              {event.title && (
                <div className="mb-4">
                  <h4 className="text-xs font-bold text-foreground line-clamp-2 mb-2 leading-snug">
                    {event.title}
                  </h4>
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-[10px] text-muted-foreground font-semibold">
                      <Calendar size={12} className="text-primary/70" />
                      <span>{new Date(event.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
                    </div>
                    {event.location && (
                      <div className="flex items-center gap-2 text-[10px] text-muted-foreground font-semibold">
                        <MapPin size={12} className="text-primary/70" />
                        <span className="truncate">{event.location}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Register Button */}
              <Button 
                onClick={() => openEventModal(event)}
                className="w-full text-[10px] font-black h-10 rounded-xl bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20 hover:-translate-y-0.5 transition-all duration-300 uppercase tracking-widest"
              >
                Register Now
              </Button>
            </motion.div>
          </AnimatePresence>

          {/* Decorative Background */}
          <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
