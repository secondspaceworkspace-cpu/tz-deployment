import { useState, useEffect } from 'react';
import { motion, Variants } from 'framer-motion';
import {
  Calendar,
  Clock,
  MapPin,
  ArrowRight,
} from 'lucide-react';
import { Button } from '../ui/button';
import { TechEvent } from '../../data/events';
import { useEnroll } from '@/contexts/EnrollContext';
import { useEventRegistration } from '@/contexts/EventRegistrationContext';
import { formatDisplayDate, gradientForId } from './EventCard';

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

function parseEventDate(iso: string) {
  return new Date(iso);
}

// ─────────────────────────────────────────────────────────────────────────────
// Countdown Timer
// ─────────────────────────────────────────────────────────────────────────────

export function useCountdown(targetDate: string) {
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

export function CountdownUnit({ value, label }: { value: number; label: string }) {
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

export function CountdownTimer({ targetDate }: { targetDate: string }) {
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
// Featured Event Banner
// ─────────────────────────────────────────────────────────────────────────────

export function FeaturedEventBanner({ event }: { event: TechEvent }) {
  const gradient = gradientForId(event.id);
  const { openModal } = useEnroll();
  const { openEventModal } = useEventRegistration();
  const { days, hours, minutes, seconds } = useCountdown(event.date);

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
                  {String(days).padStart(2, '0')}
                </div>
                <span className="text-[10px] text-white/60 uppercase tracking-widest mt-1.5 font-medium">Days</span>
              </div>
              <span className="text-white/40 text-2xl font-bold mb-1">:</span>
              <div className="flex flex-col items-center min-w-[60px]">
                <div className="text-2xl sm:text-3xl font-bold text-white tabular-nums leading-none">
                  {String(hours).padStart(2, '0')}
                </div>
                <span className="text-[10px] text-white/60 uppercase tracking-widest mt-1.5 font-medium">Hrs</span>
              </div>
              <span className="text-white/40 text-2xl font-bold mb-1">:</span>
              <div className="flex flex-col items-center min-w-[60px]">
                <div className="text-2xl sm:text-3xl font-bold text-white tabular-nums leading-none">
                  {String(minutes).padStart(2, '0')}
                </div>
                <span className="text-[10px] text-white/60 uppercase tracking-widest mt-1.5 font-medium">Mins</span>
              </div>
              <span className="text-white/40 text-2xl font-bold mb-1">:</span>
              <div className="flex flex-col items-center min-w-[60px]">
                <div className="text-2xl sm:text-3xl font-bold text-white tabular-nums leading-none">
                  {String(seconds).padStart(2, '0')}
                </div>
                <span className="text-[10px] text-white/60 uppercase tracking-widest mt-1.5 font-medium">Secs</span>
              </div>
            </div>
          </div>
        </div>

          <div className="mt-2">
            <Button
              onClick={() => openEventModal(event)}
              className="text-primary-foreground rounded-full px-8 py-3 text-sm font-semibold hover:-translate-y-1 hover:scale-105 hover:shadow-[0_0_30px_var(--accent-cyan)] transition-all duration-300"
              style={{ background: 'var(--gradient-primary)' }}
            >
              Register Now <ArrowRight size={16} className="ml-1" />
            </Button>
          </div>
      </div>
    </motion.div>
  );
}
