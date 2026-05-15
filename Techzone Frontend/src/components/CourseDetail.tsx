import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Signal, CheckCircle2, FileText } from 'lucide-react';
import { db } from '@/lib/firebase';
import { doc, getDoc, collection, getDocs } from 'firebase/firestore';
import { Course } from '../data/courses';
import { useState, useEffect } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { 
  Drawer, 
  DrawerContent, 
  DrawerHeader, 
  DrawerTitle, 
  DrawerTrigger, 
  DrawerClose 
} from "@/components/ui/drawer";
import { ChevronDown, List, X } from 'lucide-react';
import { useEnroll } from '@/contexts/EnrollContext';
import { Button } from '@/components/ui/button';

export function CourseDetail() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { openModal, openBrochureModal } = useEnroll();
  const [course, setCourse] = useState<Course | null>(null);
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    async function fetchData() {
      if (!courseId) return;
      setLoading(true);
      try {
        // Fetch specific course
        const courseDoc = await getDoc(doc(db, "courses", courseId));
        if (courseDoc.exists()) {
          setCourse({ ...courseDoc.data(), id: courseDoc.id } as Course);
        }

        // Fetch all courses for sidebar
        const querySnapshot = await getDocs(collection(db, "courses"));
        const fetchedCourses = querySnapshot.docs.map(doc => ({
          ...doc.data(),
          id: doc.id
        })) as Course[];

        // Sort according to requested order
        const order = [
          'data-analytics-gen-ai',
          'data-science-gen-ai',
          'gen-ai-engineering',
          'aiml-engineering',
          'data-engineering',
          'digital-marketing-ai',
          'agentic-app-dev',
          'cyber-security-ai',
          'cloud-ai',
          'python-django-dev',
          'ai-product-management',
          'ai-essentials'
        ];

        const sortedCourses = fetchedCourses.sort((a, b) => {
          const aIdx = order.indexOf(a.id);
          const bIdx = order.indexOf(b.id);
          if (aIdx !== -1 && bIdx !== -1) return aIdx - bIdx;
          if (aIdx !== -1) return -1;
          if (bIdx !== -1) return 1;
          return 0;
        });

        setCourses(sortedCourses);
      } catch (error) {
        console.error("Error fetching course detail:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [courseId]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
        <p className="text-muted-foreground animate-pulse font-medium">Loading course details...</p>
      </div>
    );
  }

  if (!course) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="flex-1 flex flex-col items-center justify-center py-24"
      >
        <h2 className="text-3xl font-bold mb-4">Course Not Found</h2>
        <button 
          onClick={() => navigate('/')}
          className="bg-primary text-primary-foreground px-6 py-2 rounded-full font-semibold hover:opacity-90 transition-opacity"
        >
          Return Home
        </button>
      </motion.div>
    );
  }

  return (
    <motion.main
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex-1 pt-24 pb-12 md:py-24 px-4 bg-background w-full max-w-7xl mx-auto"
    >
      {/* Background Watermark */}
      <div className="fixed inset-0 pointer-events-none flex items-center justify-center z-0 overflow-hidden select-none">
        <img 
          src="/images/techzone_logo.png" 
          alt="" 
          className="w-[120%] max-w-5xl object-contain opacity-[0.05] grayscale rotate-[-12deg] filter blur-[1px]" 
        />
      </div>

      <div className="relative z-10">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Course Navigation Sidebar */}
        <aside className="lg:w-72 shrink-0 hidden lg:block">
          <div className="sticky top-28 bg-card/30 backdrop-blur-md rounded-3xl border border-primary/10 p-4 shadow-2xl shadow-primary/5">
            <div className="mb-8 px-2">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-1.5 h-6 bg-primary rounded-full shadow-[0_0_10px_rgba(0,210,255,0.5)]" />
                <h3 className="text-sm font-bold text-foreground uppercase tracking-wider">Academy Programs</h3>
              </div>
              <p className="text-[10px] text-muted-foreground font-medium pl-3.5 italic">Select a course to explore</p>
            </div>
            
            <nav className="flex flex-col gap-2">
              {courses.map((c) => {
                const isActive = c.id === courseId;
                return (
                  <Link
                    key={c.id}
                    to={`/course/${c.id}`}
                    className={`group relative flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all duration-500 border ${
                      isActive
                        ? 'bg-primary/15 text-primary border-primary/30 shadow-[0_0_25px_rgba(0,210,255,0.1)] translate-x-2'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted/80 border-transparent hover:translate-x-1'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="active-sidebar-indicator"
                        className="absolute left-0 w-1.5 h-8 bg-primary rounded-r-full shadow-[4px_0_15px_rgba(0,210,255,0.6)]"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                    
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isActive ? 'bg-primary/20 scale-110' : 'bg-muted group-hover:bg-primary/10 group-hover:scale-110'
                    }`}>
                      <img 
                        src={c.imgUrl} 
                        alt="" 
                        className={`w-5 h-5 object-contain ${isActive ? 'brightness-110' : 'opacity-70 group-hover:opacity-100'}`} 
                      />
                    </div>
                    
                    <span className="relative z-10 leading-tight">{c.title}</span>
                    
                    {!isActive && (
                      <div className="absolute inset-0 rounded-2xl bg-primary/5 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10" />
                    )}
                  </Link>
                );
              })}
              

            </nav>
            
            <div className="mt-8 p-5 rounded-2xl bg-gradient-to-br from-primary/10 to-transparent border border-primary/10 relative overflow-hidden group">
              <div className="absolute -right-4 -bottom-4 w-16 h-16 bg-primary/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
              <p className="text-xs font-bold text-primary uppercase tracking-wider mb-2 relative z-10">Need Guidance?</p>
              <p className="text-[11px] text-muted-foreground leading-relaxed mb-4 relative z-10">Talk to our experts about your career path.</p>
              <Link to="/contact" className="text-xs font-bold text-primary hover:underline flex items-center gap-1 relative z-10">
                Contact Admissions <ArrowLeft size={10} className="rotate-180" />
              </Link>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 min-w-0">
          <Link 
            to="/courses" 
            className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary transition-all duration-300 mb-8 group"
          >
            <div className="p-2 rounded-full bg-muted group-hover:bg-primary/10 group-hover:text-primary transition-all duration-300">
              <ArrowLeft size={16} className="transform group-hover:-translate-x-1 transition-transform" />
            </div>
            Back to Courses
          </Link>
          
          {/* Mobile "All Courses" Button & Drawer */}
          <div className="lg:hidden mb-8">
            <Drawer>
              <DrawerTrigger asChild>
                <button className="w-full flex items-center justify-between px-6 py-4 rounded-2xl bg-card/50 backdrop-blur-md border border-primary/10 text-foreground font-bold shadow-lg active:scale-[0.98] transition-all">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                      <List size={18} />
                    </div>
                    <span>All Courses</span>
                  </div>
                  <ChevronDown size={18} className="text-muted-foreground" />
                </button>
              </DrawerTrigger>
              <DrawerContent className="bg-background border-primary/10">
                <DrawerHeader className="border-b border-primary/5 pb-4">
                  <div className="flex items-center justify-between">
                    <DrawerTitle className="font-heading font-bold text-xl">Academy Programs</DrawerTitle>
                    <DrawerClose asChild>
                      <button className="p-2 rounded-full bg-muted hover:bg-primary/10 text-muted-foreground hover:text-primary transition-all">
                        <X size={20} />
                      </button>
                    </DrawerClose>
                  </div>
                </DrawerHeader>
                <div className="px-4 py-6 max-h-[70vh] overflow-y-auto">
                  <nav className="flex flex-col gap-2">
                    {courses.map((c) => {
                      const isActive = c.id === courseId;
                      return (
                        <Link
                          key={c.id}
                          to={`/course/${c.id}`}
                          className={`flex items-center gap-4 px-4 py-4 rounded-2xl text-sm font-bold transition-all duration-300 border ${
                            isActive
                              ? 'bg-primary/10 text-primary border-primary/20 shadow-inner'
                              : 'text-muted-foreground hover:text-foreground hover:bg-muted/50 border-transparent'
                          }`}
                        >
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 ${
                            isActive ? 'bg-primary/20 scale-105' : 'bg-muted'
                          }`}>
                            <img 
                              src={c.imgUrl} 
                              alt="" 
                              className={`w-6 h-6 object-contain ${isActive ? 'brightness-110' : 'opacity-70'}`} 
                            />
                          </div>
                          <span className="flex-1 leading-tight">{c.title}</span>
                          {isActive && <div className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(0,210,255,0.8)]" />}
                        </Link>
                      );
                    })}
                  </nav>
                </div>
              </DrawerContent>
            </Drawer>
          </div>

          <div className="flex flex-col md:flex-row gap-8 items-start mb-12">
            <div 
              className="w-24 h-24 md:w-32 md:h-32 rounded-3xl flex items-center justify-center shrink-0 shadow-xl overflow-hidden"
              style={{ 
                background: course.badgeColor || '#025091',
                boxShadow: `0 10px 30px -10px ${course.badgeColor || '#025091'}` 
              }}
            >
              <img 
                src={course.imgUrl} 
                alt={course.title} 
                className={['gen-ai-engineering', 'aiml-engineering', 'data-science-gen-ai', 'data-analytics-gen-ai', 'data-engineering', 'digital-marketing-ai', 'agentic-app-dev', 'cyber-security-ai', 'cloud-ai', 'ai-product-management', 'python-django-dev', 'ai-essentials'].includes(course.id) ? "w-full h-full object-cover" : "w-12 h-12 md:w-16 md:h-16 object-contain"} 
              />
            </div>
            
            <div className="flex-1">
              {course.badge && (
                <span 
                  className="inline-block px-3 py-1 text-xs font-bold rounded-full text-white mb-3"
                  style={{ background: course.badgeColor }}
                >
                  {course.badge}
                </span>
              )}
              <h1 className="text-3xl md:text-5xl font-heading font-bold mb-4 relative">
                {course.title}
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed mb-6">
                {course.desc}
              </p>
              
              <div className="flex flex-wrap items-center gap-4">
                <button 
                  onClick={() => openModal(course.title)}
                  className="bg-primary text-primary-foreground px-8 py-2.5 rounded-full font-bold hover:opacity-90 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary/20"
                >
                  Enroll Now
                </button>
                <span className="flex items-center gap-1.5 bg-muted px-4 py-2 rounded-full font-medium text-sm">
                  <Clock size={16} className="text-primary" /> {course.duration}
                </span>
                <span className="flex items-center gap-1.5 bg-muted px-4 py-2 rounded-full font-medium text-sm">
                  <Signal size={16} className="text-primary" /> {course.level}
                </span>
                {course.brochureUrl && (
                  <button 
                    onClick={() => openBrochureModal(course.id, course.title)}
                    className="flex items-center gap-2 bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground px-6 py-2.5 rounded-full font-bold text-sm transition-all duration-300 border border-primary/20 hover:border-primary shadow-lg shadow-primary/5 hover:shadow-primary/20 group hover:scale-105 active:scale-95"
                  >
                    <FileText size={16} className="group-hover:-translate-y-0.5 transition-transform duration-300" /> 
                    Course Brochure
                  </button>
                )}
              </div>

            </div>
          </div>

          {course.quotation && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-4 mb-12 p-6 rounded-2xl bg-primary/5 border border-primary/10 relative group hover:border-primary/20 transition-colors"
            >
              <div className="absolute -top-3 left-6 px-2 bg-background text-[10px] font-bold text-primary uppercase tracking-widest">
                Industry Insight
              </div>
              <p className="text-sm italic text-muted-foreground leading-relaxed mb-3">
                {course.quotation}
              </p>
              {course.source && (
                <div className="flex items-center gap-2 text-[11px] font-semibold text-primary/60">
                  <div className="w-1 h-1 rounded-full bg-primary/40" />
                  <span>Source: {course.source}</span>
                </div>
              )}
            </motion.div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-16">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold font-heading mb-6 flex items-center gap-2">
                Course Curriculum
              </h2>
              
              <Accordion type="multiple" className="w-full space-y-4" defaultValue={[(course.modules || [])[0]?.title]}>
                {(course.modules || []).map((module, idx) => (
                  <AccordionItem
                    key={idx}
                    value={`module-${idx}`}
                    className="border rounded-xl bg-card px-2 overflow-hidden shadow-sm transition-all duration-300 data-[state=open]:shadow-md data-[state=open]:border-primary/30 data-[state=open]:bg-primary/[0.02]"
                  >
                    <AccordionTrigger className="hover:no-underline px-4 py-4 group">
                      <div className="flex items-center justify-between w-full pr-4 text-left">
                        <div className="flex flex-col gap-1">
                          <span className="text-xs font-bold text-primary uppercase tracking-widest opacity-70 group-data-[state=open]:opacity-100 transition-opacity">Module {idx + 1}</span>
                          <span className="text-lg font-semibold group-data-[state=open]:text-primary transition-colors">{module.title}</span>
                        </div>
                        <span className="text-sm font-medium text-muted-foreground flex items-center gap-1 bg-muted px-2 py-1 rounded-md group-data-[state=open]:bg-primary/10 group-data-[state=open]:text-primary transition-colors">
                          <Clock size={14} /> {module.duration}
                        </span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-4 pb-4">
                      <div className="pt-2 border-t border-primary/10 mt-2">
                        <ul className="space-y-3 mt-4">
                          {(module.topics || []).map((topic, tIdx) => (
                            <li key={tIdx} className="flex items-start gap-3 text-muted-foreground hover:text-foreground transition-colors duration-200">
                              <CheckCircle2 size={18} className="text-primary shrink-0 mt-0.5" />
                              <span className="text-sm md:text-base leading-relaxed">{topic}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-24 p-8 rounded-3xl glass-card border border-primary/10 bg-card/50 backdrop-blur-sm shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-500">
                <div className="flex items-center gap-2 mb-6 border-b border-primary/10 pb-4">
                  <div className="w-2 h-6 bg-primary rounded-full" />
                  <h3 className="text-xl font-bold">What you'll learn</h3>
                </div>
                <ul className="space-y-5">
                  {(course.syllabus || []).map((item, idx) => (
                    <li key={idx} className="flex items-start gap-4 group">
                      <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0 font-bold text-sm group-hover:bg-primary group-hover:text-white transition-all duration-300">
                        {idx + 1}
                      </div>
                      <span className="font-medium text-foreground/80 group-hover:text-foreground transition-colors pt-1">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </motion.main>
  );
}

