import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { CoursesPage } from './pages/CoursesPage'
import { AboutPage } from './pages/AboutPage'
import { LearningPath } from './components/LearningPath'
import { Testimonials } from './components/Testimonials'
import { Branches } from './components/Branches'
import { Footer } from './components/Footer'
import { Toaster } from './components/ui/toaster'
import { CourseDetail } from './components/CourseDetail'
import { ContactPage } from './pages/ContactPage'
import { EventsPage } from './pages/EventsPage'
import { BrochurePage } from './pages/BrochurePage'

import { Gallery } from './components/Gallery'
import { SocialSidebar } from './components/SocialSidebar'

if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const sessionTarget = sessionStorage.getItem('scrollTo');
    const targetId = sessionTarget || (hash ? hash.substring(1) : null);

    if (targetId) {
      const scrollToElement = () => {
        const el = document.getElementById(targetId);
        if (el) {
          // Add a small delay to ensure rendering is complete and browser isn't fighting us
          setTimeout(() => {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 100);
          
          if (sessionTarget) {
            sessionStorage.removeItem('scrollTo');
          }
          return true;
        }
        return false;
      };

      // Try immediately
      if (scrollToElement()) return;

      // Polling for cases where the element takes time to appear (e.g. after animations)
      let attempts = 0;
      const interval = setInterval(() => {
        if (scrollToElement() || attempts >= 20) { // Reduced attempts for better performance
          clearInterval(interval);
        }
        attempts++;
      }, 100);
      
      return () => clearInterval(interval);
    } else if (!hash) {
      // For all other page changes without a target/hash, go to the top
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);

  return null;
}

function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <LearningPath />
      <Gallery />
      <Testimonials />
      <Branches />
    </main>
  );
}

export default function App() {
  const location = useLocation();
  
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <ScrollToTop />
      <Navbar />
      <SocialSidebar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/brochure/:courseId" element={<BrochurePage />} />
          <Route path="/course/:courseId" element={<CourseDetail />} />
        </Routes>
      </AnimatePresence>
      <Footer />
      <Toaster />
    </div>
  )
}
