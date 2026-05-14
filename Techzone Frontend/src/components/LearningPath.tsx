import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { MonitorPlay } from 'lucide-react';

const steps = [
  { icon: '/assets/path-icons/demo.png', step: '01', title: 'Free Demo Class', desc: 'Get a taste of the learning experience. If the demo resonates with you, you can proceed to the full learning program.', color: '#00897B', callout: 'Enjoyed it? Move forward to the full program' },
  { icon: '/assets/path-icons/enroll.png', step: '02', title: 'Enrollment', desc: 'Sign up and create your learning profile to get started on your journey.', color: '#3949AB', callout: null },
  { icon: '/assets/path-icons/learn.png', step: '03', title: 'Learn & Practice', desc: 'Attend live classes, access recorded sessions, and practice with hands-on labs.', color: '#1976D2', callout: null },
  { icon: '/assets/path-icons/projects.png', step: '04', title: 'Internship and build projects.', desc: 'Work on real-world capstone projects that showcase your skills to employers.', color: '#C2185B', callout: null },
  { icon: '/assets/path-icons/placed.png', step: '05', title: 'Get Placed', desc: 'Receive interview prep, resume building, and direct referrals to hiring partners.', color: '#E64A19', callout: null },
];

export function LearningPath() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="learning-path" className="pt-16 md:pt-24 pb-4 md:pb-8 px-4 bg-background" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider bg-primary/10 px-4 py-1 rounded-full mb-4">How It Works</span>
          <h2 className="text-[32px] sm:text-5xl font-heading font-bold mt-2 mb-4 leading-tight">
            Your <span className="gradient-text">Learning Path</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            A structured journey from beginner to job-ready professional in just a few months.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {steps.map((s, i) => (
            <motion.div
              key={i}
              className="relative"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Connector arrow */}
              {i < steps.length - 1 && (i + 1) % 3 !== 0 && (
                <div className="hidden lg:block absolute top-12 -right-4 lg:-right-6 w-6 z-10">
                  <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-muted-foreground/30">
                    <path d="M5 12h14m-7-7l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              )}
              <div className="glass-card rounded-2xl p-6 text-center gentle-animation hover:-translate-y-2 h-full group flex flex-col items-center">
                {/* Step number chip */}
                <div
                  className="inline-block text-xs font-bold uppercase tracking-widest mb-3 px-2.5 py-1 rounded-full shrink-0"
                  style={{ background: `${s.color}20`, color: s.color }}
                >
                  Step {s.step}
                </div>

                <div className="flex justify-center mb-4 shrink-0">
                  <img
                    src={s.icon}
                    alt={s.title}
                    className="w-16 h-16 transition-all duration-300 group-hover:scale-110 rounded-2xl object-contain"
                    style={{
                      boxShadow: `0 0 0 0 ${s.color}40`,
                    }}
                    onMouseEnter={e => (e.currentTarget.style.boxShadow = `0 0 20px 4px ${s.color}50`)}
                    onMouseLeave={e => (e.currentTarget.style.boxShadow = `0 0 0 0 ${s.color}40`)}
                  />
                </div>

                <h3 className="text-lg font-heading font-semibold text-foreground mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">{s.desc}</p>
                
                {s.callout && (
                  <div className="mt-4 inline-block bg-primary/10 text-primary text-xs font-semibold px-3 py-1.5 rounded-full gentle-animation hover:scale-105 shrink-0">
                    {s.callout}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

