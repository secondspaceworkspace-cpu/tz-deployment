import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import { useLocation, Link } from 'react-router-dom';
import { useEnroll } from '@/contexts/EnrollContext';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState('');
  const location = useLocation();
  const { openModal } = useEnroll();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight active section via IntersectionObserver (only on home)
  useEffect(() => {
    if (!isHome) {
      setActiveLink('');
      return;
    }
    const sections = ['hero'];

    const observerOptions = {
      root: null,
      rootMargin: '-40% 0px -40% 0px', // Track center of viewport
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          setActiveLink(id === 'hero' ? '' : `/#${id}`);
        }
      });
    }, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isHome]);

  const links = [
    { label: 'Home', href: '/', isRoute: true },
    { label: 'Courses', href: '/courses', isRoute: true },
    { label: 'Events', href: '/events', isRoute: true },
    { label: 'Blogs', href: '/blogs', isRoute: true },
    { label: 'About', href: '/about', isRoute: true },
    { label: 'Contact', href: '/contact', isRoute: true },
  ];

  const navBackground = (scrolled || !isHome)
    ? 'rgba(1, 31, 63, 0.7)'
    : 'rgba(255,255,255,0.08)';

  const navBorder = (scrolled || !isHome)
    ? '1px solid rgba(0, 242, 254, 0.25)'
    : '1px solid rgba(255,255,255,0.15)';

  const navShadow = (scrolled || !isHome)
    ? '0 4px 32px rgba(0, 210, 255, 0.12)'
    : 'none';

  return (
    <nav
      className={`fixed left-0 right-0 z-50 transition-all duration-500 flex flex-col items-center ${
        scrolled ? 'top-4 px-4' : !isHome ? 'top-0 px-4' : 'top-0'
      }`}
    >
      <div
        className={`w-full transition-all duration-500 ${
          (scrolled || !isHome)
            ? 'max-w-5xl rounded-full border border-blue-500/20 shadow-2xl'
            : 'max-w-full'
        }`}
        style={{
          background: navBackground,
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: !(scrolled || !isHome) ? navBorder : 'none',
          boxShadow: (scrolled || !isHome) ? navShadow : 'none',
        }}
      >
        <div className={`max-w-7xl mx-auto transition-all duration-300 ${(scrolled || !isHome) ? 'px-6' : 'px-4 sm:px-6 lg:px-8'}`}>
          <div className={`flex items-center justify-between transition-all duration-500 ${(scrolled || !isHome) ? 'h-[72px]' : 'h-[84px]'}`}>
            {/* Left: Logo */}
            <div className="flex-initial flex justify-start">
              <Link 
                to="/" 
                className="shrink-0 flex items-center ml-[-10px] md:ml-0"
                onClick={(e) => {
                  if (isHome) {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
              >
                <img
                  src="/images/techzone_logo.png"
                  alt="TechZone Logo"
                  className={`w-auto object-contain transition-all duration-500 transform origin-left ${
                    (scrolled || !isHome)
                      ? 'h-[75px] sm:h-[95px] md:h-[130px] scale-[1.8] md:scale-100 md:scale-x-[1.15]'
                      : 'h-[90px] sm:h-[115px] md:h-[170px] scale-[1.8] md:scale-100 md:scale-x-[1.15]'
                  }`}
                />
              </Link>
            </div>

            {/* Center: Nav Links (Desktop) */}
            <div className="hidden md:flex items-center justify-center gap-8 md:flex-1">
              {links.map(l => (
                <NavItem 
                  key={l.href} 
                  link={l} 
                  isHome={isHome} 
                  activeLink={activeLink} 
                  setActiveLink={setActiveLink} 
                  pathname={location.pathname} 
                />
              ))}
            </div>

            {/* Mobile Inline Links (About, Contact) */}
            <div className="md:hidden flex-1 flex items-center justify-center pl-12 gap-5">
              {links.filter(l => ['Home', 'About'].includes(l.label)).map(l => (
                <NavItem 
                  key={l.href} 
                  link={l} 
                  isHome={isHome} 
                  activeLink={activeLink} 
                  setActiveLink={setActiveLink} 
                  pathname={location.pathname} 
                />
              ))}
            </div>

            {/* Right: CTA + Mobile Menu */}
            <div className="flex-initial flex items-center justify-end gap-2 sm:gap-4">
              <div className="hidden md:block">
                <Button
                  size="sm"
                  className="text-primary-foreground rounded-full px-6 font-semibold transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-[0_0_24px_var(--accent-cyan)]"
                  style={{ background: 'var(--gradient-primary)' }}
                  onClick={() => openModal()}
                >
                  Enroll Now
                </Button>
              </div>

              {/* Mobile hamburger only */}
              <div className="flex items-center">
                <button
                  className="md:hidden text-white p-2 rounded-xl hover:bg-white/10 active:scale-90 transition-all"
                  onClick={() => setOpen(!open)}
                  aria-label="Toggle menu"
                >
                  {open ? <X size={24} /> : <Menu size={24} />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className={`md:hidden mobile-drawer w-full mt-2 overflow-hidden transition-all duration-300 ${scrolled ? 'max-w-6xl rounded-3xl' : 'max-w-full'
            }`}
          style={{
            background: 'rgba(1, 31, 63, 0.95)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(0, 242, 254, 0.15)',
            boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
          }}
        >
          <div className="px-4 py-4 space-y-1">
            {links
              .filter(l => ['Courses', 'Events', 'Blogs', 'Contact'].includes(l.label))
              .map(l => (
                <NavItem 
                  key={l.href} 
                  link={l} 
                  isHome={isHome} 
                  activeLink={activeLink} 
                  setActiveLink={setActiveLink} 
                  pathname={location.pathname}
                  onClick={() => setOpen(false)}
                  isMobile
                />
              ))}
            <Button
              className="w-full mt-4 text-primary-foreground rounded-xl font-semibold shadow-[0_0_20px_rgba(0,210,255,0.2)]"
              style={{ background: 'var(--gradient-primary)' }}
              onClick={() => {
                setOpen(false);
                openModal();
              }}
            >
              Enroll Now
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}

// Unified Navigation Item Component for Future-Proof Styling
function NavItem({ 
  link, 
  isHome, 
  activeLink, 
  setActiveLink, 
  pathname, 
  onClick,
  isMobile = false 
}: { 
  link: any; 
  isHome: boolean; 
  activeLink: string; 
  setActiveLink: (s: string) => void; 
  pathname: string;
  onClick?: () => void;
  isMobile?: boolean;
}) {
  const isActive = link.isRoute 
    ? (pathname === link.href || (link.label === 'Partners' && activeLink === '/#partner'))
    : (activeLink === link.href);

  const commonProps = {
    className: `nav-link ${isActive ? 'active' : ''} ${isMobile ? 'block' : ''}`,
    onClick: (e: React.MouseEvent) => {
      if (link.isRoute && link.href === '/' && isHome) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (!link.isRoute && !isHome) {
        sessionStorage.setItem('scrollTo', link.href.substring(2));
      }
      setActiveLink(link.href);
      if (onClick) onClick();
    }
  };

  if (link.isRoute) {
    return (
      <Link to={link.href} {...commonProps}>
        {link.label}
      </Link>
    );
  }

  return (
    <a href={link.href} {...commonProps}>
      {link.label}
    </a>
  );
}
