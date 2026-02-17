import { useState, useEffect, useRef } from 'react';
import GlassSurface from '../../components/ui/GlassSurface';
import CurvedLoop from '../../components/ui/CurvedLoop';
import FallingText from '../../components/ui/FallingText';
import Testimonials from '../../components/ui/Testimonials';
import CaseStudies from '../../components/ui/CaseStudies';
import { Link } from 'react-router-dom';
import { Globe, Users, Shield, MoveRight, CheckCircle2 } from 'lucide-react';

const Home = () => {
  const [triggerFallingText, setTriggerFallingText] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentEventIndex, setCurrentEventIndex] = useState(0);
  const heroRef = useRef(null);
  const scrollContainerRef = useRef(null);

  const values = ['Cuba-Trained Excellence', 'Policy Leadership', 'Strategic Implementation', 'Clinical Innovation'];

  const pastEvents = [
    {
      id: 1,
      title: "2nd Nairobi Health Scientific Conference",
      theme: "Advancing Universal Health Coverage (UHC) Towards Attainment of Sustainable Development Goals 2030 for Nairobi",
      date: "Thursday, November 6, 2025",
      time: "2:00 PM - 5:00 PM",
      location: "Argyle Grand Hotel, Nairobi",
      role: "Breakout Session Speaker",
      session: "Bridging Primary Healthcare Gaps Through County-Led Partnerships",
      image: "/altura-strategies/images/event1.jpeg"
    },
    {
      id: 2,
      title: "2nd Nairobi Health Scientific Conference",
      theme: "Championing evidence-based advocacy (CEBA) for PHC-RMNCAH+N - the national experience",
      date: "Wednesday, November 5, 2025",
      time: "2:00 PM - 5:00 PM",
      location: "Argyle Grand Hotel, Nairobi",
      role: "Panel Moderator",
      session: "Evidence-Based Advocacy Panel",
      image: "/altura-strategies/images/event2.jpeg"
    }
  ];

  useEffect(() => {
    setIsTouch('ontouchstart' in window || navigator.maxTouchPoints > 0);

    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const heroHeight = heroRef.current?.offsetHeight || 800;

      if (scrollPosition > heroHeight * 0.3 && !triggerFallingText && !isTouch) {
        setTriggerFallingText(true);
      }
    };

    // Handle ESC key to close modal
    const handleEscape = (e) => {
      if (e.key === 'Escape' && selectedImage) {
        setSelectedImage(null);
      }
    };

    // Handle horizontal scroll for events
    const handleHorizontalScroll = () => {
      if (scrollContainerRef.current) {
        const container = scrollContainerRef.current;
        const scrollLeft = container.scrollLeft;
        
        // Get actual card width based on screen size
        const isMobile = window.innerWidth < 768;
        const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;
        let cardWidth, gap;
        
        if (isMobile) {
          cardWidth = window.innerWidth * 0.75; // 75vw for mobile
          gap = 16; // gap-4 = 1rem = 16px
        } else if (isTablet) {
          cardWidth = 320; // sm:w-[320px] for tablet
          gap = 24; // gap-6 = 1.5rem = 24px
        } else {
          cardWidth = 380; // md:w-[380px] for desktop
          gap = 24; // gap-6 = 1.5rem = 24px
        }
        
        // Calculate which card is most visible
        const cardTotalWidth = cardWidth + gap;
        const index = Math.round(scrollLeft / cardTotalWidth);
        setCurrentEventIndex(Math.max(0, Math.min(index, pastEvents.length - 1)));
      }
    };

    // Handle window resize to update scroll calculations
    const handleResize = () => {
      // Recalculate current index on resize
      if (scrollContainerRef.current) {
        handleHorizontalScroll();
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('keydown', handleEscape);
    window.addEventListener('resize', handleResize);
    
    const scrollContainer = scrollContainerRef.current;
    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', handleHorizontalScroll);
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleEscape);
      window.removeEventListener('resize', handleResize);
      if (scrollContainer) {
        scrollContainer.removeEventListener('scroll', handleHorizontalScroll);
      }
    };
  }, [triggerFallingText, isTouch, selectedImage, pastEvents.length]);

  return (
    <>
      {/* Scoped styles for scrollbar hiding */}
      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
      
      <div className="relative min-h-screen font-jakarta bg-zinc-950">
        {/* Hero Section */}
        <div className="relative min-h-screen">
          {/* Hero Background - Clean Professional Overlay */}
          <div className="hero-background fixed inset-0 z-0  ">
            <img
              src="/altura-strategies/images/backpage2.jpeg"
              
              alt="Nairobi Skyline"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            {/* Professional Dark Overlay - Reduced for better visibility */}
            <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/65 via-zinc-950/85 to-zinc-950/50" />
          </div>

          {/* Hero Content */}
          <div ref={heroRef} className="hero-content relative z-10 min-h-screen flex items-center justify-center px-4 sm:px-6 md:px-8 lg:px-12">
            <div className="text-center space-y-8 sm:space-y-10 md:space-y-12 lg:space-y-14 max-w-7xl mx-auto w-full">
              {/* Clean, Professional Logo Treatment */}
              <div className="hero-logo space-y-4 sm:space-y-5 md:space-y-6 lg:space-y-8 mt-8 sm:mt-10 md:mt-12 lg:mt-0">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-jakarta font-bold tracking-tight text-white leading-none">
                  ALTURA
                </h1>
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-jakarta font-normal text-teal-400 tracking-wider uppercase">
                  Health Strategies Limited
                </p>
              </div>

              {/* Professional Description */}
              <div className="max-w-3xl sm:max-w-4xl md:max-w-5xl mx-auto px-2 sm:px-0">
                <p className="text-gray-300 text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl leading-relaxed font-jakarta font-light">
                  Founded by a Cuba-trained Consultant Physician with National Government and NGO leadership experience, 
                  advancing African healthcare through strategic policy implementation and clinical excellence.
                </p>
              </div>

              {/* Clean, Professional CTAs */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 md:gap-5 justify-center items-center pt-4 px-2 sm:px-0">
                <Link
                  to="/about"
                  className="group inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-8 md:px-10 py-3 sm:py-4 bg-gradient-to-r from-teal-600 to-teal-500 text-white font-jakarta font-semibold text-sm sm:text-base rounded-xl hover:from-teal-500 hover:to-teal-400 transition-all duration-300 shadow-lg shadow-teal-600/25 hover:shadow-xl hover:shadow-teal-500/30 min-w-[200px] sm:min-w-[240px]"
                >
                  <span>Our Legacy</span>
                  <MoveRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
                
                <Link
                  to="/contact"
                  className="group inline-flex items-center justify-center gap-2 sm:gap-3 px-5 sm:px-7 py-3 sm:py-4 bg-transparent border-2 border-teal-500/60 text-white font-jakarta font-semibold text-sm sm:text-base rounded-xl hover:bg-teal-500/10 hover:border-blue-400 transition-all duration-300 min-w-[200px] sm:min-w-[240px]"
                >
                  <span>Strategic Partnership</span>
                  <div className="w-2 h-2 rounded-full bg-teal-400 group-hover:scale-125 transition-transform duration-300"></div>
                </Link>
              </div>

              {/* Professional Trust Indicators */}
              <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-4 sm:gap-6 md:gap-8 lg:gap-12 pt-6 sm:pt-8 pb-6 sm:pb-8 mb-6 sm:mb-8 text-xs sm:text-sm md:text-base lg:text-lg text-gray-400 font-jakarta">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-teal-500" />
                  <span className="font-medium text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">15+ Years Experience</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500" />
                  <span className="font-medium text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">Global Impact</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-teal-500" />
                  <span className="font-medium text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">Clinical Excellence</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content Below Hero */}
        <div className="relative z-10 bg-zinc-950">
          {/* Values Section - Professional Grid */}
          <div id="our-core-values" className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-8 lg:px-12 border-t border-zinc-800">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-12 sm:mb-16">
                <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4">Our Core Values</h2>
                <div className="w-16 sm:w-20 h-1 bg-gradient-to-r from-teal-500 to-blue-500 mx-auto mb-4 sm:mb-6"></div>
                <p className="text-sm sm:text-base md:text-lg text-gray-400 max-w-3xl mx-auto font-light">
                  The foundation of our approach to healthcare transformation across Africa
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
                {values.map((value, index) => (
                  <div 
                    key={index} 
                    className="group relative bg-zinc-900/50 backdrop-blur border border-zinc-800 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 hover:bg-zinc-900 hover:border-zinc-700 transition-all duration-300"
                  >
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-500 to-blue-500 rounded-t-xl sm:rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="text-center">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-br from-teal-500/10 to-blue-500/10 rounded-lg sm:rounded-xl flex items-center justify-center mx-auto mb-3 sm:mb-4 border border-zinc-800 group-hover:border-teal-500/30 transition-all duration-300">
                        <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent">{index + 1}</span>
                      </div>
                      <p className="text-white font-semibold text-xs sm:text-sm md:text-base">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Strategic Focus Section - Clean Professional Cards */}
          <div id="strategic-focus-areas" className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-8 lg:px-12 border-t border-zinc-800">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-12 sm:mb-16">
                <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4">Strategic Focus Areas</h2>
                <div className="w-16 sm:w-20 h-1 bg-gradient-to-r from-blue-500 to-teal-500 mx-auto mb-4 sm:mb-6"></div>
                <p className="text-sm sm:text-base md:text-lg text-gray-400 max-w-3xl mx-auto font-light">
                  Comprehensive healthcare solutions for sustainable development
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                {[
                  {
                    icon: <Globe className="w-6 h-6 sm:w-8 sm:h-8" />,
                    title: "Policy Formulation",
                    description: "Evidence-based healthcare policy development and implementation strategies",
                    color: "teal"
                  },
                  {
                    icon: <Users className="w-6 h-6 sm:w-8 sm:h-8" />,
                    title: "Health Technology",
                    description: "Digital health solutions and technology integration for improved outcomes",
                    color: "blue"
                  },
                  {
                    icon: <Shield className="w-6 h-6 sm:w-8 sm:h-8" />,
                    title: "Supply Chain Linkages",
                    description: "Strengthening healthcare supply chains for reliable service delivery",
                    color: "teal"
                  }
                ].map((item, index) => (
                  <div 
                    key={index}
                    className="group relative bg-zinc-900/50 backdrop-blur border border-zinc-800 rounded-xl sm:rounded-2xl p-6 sm:p-8 hover:bg-zinc-900 hover:border-zinc-700 transition-all duration-300"
                  >
                    <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${
                      item.color === 'teal' ? 'from-teal-500 to-teal-400' : 'from-blue-500 to-blue-400'
                    } rounded-t-xl sm:rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}>
                      
                    </div>
                    
                    <div className={`w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br ${
                      item.color === 'teal' ? 'from-teal-500/10 to-teal-600/10' : 'from-blue-500/10 to-blue-600/10'
                    } rounded-lg sm:rounded-xl flex items-center justify-center mb-4 sm:mb-6 border border-zinc-800 group-hover:border-${item.color}-500/30 transition-all duration-300`}>
                      <div className={`${item.color === 'teal' ? 'text-teal-400' : 'text-blue-400'}`}>
                        {item.icon}
                      </div>
                    </div>
                    <h3 className="text-base sm:text-lg md:text-xl font-bold text-white mb-3 sm:mb-4">{item.title}</h3>
                    <p className="text-gray-400 text-sm sm:text-base leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Events Section - Apple Events Style */}
          <div id="recent-events" className="py-20 sm:py-24 md:py-32 px-4 sm:px-6 md:px-8 lg:px-12 border-t border-zinc-800">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-12 sm:mb-16">
                <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-white mb-4">
                  Recent Events
                </h2>
                <div className="w-16 sm:w-20 h-1 bg-gradient-to-r from-teal-500 to-blue-500 mx-auto mb-4 sm:mb-6"></div>
                <p className="text-xs sm:text-sm md:text-base text-gray-400 max-w-3xl mx-auto">
                  Leading healthcare transformation through strategic partnerships and thought leadership
                </p>
              </div>

              {/* Apple-Style Horizontal Scrolling Events */}
              <div 
                ref={scrollContainerRef}
                className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide px-[4%] sm:px-[6%] md:px-[8%] -mx-[4%] sm:-mx-[6%] md:-mx-[8%] gap-4 sm:gap-6 pb-4 relative"
              >
                {/* Interactive dot indicator for mobile */}
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 flex items-center gap-2 text-white/40 text-xs lg:hidden">
                  <span>{currentEventIndex + 1}/{pastEvents.length}</span>
                  <div className="flex gap-1">
                    {pastEvents.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          if (scrollContainerRef.current) {
                            const container = scrollContainerRef.current;
                            const isMobile = window.innerWidth < 768;
                            const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;
                            let cardWidth, gap;
                            
                            if (isMobile) {
                              cardWidth = window.innerWidth * 0.75; // 75vw
                              gap = 16; // gap-4
                            } else if (isTablet) {
                              cardWidth = 320; // sm:w-[320px]
                              gap = 24; // gap-6
                            } else {
                              cardWidth = 380; // md:w-[380px]
                              gap = 24; // gap-6
                            }
                            
                            const scrollLeft = index * (cardWidth + gap);
                            container.scrollTo({
                              left: scrollLeft,
                              behavior: 'smooth'
                            });
                          }
                        }}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${
                          index === currentEventIndex 
                            ? 'bg-white w-6' 
                            : 'bg-white/40 hover:bg-white/60'
                        }`}
                        aria-label={`Go to event ${index + 1}`}
                      />
                    ))}
                  </div>
                </div>
                
                {pastEvents.map((event, index) => (
                  <div
                    key={event.id}
                    className="group relative flex flex-col overflow-hidden rounded-xl sm:rounded-[2rem] md:rounded-[2.5rem] bg-[#1d1d1f] border border-white/10 hover:scale-[1.01] transition-all duration-500 ease-out cursor-pointer snap-start min-w-[280px] w-[75vw] sm:w-[320px] md:w-[380px]"
                    onClick={() => setSelectedImage(event)}
                  >
                    {/* Card Image Container */}
                    <div className="aspect-video overflow-hidden">
                      <img 
                        src={event.image}
                        alt={event.title}
                        className="w-full h-full object-cover"
                      />
                      {/* Subtle overlay for depth */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    
                    {/* Card Content - Typography Block */}
                    <div className="p-4 sm:p-6 md:p-8 lg:p-10 text-left">
                      {/* Event Name */}
                      <h3 className="text-white text-sm sm:text-base md:text-lg font-semibold mb-2 line-clamp-2">
                        {event.title}
                      </h3>
                      
                      {/* Date */}
                      <div className="text-zinc-500 text-xs font-medium mb-2 sm:mb-3">
                        {event.date}
                      </div>
                      
                      {/* Description */}
                      <p className="text-gray-400 text-xs leading-relaxed line-clamp-3 mb-4 sm:mb-6">
                        {event.theme}
                      </p>
                      
                      {/* Link Alignment - Bottom Row */}
                      <div className="flex gap-3 sm:gap-6">
                        <span className="text-[#0066cc] text-xs font-medium hover:text-[#0052cc] transition-colors duration-200 cursor-pointer">
                          Learn more →
                        </span>
                        <span className="text-[#0066cc] text-xs font-medium hover:text-[#0052cc] transition-colors duration-200 cursor-pointer">
                          View Session →
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {/* Bottom CTA - Apple Style */}
              <div className="flex items-center justify-center mt-6 sm:mt-8 md:mt-9">
                <Link
                  to="/events"
                  className="group inline-flex items-center justify-center gap-2 text-[#0066cc] text-xs sm:text-sm md:text-base font-medium hover:text-[#0052cc] transition-colors duration-200"
                >
                  <span>View all events</span>
                  <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full border border-current flex items-center justify-center">
                    <span className="text-sm sm:text-base md:text-lg font-bold leading-none mb-1 sm:mb-2"> →</span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
          

          {/* Professional Call to Action */}
          <div className="relative py-28 px-6 sm:px-8 lg:px-12 border-t border-zinc-800">
            {/* Subtle background accent */}
            <div className="absolute inset-0 bg-gradient-to-b from-zinc-900/20 to-transparent"></div>
            
            <div className="relative max-w-5xl mx-auto text-center">
              <div className="space-y-8 mb-12">
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-jakarta font-bold text-white leading-tight">
                  Ready to Transform Healthcare?
                </h2>
                
                <p className="text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed font-jakarta font-light max-w-4xl mx-auto">
                  Join us in advancing healthcare excellence across Africa through strategic partnerships and innovative solutions.
                </p>
              </div>

              {/* Professional CTA Button */}
              <div className="mb-16">
                <Link
                  to="/contact"
                  className="group inline-flex items-center justify-center gap-4 px-12 py-5 bg-gradient-to-r from-blue-600 to-teal-600 text-white font-jakarta font-semibold text-base sm:text-lg rounded-xl hover:from-blue-500 hover:to-teal-500 transition-all duration-300 shadow-xl shadow-blue-600/20 hover:shadow-2xl hover:shadow-blue-500/30"
                >
                  <span>Start Strategic Partnership</span>
                  <MoveRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
                </Link>
              </div>

              {/* Clean Trust Indicators */}
              <div className="flex flex-col sm:flex-row justify-center items-center gap-10 sm:gap-16">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                  <span className="text-gray-400 font-medium">Expert Leadership</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-gray-400 font-medium">Proven Results</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                  <span className="text-gray-400 font-medium">Global Impact</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <Testimonials />

      {/* Case Studies Section */}
      <CaseStudies />

      {/* Footer Separator */}
      <div className="h-px bg-zinc-800"></div>

      {/* Bottom Curved Loop */}
      <div className="relative z-10 py-12 bg-zinc-950">
        <CurvedLoop
          marqueeText="CLINICAL EXCELLENCE ✦ POLICY EXPERTISE ✦ TECHNOLOGY SOLUTIONS ✦ "
          className="opacity-50"
          curveAmount={60}
        />
      </div>

      {/* Falling Text Effect (Non-touch devices only) */}
      {!isTouch && triggerFallingText && <FallingText />}

      {/* Bottom spacing */}
      <div className="h-24 bg-zinc-950"></div>
    </>
  );
};

export default Home;