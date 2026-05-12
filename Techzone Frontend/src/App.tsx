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
import { AdminLogin } from './pages/Admin/AdminLogin'
import { AdminDashboard } from './pages/Admin/AdminDashboard'
import { ManageAdmins } from './pages/Admin/ManageAdmins'
import { NotAuthorized } from './pages/Admin/NotAuthorized'
import { Settings } from './pages/Admin/Settings'
import { AdminLayout } from './components/admin/AdminLayout'
import { ProtectedRoute } from './components/admin/ProtectedRoute'
import { AdminProvider } from './contexts/AdminContext'
import { Outlet } from 'react-router-dom'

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
  const isAdminPath = location.pathname.startsWith('/admin');
  
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <ScrollToTop />
      {!isAdminPath && <Navbar />}
      {!isAdminPath && <SocialSidebar />}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/brochure/:courseId" element={<BrochurePage />} />
          <Route path="/course/:courseId" element={<CourseDetail />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminProvider><Outlet /></AdminProvider>}>
            <Route index element={<AdminLogin />} />
            <Route element={<AdminLayout />}>
              <Route 
                path="dashboard" 
                element={
                  <ProtectedRoute>
                    <AdminDashboard />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="manage-admins" 
                element={
                  <ProtectedRoute permission="can_manage_admins">
                    <ManageAdmins />
                  </ProtectedRoute>
                } 
              />
              <Route path="unauthorized" element={<NotAuthorized />} />
              
              <Route path="leads" element={<ProtectedRoute permission="can_view_leads"><div className="p-8"><h1 className="text-2xl font-bold text-slate-800">Leads Management</h1><p className="mt-4 text-slate-500">Manage your student inquiries and leads here.</p></div></ProtectedRoute>} />
              <Route path="courses" element={<ProtectedRoute permission="can_manage_courses"><div className="p-8"><h1 className="text-2xl font-bold text-slate-800">Course Catalog</h1><p className="mt-4 text-slate-500">Add or edit your course offerings dynamically.</p></div></ProtectedRoute>} />
              <Route path="events" element={<ProtectedRoute><div className="p-8"><h1 className="text-2xl font-bold text-slate-800">Event Management</h1><p className="mt-4 text-slate-500">Manage upcoming seminars and past event recordings.</p></div></ProtectedRoute>} />
              <Route path="settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
            </Route>
          </Route>
        </Routes>
      </AnimatePresence>
      {!isAdminPath && <Footer />}
      <Toaster />
    </div>
  )
}

