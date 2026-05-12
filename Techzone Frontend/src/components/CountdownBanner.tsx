import { useState, useEffect } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CountdownSettings {
  targetDate: string;
  title: string;
  isActive: boolean;
  buttonText: string;
  buttonLink: string;
}

export function CountdownBanner() {
  const [settings, setSettings] = useState<CountdownSettings | null>(null);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isExpired: false
  });

  useEffect(() => {
    // Real-time listener for settings
    const unsub = onSnapshot(doc(db, 'settings', 'countdown'), (docSnap) => {
      if (docSnap.exists()) {
        setSettings(docSnap.data() as CountdownSettings);
      }
    });

    return () => unsub();
  }, []);

  useEffect(() => {
    if (!settings || !settings.isActive || !settings.targetDate) return;

    const timer = setInterval(() => {
      const target = new Date(settings.targetDate).getTime();
      const now = new Date().getTime();
      const difference = target - now;

      if (difference <= 0) {
        setTimeLeft(prev => ({ ...prev, isExpired: true }));
        clearInterval(timer);
      } else {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
          isExpired: false
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [settings]);

  if (!settings || !settings.isActive) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-5xl mx-auto px-4 mt-8 lg:mt-12"
      >
        <div className="relative group overflow-hidden rounded-[2rem] p-[1px] bg-gradient-to-r from-primary/30 via-primary to-primary/30 shadow-2xl shadow-primary/20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(0,31,63,0.1),transparent)]" />
          
          <div className="relative bg-white/90 backdrop-blur-xl rounded-[1.95rem] p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-8 overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary/5 rounded-full -ml-16 -mb-16 blur-3xl" />

            <div className="flex flex-col md:flex-row items-center gap-6 z-10">
              <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/20 shrink-0">
                <Clock size={32} className="animate-pulse" />
              </div>
              <div className="text-center md:text-left">
                <h3 className="text-xl md:text-2xl font-heading font-black text-[#001f3f] leading-tight">
                  {timeLeft.isExpired ? 'The Batch has Started!' : settings.title}
                </h3>
                <p className="text-slate-500 font-bold mt-1 uppercase tracking-widest text-[10px]">
                  {timeLeft.isExpired ? 'Seats filling fast — enroll now to secure your spot' : 'Limited Seats Available for this Intake'}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-8 z-10">
              {!timeLeft.isExpired && (
                <div className="flex items-center gap-4">
                  <TimeUnit value={timeLeft.days} label="Days" />
                  <div className="text-2xl font-black text-primary/30 mb-5">:</div>
                  <TimeUnit value={timeLeft.hours} label="Hrs" />
                  <div className="text-2xl font-black text-primary/30 mb-5">:</div>
                  <TimeUnit value={timeLeft.minutes} label="Min" />
                  <div className="text-2xl font-black text-primary/30 mb-5">:</div>
                  <TimeUnit value={timeLeft.seconds} label="Sec" />
                </div>
              )}

              <Link 
                to={settings.buttonLink}
                className="group/btn relative px-8 py-4 bg-[#001f3f] text-white rounded-2xl font-bold text-sm shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-3 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-blue-600 opacity-0 group-hover/btn:opacity-100 transition-opacity" />
                <span className="relative z-10">{settings.buttonText}</span>
                <ArrowRight size={18} className="relative z-10 group-hover/btn:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

function TimeUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center min-w-[50px]">
      <div className="text-3xl md:text-4xl font-heading font-black text-primary tracking-tighter tabular-nums">
        {value.toString().padStart(2, '0')}
      </div>
      <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest mt-1">
        {label}
      </span>
    </div>
  );
}

