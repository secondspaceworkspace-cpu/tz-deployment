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
    <footer className="py-12 sm:py-16 px-6 sm:px-8 bg-foreground !text-white" style={{ color: 'white' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-8 mb-12">
          <div className="space-y-4">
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
            <p className="text-sm !text-white/80 leading-relaxed" style={{ color: 'rgba(255, 255, 255, 0.8)' }}>Empowering careers in AI, Data Science, and Digital Marketing since 2004.</p>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-4 !text-white" style={{ color: 'white' }}>Courses</h4>
            <ul className="space-y-2 text-sm !text-white/70" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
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
            <h4 className="font-heading font-semibold mb-4 !text-white" style={{ color: 'white' }}>Company</h4>
            <ul className="space-y-2 text-sm !text-white/70" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
               <li><Link to="/about" className="footer-link hover:!text-white gentle-animation !text-white" style={{ color: 'white' }}>About Us</Link></li>
              <li><a href="/#testimonials" className="footer-link hover:!text-white gentle-animation !text-white" style={{ color: 'white' }}>Student Reviews</a></li>
              <li><Link to="/contact" className="footer-link hover:!text-white gentle-animation !text-white" style={{ color: 'white' }}>Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-4 !text-white" style={{ color: 'white' }}>Contact</h4>
            <ul className="space-y-2 text-sm !text-white/70" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
              <li>
                <a href="tel:+916304872757" className="hover:!text-white transition-colors !text-white" style={{ color: 'white' }}>
                  +91 6304872757
                </a>
              </li>
              <li>
                <a 
                  href="https://mail.google.com/mail/?view=cm&to=tzacademy.official@gmail.com" 
                  target="_blank" 
                  rel="noopener noreferrer"                   className="hover:!text-white transition-colors !text-white"
                  style={{ color: 'white' }}
                >
                  tzacademy.official@gmail.com
                </a>
              </li>
              <li>
                <a 
                  href="https://www.google.com/maps/place/Techzone+Software+Academy/@17.4033926,78.4416654,15z/data=!3m1!4b1!4m6!3m5!1s0x3bcb97427703ffff:0xfc7548a48224fad0!8m2!3d17.4033934!4d78.4601195!16s%2Fg%2F11tsf90l6d?entry=ttu&g_ep=EgoyMDI2MDQyOS4wIKXMDSoASAFQAw%3D%3D"                   target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:!text-accent-cyan hover:underline transition-all duration-300 !text-white/70"
                >
                  Synosoft building Second Floor, Chicha's Restaurant Lane, P & T Officers Colony, Veer Nagar, Lakdikapul, Hyderabad, Telangana 500004
                </a>
              </li>
            </ul>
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

