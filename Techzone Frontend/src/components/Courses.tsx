import { motion, useInView, Variants } from 'framer-motion';
import { useRef, CSSProperties } from 'react';
import { ArrowRight, Clock, Signal } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { db } from '@/lib/firebase';
import { collection, getDocs } from 'firebase/firestore';
import { Course, courseColors } from '../data/courses';
import { useState, useEffect } from 'react';

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

export function Courses() {
  const demandCourseIds = ['gen-ai-engineering', 'aiml-engineering', 'data-science-gen-ai', 'data-analytics-gen-ai'];
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const navigate = useNavigate();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCourses() {
      try {
        const querySnapshot = await getDocs(collection(db, "courses"));
        const fetchedCourses = querySnapshot.docs.map(doc => ({
          ...doc.data(),
          id: doc.id
        })) as Course[];
        setCourses(fetchedCourses);
      } catch (error) {
        console.error("Error fetching courses:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchCourses();
  }, []);

  return (
    <section id="courses" className="py-16 md:py-24 px-4 bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider bg-primary/10 px-4 py-1 rounded-full mb-4">Industry-Ready Courses</span>
          <h2 className="text-[32px] sm:text-5xl font-heading font-bold mt-2 mb-4 leading-tight">
            AI <span className="gradient-text">Revolution</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Choose from our carefully designed programs built with industry experts and aligned with current market demands.
          </p>
        </motion.div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
            <p className="text-muted-foreground animate-pulse">Loading course catalog...</p>
          </div>
        ) : (
          <>
            {/* Subsection 1: AI Engineering Programs */}
            <div className="mb-12">
              <h3 className="text-2xl font-heading font-bold mb-8 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-accent-cyan/20 flex items-center justify-center">
                  <Signal size={18} className="text-accent-cyan" />
                </span>
                Our industry-demand course
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {courses.filter(c => (c.category || (demandCourseIds.includes(c.id) ? 'demand' : 'ai-integrated')) === 'demand')
                  .sort((a, b) => {
                    const order = ['data-analytics-gen-ai', 'data-science-gen-ai'];
                    const aIdx = order.indexOf(a.id);
                    const bIdx = order.indexOf(b.id);
                    if (aIdx !== -1 && bIdx !== -1) return aIdx - bIdx;
                    if (aIdx !== -1) return -1;
                    if (bIdx !== -1) return 1;
                    return 0;
                  })
                  .map((course, i) => {
                  const originalIndex = courses.findIndex(oc => oc.id === course.id);
                  return (
                    <motion.div
                      key={course.id}
                      custom={i}
                      variants={cardVariants}
                      initial="hidden"
                      animate={inView ? 'visible' : 'hidden'}
                      className="relative glass-card rounded-2xl overflow-hidden group cursor-pointer flex flex-col"
                      style={{ '--card-glow': courseColors[originalIndex % courseColors.length].glow } as CSSProperties & { [key: string]: string | number }}
                      whileHover={{ y: -8, transition: { duration: 0.25 } }}
                      onClick={() => navigate(`/course/${course.id}`)}
                    >
                      <div className="h-2 shrink-0" style={{ background: courseColors[originalIndex % courseColors.length].bg }} />
                      {course.badge && (
                        <div className="absolute top-4 right-4 text-white text-xs font-bold px-3 py-1 rounded-full z-10 shadow-lg" style={{ background: course.badgeColor ?? '#025091' }}>
                          {course.badge}
                        </div>
                      )}
                      <div className="p-6 flex flex-col flex-1">
                        <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 md:group-hover:scale-110 gentle-animation overflow-hidden shrink-0" style={{ background: courseColors[originalIndex % courseColors.length].bg }}>
                          <img
                            src={course.imgUrl}
                            alt={course.title}
                            className={['gen-ai-engineering', 'aiml-engineering', 'data-science-gen-ai', 'data-analytics-gen-ai', 'data-engineering', 'digital-marketing-ai', 'agentic-app-dev', 'cyber-security-ai', 'cloud-ai', 'ai-product-management', 'python-django-dev', 'ai-essentials'].includes(course.id) ? "w-full h-full object-cover" : "w-8 h-8 object-contain"}
                          />
                        </div>
                        <h3 className="text-xl font-heading font-semibold text-foreground mb-2">{course.title}</h3>
                        <p className="text-muted-foreground text-sm mb-4 leading-relaxed flex-1">{course.desc}</p>
                        <div className="flex flex-wrap gap-1.5 mb-4 overflow-hidden max-h-40 md:max-h-0 md:group-hover:max-h-24 transition-all duration-500 shrink-0">
                          {(course.syllabus || []).map((s, j) => (
                            <span key={j} className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary font-medium">{s}</span>
                          ))}
                        </div>
                        <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50">
                          <div className="flex items-center gap-3 text-xs">
                            <span className="flex items-center gap-1 text-muted-foreground font-medium"><Clock size={12} /> {course.duration}</span>
                            <span className="flex items-center gap-1 text-muted-foreground font-medium"><Signal size={12} /> {course.level}</span>
                          </div>
                          <span className="flex items-center text-sm font-semibold text-primary transition-all duration-300">
                            <span className="opacity-100 translate-x-0 md:opacity-0 md:-translate-x-2 md:group-hover:opacity-100 md:group-hover:translate-x-0 transition-all duration-300 mr-1">Explore</span>
                            <ArrowRight size={16} className="transform md:group-hover:translate-x-1 transition-transform duration-300" />
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Subsection 2: AI Integrated Courses */}
            <div id="ai-integrated" className="scroll-mt-24">
              <h3 className="text-2xl font-heading font-bold mb-8 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Signal size={18} className="text-primary" />
                </span>
                AI Integrated Courses
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.filter(c => (c.category || (demandCourseIds.includes(c.id) ? 'demand' : 'ai-integrated')) === 'ai-integrated')
                  .sort((a, b) => {
                    const order = [
                      'data-engineering',
                      'digital-marketing-ai',
                      'agentic-app-dev',
                      'cyber-security-ai',
                      'cloud-ai',
                      'python-django-dev',
                      'ai-product-management',
                      'ai-essentials'
                    ];
                    const aIdx = order.indexOf(a.id);
                    const bIdx = order.indexOf(b.id);
                    if (aIdx !== -1 && bIdx !== -1) return aIdx - bIdx;
                    if (aIdx !== -1) return -1;
                    if (bIdx !== -1) return 1;
                    return 0;
                  })
                  .map((course, i) => {
                  const originalIndex = courses.findIndex(oc => oc.id === course.id);
                  return (
                    <motion.div
                      key={course.id}
                      custom={i}
                      variants={cardVariants}
                      initial="hidden"
                      animate={inView ? 'visible' : 'hidden'}
                      className="relative glass-card rounded-2xl overflow-hidden group cursor-pointer flex flex-col"
                      style={{ '--card-glow': courseColors[originalIndex % courseColors.length].glow } as CSSProperties & { [key: string]: string | number }}
                      whileHover={{ y: -8, transition: { duration: 0.25 } }}
                      onClick={() => navigate(`/course/${course.id}`)}
                    >
                      <div className="h-2 shrink-0" style={{ background: courseColors[originalIndex % courseColors.length].bg }} />

                      {course.badge && (
                        <div className="absolute top-4 right-4 text-white text-xs font-bold px-3 py-1 rounded-full z-10 shadow-lg" style={{ background: course.badgeColor ?? '#025091' }}>
                          {course.badge}
                        </div>
                      )}
                      <div className="p-6 flex flex-col flex-1">
                        <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 md:group-hover:scale-110 gentle-animation overflow-hidden shrink-0" style={{ background: courseColors[originalIndex % courseColors.length].bg }}>
                          <img
                            src={course.imgUrl}
                            alt={course.title}
                            className={['data-science-gen-ai', 'data-analytics-gen-ai', 'data-engineering', 'digital-marketing-ai', 'agentic-app-dev', 'cyber-security-ai', 'cloud-ai', 'ai-product-management', 'python-django-dev', 'ai-essentials'].includes(course.id) ? "w-full h-full object-cover" : "w-8 h-8 object-contain"}
                          />
                        </div>
                        <h3 className="text-xl font-heading font-semibold text-foreground mb-2">{course.title}</h3>
                        <p className="text-muted-foreground text-sm mb-4 leading-relaxed flex-1">{course.desc}</p>
                        <div className="flex flex-wrap gap-1.5 mb-4 overflow-hidden max-h-40 md:max-h-0 md:group-hover:max-h-24 transition-all duration-500 shrink-0">
                          {(course.syllabus || []).map((s, j) => (
                            <span key={j} className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary font-medium">{s}</span>
                          ))}
                        </div>
                        <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50">
                          <div className="flex items-center gap-3 text-xs">
                            <span className="flex items-center gap-1 text-muted-foreground font-medium"><Clock size={12} /> {course.duration}</span>
                            <span className="flex items-center gap-1 text-muted-foreground font-medium"><Signal size={12} /> {course.level}</span>
                          </div>
                          <span className="flex items-center text-sm font-semibold text-primary transition-all duration-300">
                            <span className="opacity-100 translate-x-0 md:opacity-0 md:-translate-x-2 md:group-hover:opacity-100 md:group-hover:translate-x-0 transition-all duration-300 mr-1">Explore</span>
                            <ArrowRight size={16} className="transform md:group-hover:translate-x-1 transition-transform duration-300" />
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

