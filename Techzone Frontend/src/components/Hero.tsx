import { motion, useInView, Variants } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { Counter } from './Counter';
import { Link } from 'react-router-dom';
import { CountdownBanner } from './CountdownBanner';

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

  return (
    <section id="hero" ref={ref} className="relative min-h-[85vh] md:min-h-screen flex items-center md:items-start justify-center pt-40 pb-12 md:pt-28 overflow-hidden" style={{ clipPath: 'inset(0)' }}>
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
        {/* Overlay for better text contrast */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(0,31,63,0.8) 0%, rgba(0,31,63,0.4) 50%, rgba(0,31,63,0.8) 100%)' }} />
      </div>

      {/* Deep gradient background backup */}
      <div className="fixed inset-0 -z-10" style={{ background: 'linear-gradient(135deg, #001f3f 0%, #025091 50%, #00d2ff 100%)' }} />

      {/* Animated floating blobs */}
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
      <motion.div
        className="absolute top-1/3 right-1/4 w-28 h-28 rounded-full bg-white/10 blur-2xl"
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
      />



      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-6">
        {/* Headline */}
        <motion.h1
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-[28px] xs:text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold leading-[1.2] text-white drop-shadow-lg"
        >
          Learn AI &amp; Become Part of the{' '}
          <span className="text-accent-yellow">AI Revolution</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-base sm:text-lg md:text-xl text-white/85 max-w-3xl mx-auto px-2"
        >
          Join industry-ready courses in Data Science, AI, and Digital Marketing with Generative AI. Get hands-on experience and placement support.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4"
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
        
        {/* Course Countdown Banner */}
        <CountdownBanner />

        {/* Stats strip */}
        <motion.div
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="pt-6"
        >
          <div className="flex flex-col md:flex-row justify-center items-center py-6 px-4 max-w-5xl mx-auto">
            {[
              { num: 10000, suffix: '+', label: 'Graduates' },
              { num: 95, suffix: '%', label: 'Placement Rate' },
              { num: 20, suffix: '+', label: 'Years Experience' },
            ].map((s, i) => (
              <div key={i} className="flex flex-col md:flex-row items-center w-full md:flex-1">
                <div className="flex-1 flex flex-col items-center justify-center py-4 md:py-0">
                  <div className="text-3xl sm:text-[36px] font-bold text-white tracking-tight leading-none">
                    <Counter end={s.num} suffix={s.suffix} />
                  </div>
                  <div className="text-[11px] sm:text-[13px] font-medium text-white/70 uppercase tracking-[2px] mt-2">
                    {s.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

