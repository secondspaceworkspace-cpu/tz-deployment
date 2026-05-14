import { ArrowRight, Youtube, Instagram, Facebook, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { db } from '@/lib/firebase';
import { collection, getDocs } from 'firebase/firestore';
import { Course } from '../data/courses';
import { useState, useEffect } from 'react';

export function Footer() {
  const [courses, setCourses] = useState<Course[]>([]);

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
        console.error("Error fetching courses for footer:", error);
      }
    }
    fetchCourses();
  }, []);

  return (
    <footer className="py-8 sm:py-10 px-6 sm:px-8 bg-foreground !text-white" style={{ color: 'white' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 mb-6">
          <div className="space-y-2">
              <Link 
                to="/" 
                onClick={() => {
                  if (window.location.pathname === '/') {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className="flex items-center gap-3 mb-4 group cursor-pointer"
              >
                <img 
                  src="/images/techzone_logo.png" 
                  alt="TechZone Logo" 
                  className="w-10 h-10 rounded-xl object-contain shrink-0 group-hover:scale-105 transition-transform"
                />
                <span className="font-heading font-bold text-xl !text-white group-hover:!text-white/80 transition-colors" style={{ color: 'white' }}>TechZone Academy</span>
              </Link>
            <p className="text-sm !text-white/80 leading-relaxed" style={{ color: 'rgba(255, 255, 255, 0.8)' }}>Empowering careers in Data Analytics, Data Science and Digital Marketing since 2004.</p>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-2 !text-white" style={{ color: 'white' }}>Courses</h4>
            <ul className="space-y-1 text-sm !text-white/70" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
              {courses
                .filter(course => ['gen-ai-engineering', 'aiml-engineering'].includes(course.id))
                .map((course) => (
                <li key={course.id}>
                  <Link 
                    to={`/course/${course.id}`} 
                    className="footer-link hover:!text-white gentle-animation cursor-pointer !text-white" 
                    style={{ color: 'white' }}
                  >
                    {course.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link 
                  to="/courses#ai-integrated" 
                  className="footer-link hover:!text-white gentle-animation cursor-pointer !text-white" 
                  style={{ color: 'white' }}
                >
                  AI Integrated Courses
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-2 !text-white" style={{ color: 'white' }}>Company</h4>
            <ul className="space-y-1 text-sm !text-white/70" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
               <li><Link to="/about" className="footer-link hover:!text-white gentle-animation !text-white" style={{ color: 'white' }}>About Us</Link></li>
              <li><a href="/#faq" className="footer-link hover:!text-white gentle-animation !text-white" style={{ color: 'white' }}>FAQ</a></li>
              <li><a href="/#testimonials" className="footer-link hover:!text-white gentle-animation !text-white" style={{ color: 'white' }}>Student Reviews</a></li>
              <li><Link to="/contact" className="footer-link hover:!text-white gentle-animation !text-white" style={{ color: 'white' }}>Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-2 !text-white" style={{ color: 'white' }}>Contact</h4>
            <div className="space-y-3">
              <div className="mb-2">
                <a 
                  href="https://mail.google.com/mail/?view=cm&to=tzacademy.official@gmail.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm hover:!text-white transition-colors !text-white opacity-80"
                  style={{ color: 'white' }}
                >
                  tzacademy.official@gmail.com
                </a>
              </div>

              {/* Lakdikapul */}
              <div className="space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-widest text-white">Lakdikapul (Main Campus)</p>
                <ul className="space-y-1 text-sm !text-white/70" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                  <li>
                    <a href="tel:+916304872757" className="hover:!text-white transition-colors !text-white" style={{ color: 'white' }}>
                      +91 6304872757
                    </a>
                  </li>
                  <li className="text-[12px] leading-relaxed">
                    Synosoft building 2nd Floor, Chicha's Lane, Lakdikapul, Hyd-004
                  </li>
                </ul>
              </div>

              {/* Himayat Nagar */}
              <div className="space-y-1 border-t border-white/5 pt-3">
                <p className="text-[10px] font-bold uppercase tracking-widest text-white">Himayat Nagar (Branch)</p>
                <ul className="space-y-1 text-sm !text-white/70" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                  <li>
                    <a href="tel:+919246876444" className="hover:!text-white transition-colors !text-white" style={{ color: 'white' }}>
                      +91 92468 76444
                    </a>
                  </li>
                  <li className="text-[12px] leading-relaxed">
                    Skill Spectrum, Badam Galli, Himayat Nagar, Hyd-029
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>


        <div className="border-t border-blue-500/20 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
           <div className="text-sm !text-white/60" style={{ color: 'rgba(255, 255, 255, 0.6)' }}>
            © {new Date().getFullYear()} TechZone Academy. All rights reserved.
          </div>
          <a href="#" className="text-sm !text-white/70 hover:!text-white gentle-animation flex items-center gap-1" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
            Back to top <ArrowRight size={12} className="rotate-[-90deg]" />
          </a>
        </div>
      </div>
    </footer>
  );
}

