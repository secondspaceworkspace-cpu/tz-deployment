import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const features = [
  { icon: '/assets/about-icons/faculty.png', title: 'Experienced Faculty', desc: 'Learn from industry professionals with 5+ years of real-world experience.' },
  { icon: '/assets/about-icons/curriculum.png', title: 'Industry-Based Curriculum', desc: 'Courses designed in collaboration with top tech companies and updated regularly.' },
  { icon: '/assets/about-icons/projects.png', title: 'Hands-on Projects', desc: 'Work on 15+ real-world projects that build your portfolio and practical skills.' },
  { icon: '/assets/about-icons/placement.png', title: 'Placement Assistance', desc: 'Dedicated placement cell with 200+ hiring partners for guaranteed career support.' },
];

export function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" className="py-16 md:py-24 px-4 bg-transparent" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider bg-primary/10 px-4 py-1 rounded-full mb-4">About Us</span>
            <h2 className="text-[32px] sm:text-5xl font-heading font-bold mt-2 mb-6 leading-tight">
              Empowering Careers Since <span className="gradient-text">2004</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              TechZone Academy is a leading IT training institute founded in 2004 in Hyderabad. We offer career-focused courses in AI, Data Science, and Digital Marketing with comprehensive placement support.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              With over 20 years of experience, we've trained 10,000+ students and helped them launch successful careers in top technology companies worldwide.
            </p>
            <div className="space-y-3">
              {['Live interactive classes', '24/7 doubt resolution', 'Certificate upon completion', 'Internship + Placement Support'].map((item, i) => (
                <motion.div
                  key={i}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.4 }}
                >
                  <CheckCircle2 size={20} className="text-accent-emerald shrink-0" />
                  <span className="text-foreground font-medium">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Feature cards side */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {features.map((f, i) => (
              <motion.div
                key={i}
                className="glass-card rounded-2xl p-8 gentle-animation hover:-translate-y-1"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.12, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="icon-container w-16 h-16 mb-6 flex items-center justify-center">
                  <img src={f.icon} alt={f.title} className="w-full h-full object-contain" />
                </div>
                <h3 className="text-xl font-heading font-bold text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

