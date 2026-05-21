import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useEffect, useRef } from 'react';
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
import { FAQSection } from './components/FAQSection'
import { BlogsPage } from './pages/BlogsPage'

import { Gallery } from './components/Gallery'
import { SocialSidebar } from './components/SocialSidebar'
import { EnrollProvider } from './contexts/EnrollContext'
import { EnrollModal } from './components/EnrollModal'
import { Toaster as SonnerToaster } from './components/ui/sonner'
import { CertificationSection } from './components/CertificationSection'
import { EventSidebar } from './components/EventSidebar'
import { db } from './lib/firebase'
import { doc, getDoc } from 'firebase/firestore'
import { EventRegistrationProvider, useEventRegistration } from './contexts/EventRegistrationContext'
import { EventRegistrationModal } from './components/EventRegistrationModal'
import { BrochureModal } from './components/BrochureModal'
import { events, TechEvent } from './data/events'
import { seedFirestore } from './utils/seedData'
import { GoogleAnalytics } from './components/GoogleAnalytics'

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

function URLParamHandler() {
  const location = useLocation();
  const { openEventModal } = useEventRegistration();
  const processedEventRef = useRef<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const eventId = params.get('event');

    if (eventId && processedEventRef.current !== eventId) {
      // 1. Try finding in static events first
      const staticEvent = events.find(e => e.id === eventId);
      
      if (staticEvent) {
        const timer = setTimeout(() => {
          openEventModal(staticEvent);
          processedEventRef.current = eventId;
          // Optional: Clean URL
          const newParams = new URLSearchParams(location.search);
          newParams.delete('event');
          const newPath = location.pathname + (newParams.toString() ? `?${newParams.toString()}` : '');
          window.history.replaceState({}, '', newPath);
        }, 500);
        return () => clearTimeout(timer);
      } else {
        // 2. Try finding in Firestore if not in static list
        const fetchDynamicEvent = async () => {
          try {
            const eventDoc = await getDoc(doc(db, "events", eventId));
            if (eventDoc.exists()) {
              const dynamicEvent = { ...eventDoc.data(), id: eventDoc.id } as TechEvent;
              openEventModal(dynamicEvent);
              processedEventRef.current = eventId;
              // Optional: Clean URL
              const newParams = new URLSearchParams(location.search);
              newParams.delete('event');
              const newPath = location.pathname + (newParams.toString() ? `?${newParams.toString()}` : '');
              window.history.replaceState({}, '', newPath);
            }
          } catch (error) {
            console.error("Error fetching event for URL link:", error);
          }
        };
        fetchDynamicEvent();
      }
    }
  }, [location.search, openEventModal]);

  return null;
}

function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <LearningPath />
      <CertificationSection />
      <Gallery />
      <Testimonials />
      <Branches />
      <FAQSection />
    </main>
  );
}



export default function App() {
  const location = useLocation();

  // Automatic seeding on DEV startup has been disabled because FAQs/Events are now managed dynamically from the Admin Panel.
  // useEffect(() => {
  //   if (import.meta.env.DEV) {
  //     console.log("Development mode: Auto-syncing data to Firestore...");
  //     seedFirestore().catch(console.error);
  //   }
  // }, []);
  
  return (
    <EnrollProvider>
      <EventRegistrationProvider>
        <div className="min-h-screen bg-background text-foreground flex flex-col relative">
        <GoogleAnalytics />
        <ScrollToTop />
        <URLParamHandler />
        <Navbar />
        <SocialSidebar />
        {location.pathname === '/' && <EventSidebar />}
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<CoursesPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/blogs" element={<BlogsPage />} />
            <Route path="/brochure/:courseId" element={<BrochurePage />} />
            <Route path="/course/:courseId" element={<CourseDetail />} />
          </Routes>
        </AnimatePresence>
        <Footer />
        <Toaster />
        <SonnerToaster />
        <EnrollModal />
        <EventRegistrationModal />
        <BrochureModal />
      </div>
      </EventRegistrationProvider>
    </EnrollProvider>
  )
}


