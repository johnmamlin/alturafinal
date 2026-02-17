import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import LightRays from './ui/LightRays';
import MobileMenu from './ui/MobileMenu';
import { Menu, Mail, MapPin, ChevronDown, ArrowRight, X } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

const Layout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [hoveredItem, setHoveredItem] = useState(null);
  const dropdownTimeoutRef = useRef(null);
  const dropdownRef = useRef(null);

  const navItems = [
    { 
      label: 'Home', 
      href: '/',
      submenu: [
        { label: 'Our Core Values', href: '/#our-core-values', description: 'Principles guiding our work' },
        { label: 'Strategic Focus Areas', href: '/#strategic-focus-areas', description: 'Key areas of impact' },
        { label: 'Recent Events', href: '/#recent-events', description: 'Latest updates' }
      ]
    },
    { 
      label: 'About', 
      href: '/about',
      submenu: [
        { label: 'Dr. Oda Conny Mirimo', href: '/about#founder-profile', description: 'Founder & Leadership' },
        { label: 'The Journey', href: '/about#the-journey', description: 'Our story' },
        { label: 'Our Values', href: '/about#our-values', description: 'What we stand for' }
      ]
    },
    { 
      label: 'Services', 
      href: '/services',
      submenu: [
        { label: 'Strategy & Policy', href: '/services#strategy-policy', description: 'Healthcare strategy development' },
        { label: 'Health Technology', href: '/services#health-technology', description: 'Digital health solutions' },
        { label: 'Medical Products', href: '/services#medical-products', description: 'Supply chain & procurement' },
        { label: 'Capacity Building', href: '/services#capacity-building', description: 'Training & development' }
      ]
    },
    { 
      label: 'Resources', 
      href: '/docs',
      submenu: [
        { label: 'Implementation Resources', href: '/docs#implementation-resources', description: 'Guides & toolkits' },
        { label: 'Case Studies', href: '/docs#case-studies', description: 'Success stories' },
        { label: 'Technical Support', href: '/docs#technical-support', description: 'Expert assistance' }
      ]
    },
    { 
      label: 'Contact', 
      href: '/contact'
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    
    // Cleanup timeout on unmount
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      if (dropdownTimeoutRef.current) {
        clearTimeout(dropdownTimeoutRef.current);
      }
    };
  }, []);

  const handleDropdownItemClick = (e) => {
    e.preventDefault();
    const href = e.currentTarget.getAttribute('href');
    setOpenDropdown(null);
    navigate(href);
  };

  const handleNavMouseEnter = (itemLabel) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setOpenDropdown(itemLabel);
  };

  const handleNavMouseLeave = () => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    dropdownTimeoutRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 100);
  };

  const handleDropdownMouseEnter = () => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
  };

  const handleDropdownMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 100);
  };

  return (
    <div className="flex flex-col min-h-screen relative font-jakarta">
      {/* LightRays Background - Simplified */}
      <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 1 }}>
        <LightRays
          raysOrigin="top-center"
          raysColor="#3b82f6"  // Blue only
          raysSpeed={0.5}
          lightSpread={0.3}
          rayLength={2}
          followMouse={true}
          mouseInfluence={0.1}
          noiseAmount={0.05}
          distortion={0.02}
          pulsating={true}
          fadeDistance={1.0}
          saturation={1.0}
        />
      </div>

      {/* Premium Grain Texture Overlay - 0.04 opacity */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.04] z-[2]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3Cfilter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E")`,
          mixBlendMode: 'multiply'
        }}>
      </div>
      <style>{`
        @keyframes slide-up {
          from {
            transform: translateY(8px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        .animate-slide-up {
          animation: slide-up 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
      
      {/* Premium Glass Navbar with Dropdown Functionality */}
      <nav className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 px-4 sm:px-8 py-3 
                bg-white/5 border border-white/10 backdrop-blur-md 
                rounded-full flex items-center gap-4 sm:gap-8 shadow-2xl transition-all duration-300 ${
                  scrolled || openDropdown ? 'border-white/20' : 'border-white/10'
                }`}>
        {/* Unified ALTURA Wordmark */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <span className="font-jakarta text-white text-2xl sm:text-3xl font-extrabold tracking-tighter">
            ALTURA
          </span>
        </div>

        {/* Desktop Nav Links with Dropdown Support */}
        <div className="hidden sm:flex gap-6 text-sm font-nav">
          {navItems.map((item) => (
            <div 
              key={item.label}
              className="relative group"
              onMouseEnter={item.submenu ? () => handleNavMouseEnter(item.label) : undefined}
              onMouseLeave={item.submenu ? handleNavMouseLeave : undefined}
            >
              <Link
                to={item.href}
                className={`relative transition-all duration-300 ease-out min-h-[48px] flex items-center ${
                  location.pathname === item.href
                    ? 'text-white'
                    : 'text-gray-400 hover:text-white hover:scale-105'
                }`}
              >
                {item.label}
                {location.pathname === item.href && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-white rounded-full"></span>
                )}
                {/* Subtle white glow on hover */}
                <span className="absolute inset-0 rounded-lg opacity-0 hover:opacity-20 transition-opacity bg-white blur-sm"></span>
              </Link>
            </div>
          ))}
        </div>

        {/* Apple-style CTA */}
        <div className="hidden sm:block">
          <Link
            to="/contact"
            className="group relative px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-[12px] font-medium text-white rounded-full transition-all duration-300 ease-out hover:scale-105 hover:shadow-[0_0_20px_rgba(96,165,250,0.6)] active:scale-95"
          >
            <span className="relative z-10">Get in Touch</span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="sm:hidden p-2 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300 ease-out hover:scale-110 active:scale-95 min-h-[48px] min-w-[48px] flex items-center justify-center"
        >
          <div className="relative w-5 h-5 flex items-center justify-center">
            <motion.div
              animate={{ rotate: isMobileMenuOpen ? 90 : 0, opacity: isMobileMenuOpen ? 0 : 1 }}
              className="absolute"
            >
              <Menu className="w-5 h-5 text-white" />
            </motion.div>
            <motion.div
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: isMobileMenuOpen ? 0 : -90, opacity: isMobileMenuOpen ? 1 : 0 }}
              className="absolute"
            >
              <X className="w-5 h-5 text-white" />
            </motion.div>
          </div>
        </button>
      </nav>

      {/* THE MEGA MENU OVERLAY - Now with pointer control */}
      <div 
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-500 ${
          openDropdown ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`} 
        onClick={() => setOpenDropdown(null)}
      />

      {/* MEGA MENU CONTENT - Connected to Navigation */}
      {openDropdown && (
        <div 
          ref={dropdownRef}
          className="fixed top-20 left-1/2 -translate-x-1/2 w-[90vw] max-w-4xl bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl z-50 rounded-2xl transition-all duration-300 ease-in-out mt-7"
          onMouseEnter={handleDropdownMouseEnter}
          onMouseLeave={handleDropdownMouseLeave}
        >
          <div className="max-w-5xl mx-auto px-12 py-16 grid grid-cols-12 gap-8">
            {/* Dynamic Content based on which item is hovered */}
            {navItems.find(i => i.label === openDropdown)?.submenu && (
              <>
                  <div className="col-span-4 space-y-6">
                    <h3 className="text-[11px] font-bold text-white/40 uppercase tracking-widest">Explore {openDropdown}</h3>
                    <div className="flex flex-col gap-4">
                      {navItems.find(i => i.label === openDropdown).submenu.map((sub, index) => (
                        <Link 
                          key={sub.label} 
                          to={sub.href}
                          onClick={() => setOpenDropdown(null)}
                          className="text-3xl font-semibold text-white/90 hover:text-white transition-all tracking-tighter transform translate-y-4 opacity-0 animate-slide-up"
                          style={{ 
                            animationDelay: `${index * 100}ms`
                          }}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="col-span-4 border-l border-white/5 pl-12 space-y-6">
                    <h3 className="text-[11px] font-bold text-white/50 uppercase tracking-widest">Resources</h3>
                    <div className="flex flex-col gap-4">
                      {/* Secondary links are dynamically generated from submenu */}
                      {navItems.find(i => i.label === openDropdown)?.submenu.map((sub, index) => (
                        <Link 
                          key={sub.label + '-resource'} 
                          to={sub.href}
                          onClick={() => setOpenDropdown(null)}
                          className="text-[12px] font-medium text-white/40 hover:text-white hover:text-cyan-400 transition-all duration-300 transform translate-y-4 opacity-0 animate-slide-up"
                          style={{ 
                            animationDelay: `${(index + 2) * 50}ms`
                          }}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* MAIN CONTENT */}
      <main className="flex-grow relative pt-24">
        <div className="fixed inset-0 bg-linear-to-b from-slate-950 via-slate-900 to-slate-950 pointer-events-none" />
        <div className="relative z-10">
          <Outlet />
        </div>
      </main>

      {/* FOOTER */}
      <footer className="bg-slate-950 border-t border-slate-800 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            
            {/* Brand Column */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-linear-to-br from-teal-500 to-cyan-600 rounded-lg flex items-center justify-center">
                  <img 
                    src={`${import.meta.env.BASE_URL}images/oda1.png`} 
                    alt="" 
                    className="w-6 h-6 object-contain brightness-0 invert" 
                  />
                </div>
                <div>
                  <div className="text-xl font-bold text-white">ALTURA</div>
                  <div className="text-[10px] text-teal-400 uppercase tracking-wider">Health Strategies</div>
                </div>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                Advancing African healthcare through strategic policy implementation, technology integration, and clinical excellence.
              </p>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-teal-500/10 border border-teal-500/20 rounded-full">
                <div className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-pulse" />
                <span className="text-[10px] text-teal-400 font-mono uppercase tracking-wider">Reg: PVT-PQ1ALR62</span>
              </div>
            </div>

            {/* Strategic Pillars */}
            <div>
              <h4 className="text-white font-semibold mb-6 flex items-center gap-2" style={{ fontFamily: '"SF Pro Display", "SF Pro Text", "SF Pro Icons", "Helvetica Neue", "Helvetica", "Arial", sans-serif' }}>
                <span className="w-8 h-px bg-linear-to-r from-teal-500 to-transparent" />
                Strategic Pillars
              </h4>
              <ul className="space-y-3">
                {['Policy Formulation', 'Health Technology', 'Medical Supply Chain', 'Clinical Linkages'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-slate-400 hover:text-cyan-400 text-sm transition-colors flex items-center gap-2 group">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-600 group-hover:bg-cyan-400 transition-colors" />
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-semibold mb-6 flex items-center gap-2" style={{ fontFamily: '"SF Pro Display", "SF Pro Text", "SF Pro Icons", "Helvetica Neue", "Helvetica", "Arial", sans-serif' }}>
                <span className="w-8 h-px bg-linear-to-r from-cyan-500 to-transparent" />
                Quick Links
              </h4>
              <ul className="space-y-3">
                {navItems.map((item) => (
                  <li key={item.label}>
                    <Link 
                      to={item.href} 
                      className="text-slate-400 hover:text-white text-sm transition-colors flex items-center gap-2 group"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-600 group-hover:bg-white transition-colors" />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-white font-semibold mb-6 flex items-center gap-2" style={{ fontFamily: '"SF Pro Display", "SF Pro Text", "SF Pro Icons", "Helvetica Neue", "Helvetica", "Arial", sans-serif' }}>
                <span className="w-8 h-px bg-linear-to-r from-teal-500 to-cyan-500" />
                Contact
              </h4>
              <div className="space-y-4">
                <a href="mailto:alturahealth@outlook.com" className="flex items-start gap-3 text-slate-400 hover:text-cyan-400 transition-colors group">
                  <Mail className="w-4 h-4 mt-0.5 text-teal-500 group-hover:text-cyan-400" />
                  <span className="text-sm">alturahealth@outlook.com</span>
                </a>
                <div className="flex items-start gap-3 text-slate-400">
                  <MapPin className="w-4 h-4 mt-0.5 text-teal-500" />
                  <span className="text-sm">Nairobi, Kenya</span>
                </div>
                <div className="pt-4">
                  <Link 
                    to="/contact"
                    className="inline-flex items-center gap-2 text-sm font-medium text-teal-400 hover:text-cyan-400 transition-colors"
                  >
                    Send us a message
                    <span className="text-lg">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-xs">
              © 2026 Altura Health Strategies Limited. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-slate-500 hover:text-slate-300 text-xs transition-colors">Privacy Policy</a>
              <a href="#" className="text-slate-500 hover:text-slate-300 text-xs transition-colors">Terms of Service</a>
              <a href="https://johnmamlin.github.io/" className="text-slate-600 hover:text-teal-400 text-xs transition-colors">
                Powered by Mamlin
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* MOBILE MENU OVERLAY WITH BLUR */}
      <div 
        className={`fixed inset-0 bg-black/50 backdrop-blur-md z-30 transition-all duration-300 ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`} 
        onClick={() => setIsMobileMenuOpen(false)}
      />

      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
    </div>
  );
};

export default Layout;